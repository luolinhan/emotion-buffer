"use server";

import { redirect } from "next/navigation";
import { POST_STATUS, RISK_LEVEL, SCENE_TAGS, REPLY_PREFERENCES } from "@/types";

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

// 敏感词列表 (简化版)
const SENSITIVE_WORDS = [
  "自杀", "自残", "杀人", "死", "不想活",
];

// 风险检测
function checkRiskLevel(content: string): "low" | "medium" | "high" {
  const lowerContent = content.toLowerCase();

  // 高风险：包含自杀相关内容
  if (SENSITIVE_WORDS.some(word => lowerContent.includes(word))) {
    return "high";
  }

  // 中风险：包含一些需要关注的词汇
  const mediumRiskWords = ["难过", "绝望", "崩溃", "抑郁", "焦虑"];
  if (mediumRiskWords.some(word => lowerContent.includes(word))) {
    return "medium";
  }

  return "low";
}

// 验证输入
function validateInput(input: SubmitPostInput): string | null {
  if (!input.content || input.content.trim().length === 0) {
    return "内容不能为空";
  }

  if (input.content.length > 1000) {
    return "内容不能超过 1000 字";
  }

  if (input.sceneTag && !SCENE_TAGS.find(t => t.id === input.sceneTag)) {
    return "无效的场景标签";
  }

  if (input.replyPreference && !REPLY_PREFERENCES.find(p => p.id === input.replyPreference)) {
    return "无效的回应偏好";
  }

  return null;
}

// 模拟生成 post ID
function generatePostId(): string {
  return `post_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// 模拟保存到数据库
async function saveToDatabase(input: SubmitPostInput, riskLevel: "low" | "medium" | "high"): Promise<string> {
  const postId = generatePostId();

  // TODO: 实际保存到数据库
  console.log("保存发声:", {
    id: postId,
    content: input.content,
    sceneTag: input.sceneTag,
    replyPreference: input.replyPreference,
    riskLevel,
    status: riskLevel === "high" ? POST_STATUS.PENDING_REVIEW : POST_STATUS.SUBMITTED,
  });

  // 模拟数据库延迟
  await new Promise(resolve => setTimeout(resolve, 100));

  return postId;
}

// 生成 AI 回复
async function generateAIReply(postId: string, content: string, preference: string | undefined): Promise<void> {
  // TODO: 调用 AI 服务
  console.log("生成 AI 回复:", { postId, content, preference });

  // 模拟延迟
  await new Promise(resolve => setTimeout(resolve, 500));
}

/**
 * 提交发声
 * - 验证输入
 * - 风险检测
 * - 保存到数据库
 * - 如果需要审核，跳转到审核页
 * - 否则生成 AI 回复并跳转到回复页
 */
export async function submitPost(input: SubmitPostInput): Promise<SubmitPostResult> {
  // 验证输入
  const validationError = validateInput(input);
  if (validationError) {
    return { success: false, error: validationError };
  }

  // 风险检测
  const riskLevel = checkRiskLevel(input.content);

  // 检查是否需要人工审核
  const needsReview = riskLevel === "high";

  // 保存到数据库
  const postId = await saveToDatabase(input, riskLevel);

  if (needsReview) {
    // 高风险内容需要审核
    return { success: true, postId, needsReview: true };
  }

  // 生成 AI 回复
  await generateAIReply(postId, input.content, input.replyPreference);

  return { success: true, postId };
}

/**
 * 提交后的跳转处理
 */
export async function handlePostRedirect(result: SubmitPostResult): Promise<void> {
  if (!result.success || !result.postId) {
    throw new Error(result.error || "提交失败");
  }

  if (result.needsReview) {
    redirect("/high-risk");
  }

  redirect(`/reply/${result.postId}`);
}