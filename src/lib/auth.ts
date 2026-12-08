// 认证服务
import { cookies } from 'next/headers';
import { initDb, queryOne, execute, generateId } from './db';

// 匿名昵称前缀池
const NICKNAME_PREFIXES = [
  '晚风', '星光', '月光', '微光', '暖阳', '薄雾', '云朵', '落叶',
  '晨露', '夜雨', '清风', '明月', '远山', '静水', '飞鸟', '游鱼',
  '蒲公英', '萤火虫', '小确幸', '时光', '流年', '岁月', '记忆',
];

// 生成随机昵称
function generateNickname(): string {
  const prefix = NICKNAME_PREFIXES[Math.floor(Math.random() * NICKNAME_PREFIXES.length)];
  const number = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}${number}`;
}

// 用户类型
export interface User {
  id: string;
  phone: string;
  created_at: string;
  status: 'active' | 'banned';
  risk_score: number;
}

export interface UserProfile {
  id: string;
  user_id: string;
  nickname: string;
  age_confirmed: number;
  age_confirmed_at: string | null;
  created_at: string;
}

// Session 用户信息
export interface SessionUser {
  id: string;
  userId?: string;
  phone: string;
  nickname: string;
  ageConfirmed: boolean;
}

// Cookie 名称
const SESSION_COOKIE = 'emotion-buffer-session';

// 创建或获取用户
export async function loginWithPhone(phone: string): Promise<{ user: User; profile: UserProfile; isNew: boolean }> {
  await initDb();

  // 查找现有用户
  let user = queryOne<User>('SELECT * FROM users WHERE phone = ?', [phone]);

  if (user) {
    const profile = queryOne<UserProfile>('SELECT * FROM user_profiles WHERE user_id = ?', [user.id]);
    if (!profile) {
      // 用户存在但没有 profile，创建一个
      const profileId = generateId('profile');
      execute(
        'INSERT INTO user_profiles (id, user_id, nickname, age_confirmed) VALUES (?, ?, ?, 0)',
        [profileId, user.id, generateNickname()]
      );
      const newProfile = queryOne<UserProfile>('SELECT * FROM user_profiles WHERE user_id = ?', [user.id]);
      return { user, profile: newProfile!, isNew: false };
    }
    return { user, profile, isNew: false };
  }

  // 创建新用户
  const userId = generateId('user');
  const profileId = generateId('profile');
  const nickname = generateNickname();

  execute(
    'INSERT INTO users (id, phone, status, risk_score) VALUES (?, ?, \'active\', 0)',
    [userId, phone]
  );

  execute(
    'INSERT INTO user_profiles (id, user_id, nickname, age_confirmed) VALUES (?, ?, ?, 0)',
    [profileId, userId, nickname]
  );

  user = queryOne<User>('SELECT * FROM users WHERE id = ?', [userId]);
  const profile = queryOne<UserProfile>('SELECT * FROM user_profiles WHERE user_id = ?', [userId]);

  return { user: user!, profile: profile!, isNew: true };
}

// 设置 session
export async function setSession(userId: string, phone: string, nickname: string, ageConfirmed: boolean): Promise<void> {
  const cookieStore = await cookies();
  const sessionData = JSON.stringify({ id: userId, userId, phone, nickname, ageConfirmed });
  cookieStore.set(SESSION_COOKIE, sessionData, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30, // 30 天
    path: '/',
  });
}

// 获取当前用户
export async function getCurrentUser(): Promise<SessionUser | null> {
  try {
    const cookieStore = await cookies();
    const sessionData = cookieStore.get(SESSION_COOKIE)?.value;

    if (!sessionData) return null;

    const session = JSON.parse(sessionData) as SessionUser;
    if (!session.id && session.userId) {
      return { ...session, id: session.userId };
    }
    return session;
  } catch {
    return null;
  }
}

// 确认年龄
export async function confirmAge(userId: string): Promise<void> {
  await initDb();
  const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
  execute(
    'UPDATE user_profiles SET age_confirmed = 1, age_confirmed_at = ? WHERE user_id = ?',
    [now, userId]
  );
}

// 更新 session 中的年龄确认状态
export async function updateAgeConfirmed(): Promise<void> {
  const user = await getCurrentUser();
  if (!user) return;

  await setSession(user.id, user.phone, user.nickname, true);
}

// 清除 session (登出)
export async function clearSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

// 检查用户是否被封禁
export async function isUserBanned(userId: string): Promise<boolean> {
  await initDb();
  const user = queryOne<User>('SELECT status FROM users WHERE id = ?', [userId]);
  return user?.status === 'banned';
}
