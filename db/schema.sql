-- 匿名情绪缓冲带 - 数据库 Schema v1
-- 使用 SQLite 语法 (可用于开发测试)

-- 用户表
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  phone TEXT UNIQUE NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  status TEXT DEFAULT 'active' CHECK(status IN ('active', 'banned')),
  risk_score INTEGER DEFAULT 0
);

-- 用户资料表
CREATE TABLE IF NOT EXISTS user_profiles (
  id TEXT PRIMARY KEY,
  user_id TEXT UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  nickname TEXT NOT NULL,
  age_confirmed INTEGER DEFAULT 0,
  age_confirmed_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 发声内容表
CREATE TABLE IF NOT EXISTS posts (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  scene_tag TEXT CHECK(scene_tag IN ('work', 'relationship', 'life', 'other')),
  reply_preference TEXT CHECK(reply_preference IN ('comfort', 'advice', 'company')),
  risk_level TEXT DEFAULT 'low' CHECK(risk_level IN ('low', 'medium', 'high', 'pending')),
  status TEXT DEFAULT 'submitted' CHECK(status IN ('draft', 'submitted', 'pending_review', 'replied', 'hidden', 'deleted')),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- AI 回复表
CREATE TABLE IF NOT EXISTS ai_replies (
  id TEXT PRIMARY KEY,
  post_id TEXT UNIQUE NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  summary TEXT,
  emotion_label TEXT,
  model TEXT DEFAULT 'mock',
  status TEXT DEFAULT 'success' CHECK(status IN ('pending', 'success', 'failed')),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 真人回复请求表
CREATE TABLE IF NOT EXISTS human_reply_requests (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  post_id TEXT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  help_point TEXT NOT NULL,
  wait_time TEXT NOT NULL CHECK(wait_time IN ('1h', '24h', '3d')),
  preference TEXT NOT NULL CHECK(preference IN ('comfort', 'balanced', 'advice')),
  status TEXT DEFAULT 'pending_payment' CHECK(status IN ('pending_payment', 'pending_review', 'queued', 'in_progress', 'completed', 'closed')),
  price REAL NOT NULL DEFAULT 9.9,
  paid_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 举报表
CREATE TABLE IF NOT EXISTS reports (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  target_type TEXT NOT NULL CHECK(target_type IN ('post', 'ai_reply', 'human_reply')),
  target_id TEXT NOT NULL,
  reason TEXT NOT NULL CHECK(reason IN ('inappropriate', 'uncomfortable', 'harassment', 'risk', 'other')),
  status TEXT DEFAULT 'open' CHECK(status IN ('open', 'reviewing', 'resolved', 'rejected')),
  admin_note TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 拉黑表
CREATE TABLE IF NOT EXISTS blocks (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  blocked_user_id TEXT,
  blocked_reply_id TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 订单表
CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_type TEXT NOT NULL CHECK(item_type IN ('membership_month', 'human_reply')),
  item_id TEXT,
  amount REAL NOT NULL,
  status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'paid', 'refunded', 'cancelled')),
  paid_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 审计日志表
CREATE TABLE IF NOT EXISTS audit_logs (
  id TEXT PRIMARY KEY,
  admin_id TEXT,
  action TEXT NOT NULL,
  target_type TEXT,
  target_id TEXT,
  details TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 索引
CREATE INDEX IF NOT EXISTS idx_posts_user_id ON posts(user_id);
CREATE INDEX IF NOT EXISTS idx_posts_status ON posts(status);
CREATE INDEX IF NOT EXISTS idx_ai_replies_post_id ON ai_replies(post_id);
CREATE INDEX IF NOT EXISTS idx_reports_target ON reports(target_type, target_id);
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);