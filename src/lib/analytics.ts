// 埋点工具
// 支持本地日志和控制台输出，生产环境可接入第三方服务

export type EventName =
  | "login_success"
  | "onboarding_complete"
  | "post_submit"
  | "ai_reply_shown"
  | "continue_talk_click"
  | "human_reply_click"
  | "order_create"
  | "order_paid"
  | "report_submit";

interface EventParams {
  [key: string]: string | number | boolean | undefined;
}

// 事件名称常量
export const EVENTS = {
  LOGIN_SUCCESS: "login_success",
  ONBOARDING_COMPLETE: "onboarding_complete",
  POST_SUBMIT: "post_submit",
  AI_REPLY_SHOWN: "ai_reply_shown",
  CONTINUE_TALK_CLICK: "continue_talk_click",
  HUMAN_REPLY_CLICK: "human_reply_click",
  ORDER_CREATE: "order_create",
  ORDER_PAID: "order_paid",
  REPORT_SUBMIT: "report_submit",
} as const;

// 发送埋点事件
export function trackEvent(name: EventName, params?: EventParams): void {
  const event = {
    name,
    params: params || {},
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
  };

  // 开发环境打印到控制台
  if (process.env.NODE_ENV === "development") {
    console.log("[埋点]", JSON.stringify(event, null, 2));
  }

  // TODO: 接入第三方埋点服务
  // 示例: gtag('event', name, params);
}

// 页面浏览埋点
export function trackPageView(pageName: string): void {
  trackEvent("page_view" as EventName, { page: pageName });
}

// 用户 ID 关联
let userId: string | null = null;

export function setUserId(id: string): void {
  userId = id;
  if (process.env.NODE_ENV === "development") {
    console.log("[埋点] 用户ID已设置:", id);
  }
}

export function getUserId(): string | null {
  return userId;
}

// 清除用户 ID (退出登录)
export function clearUserId(): void {
  userId = null;
}