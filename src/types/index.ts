// 用户类型
export interface User {
  id: string;
  phone: string;
  createdAt: Date;
  status: "active" | "banned";
  riskScore: number;
}

// 用户资料
export interface UserProfile {
  id: string;
  userId: string;
  nickname: string;
  ageConfirmed: boolean;
  ageConfirmedAt: Date | null;
  createdAt: Date;
}

// 发声内容
export interface Post {
  id: string;
  userId: string;
  content: string;
  sceneTag: string | null;
  replyPreference: string | null;
  riskLevel: "low" | "medium" | "high" | "pending";
  status: "draft" | "submitted" | "pending_review" | "replied" | "hidden" | "deleted";
  createdAt: Date;
  updatedAt: Date;
}

// AI 回复
export interface AIReply {
  id: string;
  postId: string;
  content: string;
  summary: string | null;
  emotionLabel: string | null;
  model: string;
  status: "pending" | "success" | "failed";
  createdAt: Date;
}

// 真人回复请求
export interface HumanReplyRequest {
  id: string;
  userId: string;
  postId: string;
  helpPoint: string;
  waitTime: string;
  preference: string;
  status: "pending_payment" | "pending_review" | "queued" | "in_progress" | "completed" | "closed";
  price: number;
  paidAt: Date | null;
  createdAt: Date;
}

// 举报
export interface Report {
  id: string;
  userId: string;
  targetType: "post" | "ai_reply" | "human_reply";
  targetId: string;
  reason: string;
  status: "open" | "reviewing" | "resolved" | "rejected";
  adminNote: string | null;
  createdAt: Date;
}

// 拉黑
export interface Block {
  id: string;
  userId: string;
  blockedUserId: string | null;
  blockedReplyId: string | null;
  createdAt: Date;
}

// 订单
export interface Order {
  id: string;
  userId: string;
  itemType: "membership_month" | "human_reply";
  itemId: string | null;
  amount: number;
  status: "pending" | "paid" | "refunded" | "cancelled";
  paidAt: Date | null;
  createdAt: Date;
}

// 审计日志
export interface AuditLog {
  id: string;
  adminId: string;
  action: string;
  targetType: string;
  targetId: string;
  details: string | null;
  createdAt: Date;
}

// 场景标签枚举
export const SCENE_TAGS = [
  { id: "work", label: "工作" },
  { id: "relationship", label: "感情" },
  { id: "life", label: "生活" },
  { id: "other", label: "其他" },
] as const;

// 回应偏好枚举
export const REPLY_PREFERENCES = [
  { id: "comfort", label: "安慰为主", desc: "给我温暖和理解" },
  { id: "advice", label: "建议为主", desc: "给我一些建议" },
  { id: "company", label: "陪伴即可", desc: "只要陪着我就好" },
] as const;

// 举报原因枚举
export const REPORT_REASONS = [
  { id: "inappropriate", label: "不适内容" },
  { id: "uncomfortable", label: "让我不舒服" },
  { id: "harassment", label: "疑似骚扰/导流" },
  { id: "risk", label: "风险内容" },
  { id: "other", label: "其他" },
] as const;

// 订单状态
export const ORDER_STATUS = {
  PENDING: "pending",
  PAID: "paid",
  REFUNDED: "refunded",
  CANCELLED: "cancelled",
} as const;

// 内容状态
export const POST_STATUS = {
  DRAFT: "draft",
  SUBMITTED: "submitted",
  PENDING_REVIEW: "pending_review",
  REPLIED: "replied",
  HIDDEN: "hidden",
  DELETED: "deleted",
} as const;

// 风险等级
export const RISK_LEVEL = {
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
  PENDING: "pending",
} as const;