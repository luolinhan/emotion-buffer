// 短信验证服务
// 开发环境使用固定验证码，生产环境接入真实短信服务

interface SMSResult {
  success: boolean;
  message?: string;
}

// 验证码存储（内存，仅用于开发）
const verificationCodes = new Map<string, { code: string; expiresAt: number }>();

// 发送验证码
export async function sendVerificationCode(phone: string): Promise<SMSResult> {
  const env = process.env.NODE_ENV;

  if (env === 'development') {
    // 开发环境：使用固定验证码 123456
    const code = '123456';
    const expiresAt = Date.now() + 5 * 60 * 1000; // 5分钟有效期

    verificationCodes.set(phone, { code, expiresAt });

    console.log(`[SMS Mock] 验证码已发送到 ${phone}: ${code}`);
    return { success: true, message: '验证码已发送（开发环境固定为123456）' };
  }

  // 生产环境：接入真实短信服务
  return sendRealSMS(phone);
}

// 验证验证码
export async function verifyCode(phone: string, code: string): Promise<boolean> {
  const env = process.env.NODE_ENV;

  if (env === 'development') {
    // 开发环境：验证固定验证码
    const stored = verificationCodes.get(phone);

    if (!stored) {
      return code === '123456';
    }

    if (Date.now() > stored.expiresAt) {
      verificationCodes.delete(phone);
      return false;
    }

    if (stored.code === code) {
      verificationCodes.delete(phone);
      return true;
    }

    return false;
  }

  // 生产环境：验证真实验证码
  return verifyRealSMS(phone, code);
}

// 生产环境：发送真实短信（预留接口）
async function sendRealSMS(phone: string): Promise<SMSResult> {
  const provider = process.env.SMS_PROVIDER || 'aliyun';

  try {
    switch (provider) {
      case 'aliyun':
        return await sendAliyunSMS(phone);
      case 'tencent':
        return await sendTencentSMS(phone);
      default:
        throw new Error(`不支持的短信服务商: ${provider}`);
    }
  } catch (error) {
    console.error('发送短信失败:', error);
    return { success: false, message: '发送失败，请稍后重试' };
  }
}

// 生产环境：验证真实短信（预留接口）
async function verifyRealSMS(phone: string, code: string): Promise<boolean> {
  // TODO: 实现真实验证逻辑
  return false;
}

// 阿里云短信（预留）
async function sendAliyunSMS(phone: string): Promise<SMSResult> {
  // TODO: 接入阿里云短信 SDK
  // const accessKeyId = process.env.ALIYUN_ACCESS_KEY_ID;
  // const accessKeySecret = process.env.ALIYUN_ACCESS_KEY_SECRET;
  // const signName = process.env.ALIYUN_SMS_SIGN_NAME;
  // const templateCode = process.env.ALIYUN_SMS_TEMPLATE_CODE;

  throw new Error('阿里云短信未配置');
}

// 腾讯云短信（预留）
async function sendTencentSMS(phone: string): Promise<SMSResult> {
  // TODO: 接入腾讯云短信 SDK
  throw new Error('腾讯云短信未配置');
}

// 生成随机验证码
function generateCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}
