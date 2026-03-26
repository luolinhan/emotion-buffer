import { NextRequest, NextResponse } from 'next/server';
import { sendVerificationCode } from '@/lib/sms';

export async function POST(request: NextRequest) {
  try {
    const { phone } = (await request.json()) as { phone?: string };

    if (!phone || !/^1[3-9]\d{9}$/.test(phone)) {
      return NextResponse.json({ success: false, message: '手机号格式不正确' }, { status: 400 });
    }

    const result = await sendVerificationCode(phone);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ success: false, message: '发送失败，请稍后重试' }, { status: 500 });
  }
}
