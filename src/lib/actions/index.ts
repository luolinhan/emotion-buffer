'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { initDb, query, queryOne, execute, generateId } from '../db';
import { loginWithPhone, setSession, getCurrentUser, confirmAge, updateAgeConfirmed } from '../auth';
import { getAIReply } from '../ai';
import { verifyCode } from '../sms';
import { createOrder, getUserOrders, mockPayOrder } from '../payment';

// ============ 认证相关 ============

export interface LoginResult {
  success: boolean;
  error?: string;
  isNew?: boolean;
}

export async function loginAction(formData: FormData): Promise<LoginResult> {
  const phone = formData.get('phone') as string;
  const code = formData.get('code') as string;

  if (!phone || phone.length !== 11) {
    return { success: false, error: '请输入正确的手机号' };
  }

  if (!code || code.length !== 6) {
    return { success: false, error: '请输入 6 位验证码' };
  }

  const verified = await verifyCode(phone, code);
  if (!verified) {
    return { success: false, error: '验证码错误或已过期' };
  }

  try {
    const { user, profile, isNew } = await loginWithPhone(phone);
    await setSession(user.id, user.phone, profile.nickname, profile.age_confirmed === 1);

    return { success: true, isNew };
  } catch (error) {
    console.error('登录失败:', error);
    return { success: false, error: '登录失败，请重试' };
  }
}

export async function confirmAgeAction(): Promise<{ success: boolean }> {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/login');
  }

  await confirmAge(user.id);
  await updateAgeConfirmed();

  return { success: true };
}

// ============ 发声相关 ============

export interface SubmitPostInput {
  content: string;
  sceneTag?: string;
  replyPreference?: string;
}

export interface SubmitPostResult {
  success: boolean;
  postId?: string;
  error?: string;
  needsReview?: boolean;
}

// 敏感词列表
const SENSITIVE_WORDS = ['自杀', '自残', '杀人', '不想活', '结束生命'];

// 风险检测
function checkRiskLevel(content: string): 'low' | 'medium' | 'high' {
  const lowerContent = content.toLowerCase();

  if (SENSITIVE_WORDS.some(word => lowerContent.includes(word))) {
    return 'high';
  }

  const mediumRiskWords = ['难过', '绝望', '崩溃', '抑郁', '焦虑'];
  if (mediumRiskWords.some(word => lowerContent.includes(word))) {
    return 'medium';
  }

  return 'low';
}

