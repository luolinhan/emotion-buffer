// SQLite 数据库连接 (使用 sql.js 纯 JS 实现)
import initSqlJs, { Database, SqlValue } from 'sql.js';
import path from 'path';
import fs from 'fs';

let db: Database | null = null;
let dbPath: string;
let initPromise: Promise<Database> | null = null;
let saveTimer: NodeJS.Timeout | null = null;

// 数据库 Schema
const SCHEMA = `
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

-- 收藏表
CREATE TABLE IF NOT EXISTS favorites (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  post_id TEXT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, post_id)
);

-- 索引
CREATE INDEX IF NOT EXISTS idx_posts_user_id ON posts(user_id);
CREATE INDEX IF NOT EXISTS idx_posts_status ON posts(status);
CREATE INDEX IF NOT EXISTS idx_ai_replies_post_id ON ai_replies(post_id);
CREATE INDEX IF NOT EXISTS idx_reports_target ON reports(target_type, target_id);
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
`;

// 初始化数据库
export async function initDb(): Promise<Database> {
  // 如果已经初始化，直接返回
  if (db) return db;

  // 如果正在初始化，等待完成
  if (initPromise) return initPromise;

  initPromise = (async () => {
    // 加载 WASM 文件并转换为 ArrayBuffer
    const wasmPath = path.join(process.cwd(), 'node_modules', 'sql.js', 'dist', 'sql-wasm.wasm');
    const wasmBuffer = fs.readFileSync(wasmPath);
    const wasmBinary = wasmBuffer.buffer.slice(wasmBuffer.byteOffset, wasmBuffer.byteOffset + wasmBuffer.byteLength);

    const SQL = await initSqlJs({ wasmBinary });
    dbPath = path.join(process.cwd(), 'data', 'emotion-buffer.db');

    // 确保 data 目录存在
    const dataDir = path.dirname(dbPath);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    // 尝试加载现有数据库
    if (fs.existsSync(dbPath)) {
      const fileBuffer = fs.readFileSync(dbPath);
      db = new SQL.Database(fileBuffer);
    } else {
      db = new SQL.Database();
      // 创建表结构
      db.run(SCHEMA);
      saveDb();
    }

    return db;
  })();

  return initPromise;
}

// 保存数据库到文件
export function saveDb(): void {
  if (!db) return;
  const data = db.export();
  const buffer = Buffer.from(data);
  const backupPath = `${dbPath}.backup`;

  if (fs.existsSync(dbPath)) {
    fs.copyFileSync(dbPath, backupPath);
  }

  fs.writeFileSync(dbPath, buffer);
}

function scheduleSave(): void {
  if (saveTimer) {
    clearTimeout(saveTimer);
  }

  saveTimer = setTimeout(() => {
    saveDb();
    saveTimer = null;
  }, 50);
}

// 获取数据库实例
export function getDb(): Database {
  if (!db) throw new Error('Database not initialized. Call initDb() first.');
  return db;
}

// 生成唯一 ID
export function generateId(prefix: string = ''): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 11);
  return prefix ? `${prefix}_${timestamp}${random}` : `${timestamp}${random}`;
}

// 格式化日期
export function formatDate(date: Date | string | number): string {
  const d = new Date(date);
  return d.toISOString().replace('T', ' ').substring(0, 19);
}

// 执行查询并返回结果
export function query<T = unknown>(sql: string, params: SqlValue[] = []): T[] {
  const database = getDb();
  const stmt = database.prepare(sql);
  stmt.bind(params);

  const results: T[] = [];
  while (stmt.step()) {
    const row = stmt.getAsObject();
    results.push(row as T);
  }
  stmt.free();
  return results;
}

// 执行单条查询
export function queryOne<T = unknown>(sql: string, params: SqlValue[] = []): T | null {
  const results = query<T>(sql, params);
  return results.length > 0 ? results[0] : null;
}

// 执行插入/更新/删除
export function execute(sql: string, params: SqlValue[] = []): { changes: number; lastInsertRowId: number } {
  const database = getDb();
  database.run(sql, params);
  scheduleSave();
  return {
    changes: database.getRowsModified(),
    lastInsertRowId: Number(database.exec('SELECT last_insert_rowid()')[0]?.values[0]?.[0] || 0)
  };
}