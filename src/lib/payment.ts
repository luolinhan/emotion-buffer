// 支付服务 Mock
// 开发环境模拟支付流程，生产环境接入真实支付

import { initDb, execute, query, queryOne, generateId, formatDate } from './db';

export interface CreateOrderParams {
  userId: string;
  itemType: 'membership_month' | 'human_reply';
  itemId?: string;
  amount: number;
}

export interface Order {
  id: string;
  user_id: string;
  item_type: string;
  item_id: string | null;
  amount: number;
  status: 'pending' | 'paid' | 'refunded' | 'cancelled';
  paid_at: string | null;
  created_at: string;
}

// 创建订单
export async function createOrder(params: CreateOrderParams): Promise<Order> {
  await initDb();

  const orderId = generateId('order');
  const now = formatDate(new Date());

  execute(
    `INSERT INTO orders (id, user_id, item_type, item_id, amount, status, created_at)
     VALUES (?, ?, ?, ?, ?, 'pending', ?)`,
    [orderId, params.userId, params.itemType, params.itemId || null, params.amount, now]
  );

  const order = queryOne<Order>('SELECT * FROM orders WHERE id = ?', [orderId]);
  return order!;
}

// Mock 支付（开发环境自动成功）
export async function mockPayOrder(orderId: string): Promise<boolean> {
  await initDb();

  const now = formatDate(new Date());

  execute(
    `UPDATE orders SET status = 'paid', paid_at = ? WHERE id = ?`,
    [now, orderId]
  );

  return true;
}

// 获取订单详情
export async function getOrder(orderId: string): Promise<Order | null> {
  await initDb();
  return queryOne<Order>('SELECT * FROM orders WHERE id = ?', [orderId]);
}

// 获取用户订单列表
export async function getUserOrders(userId: string): Promise<Order[]> {
  await initDb();
  return query<Order>('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC', [userId]);
}

// 真实支付接口（预留）
export async function createWechatPayment(orderId: string): Promise<{ payUrl: string }> {
  // TODO: 接入微信支付
  throw new Error('微信支付未配置');
}

export async function createAlipayPayment(orderId: string): Promise<{ payUrl: string }> {
  // TODO: 接入支付宝
  throw new Error('支付宝未配置');
}