export async function submitPostAction(input: SubmitPostInput): Promise<SubmitPostResult> {
  const user = await getCurrentUser();
  if (!user) {
    return { success: false, error: '请先登录' };
  }

  if (!input.content || input.content.trim().length === 0) {
    return { success: false, error: '内容不能为空' };
  }

  if (input.content.length > 1000) {
    return { success: false, error: '内容不能超过 1000 字' };
  }

  await initDb();

  const postId = generateId('post');
  const riskLevel = checkRiskLevel(input.content);
  const status = riskLevel === 'high' ? 'pending_review' : 'submitted';
  const now = new Date().toISOString().replace('T', ' ').substring(0, 19);

  // 保存发声
  execute(
    `INSERT INTO posts (id, user_id, content, scene_tag, reply_preference, risk_level, status, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [postId, user.id, input.content, input.sceneTag || null, input.replyPreference || null, riskLevel, status, now, now]
  );

  // 如果不是高风险，生成 AI 回复
  if (riskLevel !== 'high') {
    try {
      const aiReply = await getAIReply({
        content: input.content,
        sceneTag: input.sceneTag,
        replyPreference: input.replyPreference,
      });

      const replyId = generateId('reply');
      execute(
        `INSERT INTO ai_replies (id, post_id, content, summary, emotion_label, model, status, created_at)
         VALUES (?, ?, ?, ?, ?, ?, 'success', ?)`,
        [replyId, postId, aiReply.content, aiReply.summary, aiReply.emotionLabel, aiReply.model, now]
      );

      // 更新帖子状态
      execute(`UPDATE posts SET status = 'replied', updated_at = ? WHERE id = ?`, [now, postId]);
    } catch (error) {
      console.error('生成 AI 回复失败:', error);
    }
  }

  revalidatePath('/records');
  revalidatePath('/post');

  return {
    success: true,
    postId,
    needsReview: riskLevel === 'high',
  };
}

// ============ 记录相关 ============

export interface PostRecord {
  id: string;
  content: string;
  scene_tag: string | null;
  created_at: string;
  status: string;
  reply_content: string | null;
}

export async function getRecordsAction(): Promise<PostRecord[]> {
  const user = await getCurrentUser();
  if (!user) return [];

  await initDb();

  return query<PostRecord>(
    `SELECT p.id, p.content, p.scene_tag, p.created_at, p.status, r.content as reply_content
     FROM posts p
     LEFT JOIN ai_replies r ON p.id = r.post_id
     WHERE p.user_id = ? AND p.status != 'deleted'
     ORDER BY p.created_at DESC`,
    [user.id]
  );
}

export async function deletePostAction(postId: string): Promise<{ success: boolean }> {
  const user = await getCurrentUser();
  if (!user) {
    return { success: false };
  }

  await initDb();

  // 检查是否是自己的帖子
  const post = queryOne<{ user_id: string }>('SELECT user_id FROM posts WHERE id = ?', [postId]);
  if (!post || post.user_id !== user.id) {
    return { success: false };
  }

  const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
  execute(`UPDATE posts SET status = 'deleted', updated_at = ? WHERE id = ?`, [now, postId]);

  revalidatePath('/records');
  return { success: true };
}

// ============ 收藏相关 ============

export async function toggleFavoriteAction(postId: string): Promise<{ success: boolean; isFavorite: boolean }> {
  const user = await getCurrentUser();
  if (!user) {
    return { success: false, isFavorite: false };
  }

  await initDb();

  const existing = queryOne<{ id: string }>(
    'SELECT id FROM favorites WHERE user_id = ? AND post_id = ?',
    [user.id, postId]
  );

  if (existing) {
    execute('DELETE FROM favorites WHERE id = ?', [existing.id]);
    return { success: true, isFavorite: false };
  } else {
    const favId = generateId('fav');
    const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
    execute(
      'INSERT INTO favorites (id, user_id, post_id, created_at) VALUES (?, ?, ?, ?)',
      [favId, user.id, postId, now]
    );
    return { success: true, isFavorite: true };
  }
}

// ============ 举报相关 ============

export async function submitReportAction(
  targetType: 'post' | 'ai_reply' | 'human_reply',
  targetId: string,
  reason: string
): Promise<{ success: boolean }> {
  const user = await getCurrentUser();
  if (!user) {
    return { success: false };
  }

  await initDb();

  const reportId = generateId('report');
  const now = new Date().toISOString().replace('T', ' ').substring(0, 19);

  execute(
    `INSERT INTO reports (id, user_id, target_type, target_id, reason, status, created_at)
     VALUES (?, ?, ?, ?, ?, 'open', ?)`,
    [reportId, user.id, targetType, targetId, reason, now]
  );

  return { success: true };
}

export interface SubmitHumanReplyRequestInput {
  postId: string;
  helpPoint: string;
  waitTime: '1h' | '24h' | '3d';
  preference: 'comfort' | 'balanced' | 'advice';
}

export async function submitHumanReplyRequestAction(input: SubmitHumanReplyRequestInput): Promise<{ success: boolean; orderId?: string; error?: string }> {
  const user = await getCurrentUser();
  if (!user) {
    return { success: false, error: '请先登录' };
  }

  if (!input.helpPoint.trim()) {
    return { success: false, error: '请填写具体需求' };
  }

  await initDb();

  const requestId = generateId('human');
  const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
  const priceMap = { '1h': 29.9, '24h': 19.9, '3d': 9.9 };
  const price = priceMap[input.waitTime];

  execute(
    `INSERT INTO human_reply_requests (id, user_id, post_id, help_point, wait_time, preference, status, price, created_at)
     VALUES (?, ?, ?, ?, ?, ?, 'pending_payment', ?, ?)`,
    [requestId, user.id, input.postId, input.helpPoint.trim(), input.waitTime, input.preference, price, now]
  );

  const order = await createOrder({
    userId: user.id,
    itemType: 'human_reply',
    itemId: requestId,
    amount: price,
  });

  await mockPayOrder(order.id);

  execute(
    `UPDATE human_reply_requests SET status = 'queued', paid_at = ? WHERE id = ?`,
    [now, requestId]
  );

  revalidatePath('/orders');
  revalidatePath('/admin/human-requests');

  return { success: true, orderId: order.id };
}

export interface OrderRecord {
  id: string;
  item_type: string;
  item_id: string | null;
  amount: number;
  status: string;
  paid_at: string | null;
  created_at: string;
}

export async function getOrdersAction(): Promise<OrderRecord[]> {
  const user = await getCurrentUser();
  if (!user) return [];
  return getUserOrders(user.id);
}