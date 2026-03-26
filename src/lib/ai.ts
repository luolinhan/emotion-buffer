// AI 服务封装
// 支持 Coding Plan API / Mock 切换

export interface AIRequest {
  content: string;
  sceneTag?: string;
  replyPreference?: string;
}

export interface AIResponse {
  id: string;
  content: string;
  summary: string | null;
  emotionLabel: string | null;
  riskLevel: 'low' | 'medium' | 'high';
  model: string;
}

// AI 首响 prompt
const SYSTEM_PROMPT = `你是一个温暖、克制、真诚的情绪陪伴助手。你的任务是：
1. 先承接用户情绪，表达理解与陪伴
2. 简洁复述用户最核心的困扰
3. 根据用户偏好给出轻量回应：安慰为主、建议为主、或单纯陪伴
4. 对高风险内容保持谨慎，不做诊断、不说教、不承诺治疗

回复要求：
- 使用中文
- 长度控制在 100-220 字
- 语气自然、稳定、不过度热情
- 不使用 emoji
- 不编造经历，不使用模板化鸡汤`;

// Mock 回复
const MOCK_REPLIES = [
  "听到你今天的经历，我感到很心疼。明明不是你的问题，却要承受这些委屈。这种无力感一定让你很难受。\n\n我想告诉你，你的价值不是由别人的评价来定义的。\n\n你现在怎么样？愿意说说具体发生了什么吗？",
  "我能感受到你现在的疲惫。生活中总会有这样的时候，感觉一切都变得沉重。\n\n但请相信，这只是暂时的。你能够说出来，本身就是一种勇敢。\n\n有什么想说的，我在这里听。",
  "谢谢你的信任，愿意分享你的心事。被人误解真的很委屈，尤其是当这不是你的问题时。\n\n我想告诉你，你并不孤单。很多人都会有类似的经历。\n\n现在好受一点了吗？",
];

// 获取 AI 回复
export async function getAIReply(request: AIRequest): Promise<AIResponse> {
  const provider = process.env.AI_PROVIDER || 'mock';

  switch (provider) {
    case 'codingplan':
      return getCodingPlanReply(request);
    case 'mock':
    default:
      return getMockReply(request);
  }
}

// Mock 实现
function getMockReply(request: AIRequest): AIResponse {
  const reply = MOCK_REPLIES[Math.floor(Math.random() * MOCK_REPLIES.length)];

  return {
    id: `reply_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    content: reply,
    summary: request.content.slice(0, 50) + '...',
    emotionLabel: 'sad',
    riskLevel: 'low',
    model: 'mock',
  };
}

// Coding Plan API 实现 (基于阿里云 DashScope)
async function getCodingPlanReply(request: AIRequest): Promise<AIResponse> {
  const apiKey = process.env.AI_API_KEY;

  if (!apiKey) {
    console.warn('AI API key 未配置，使用 mock');
    return getMockReply(request);
  }

  try {
    const response = await fetch('https://coding.dashscope.aliyuncs.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.AI_MODEL || 'qwen3.5-plus',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          {
            role: 'user',
            content: `场景标签：${request.sceneTag || '未选择'}\n回应偏好：${request.replyPreference || '未选择'}\n用户内容：${request.content}`,
          },
        ],
        temperature: 0.7,
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      throw new Error(`AI API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0].message.content;

    return {
      id: `reply_${Date.now()}`,
      content,
      summary: request.content.slice(0, 50),
      emotionLabel: detectEmotion(content),
      riskLevel: detectRisk(request.content),
      model: 'qwen3.5-plus',
    };
  } catch (error) {
    console.error('AI API 调用失败:', error);
    return getMockReply(request);
  }
}

// 简单情绪检测
function detectEmotion(text: string): string {
  const lowerText = text.toLowerCase();

  if (lowerText.includes('难过') || lowerText.includes('伤心') || lowerText.includes('委屈')) {
    return 'sad';
  }
  if (lowerText.includes('焦虑') || lowerText.includes('担心') || lowerText.includes('紧张')) {
    return 'anxious';
  }
  if (lowerText.includes('生气') || lowerText.includes('愤怒') || lowerText.includes('不满')) {
    return 'angry';
  }
  if (lowerText.includes('开心') || lowerText.includes('高兴') || lowerText.includes('快乐')) {
    return 'happy';
  }

  return 'neutral';
}

// 风险检测
function detectRisk(text: string): 'low' | 'medium' | 'high' {
  const lowerText = text.toLowerCase();

  // 高风险关键词
  const highRiskWords = ['自杀', '自残', '不想活', '结束生命', '死了一了百了'];
  if (highRiskWords.some(word => lowerText.includes(word))) {
    return 'high';
  }

  // 中风险关键词
  const mediumRiskWords = ['绝望', '崩溃', '抑郁', '焦虑', '痛苦', '无法承受'];
  if (mediumRiskWords.some(word => lowerText.includes(word))) {
    return 'medium';
  }

  return 'low';
}