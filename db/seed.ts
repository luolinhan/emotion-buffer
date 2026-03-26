// 种子数据

// 匿名昵称前缀池
export const NICKNAME_PREFIXES = [
  "晚风", "星光", "月光", "微光", "暖阳", "薄雾", "云朵", "落叶",
  "晨露", "夜雨", "清风", "明月", "远山", "静水", "飞鸟", "游鱼",
  "蒲公英", "萤火虫", "小确幸", "时光", "流年", "岁月", "记忆",
];

// 随机生成 4 位数字
function generateRandomNumber(): string {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

// 生成随机昵称
export function generateNickname(): string {
  const prefix = NICKNAME_PREFIXES[Math.floor(Math.random() * NICKNAME_PREFIXES.length)];
  const number = generateRandomNumber();
  return `${prefix} ${number}`;
}

// 测试用户
export const TEST_USERS = [
  {
    phone: "13800138000",
    nickname: "晚风 2741",
    ageConfirmed: true,
  },
  {
    phone: "13900139000",
    nickname: "星光 8392",
    ageConfirmed: true,
  },
];

// 测试发声内容
export const TEST_POSTS = [
  {
    content: "今天在公司被领导骂了，明明不是我的问题，却要我背锅。感觉很委屈，又不能反驳，心情很低落。",
    sceneTag: "work",
    replyPreference: "comfort",
  },
  {
    content: "和男朋友吵架了，他总是嫌我烦，有时候觉得自己不被理解。",
    sceneTag: "relationship",
    replyPreference: "advice",
  },
  {
    content: "最近失眠好严重，压力大得睡不着，想的事情太多。",
    sceneTag: "life",
    replyPreference: "company",
  },
];

// 场景标签
export const SCENE_TAGS = [
  { id: "work", label: "工作" },
  { id: "relationship", label: "感情" },
  { id: "life", label: "生活" },
  { id: "other", label: "其他" },
];

// 回应偏好
export const REPLY_PREFERENCES = [
  { id: "comfort", label: "安慰为主", desc: "给我温暖和理解" },
  { id: "advice", label: "建议为主", desc: "给我一些建议" },
  { id: "company", label: "陪伴即可", desc: "只要陪着我就好" },
];

// 举报原因
export const REPORT_REASONS = [
  { id: "inappropriate", label: "不适内容" },
  { id: "uncomfortable", label: "让我不舒服" },
  { id: "harassment", label: "疑似骚扰/导流" },
  { id: "risk", label: "风险内容" },
  { id: "other", label: "其他" },
];

// 商品配置
export const PRODUCTS = [
  {
    id: "membership_month",
    name: "月卡会员",
    description: "30 天内无限次 AI 回复",
    price: 29.9,
  },
  {
    id: "human_reply",
    name: "真人认真回复",
    description: "由真人志愿者认真回复一次",
    price: 9.9,
  },
];