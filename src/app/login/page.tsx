'use client';

import { useState } from 'react';
import { Heart, Shield, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { loginAction } from '@/lib/actions';


export default function LoginPage() {
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [sendingCode, setSendingCode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSendCode = async () => {
    if (phone.length !== 11 || sendingCode) return;

    setSendingCode(true);
    setError('');

    try {
      console.log('发送验证码到:', phone);
      const response = await fetch('/api/sms/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone }),
      });
      const result = await response.json();
      console.log('验证码发送结果:', result);

      if (result.success) {
        setCodeSent(true);
      } else {
        setError(result.message || '验证码发送失败');
      }
    } catch (e) {
      console.error('验证码发送错误:', e);
      setError('验证码发送失败，请重试');
    } finally {
      setSendingCode(false);
    }
  };

  const handleLogin = async () => {
    console.log('登录按钮点击', { phone, code, phoneLen: phone.length, codeLen: code.length, loading });

    if (phone.length !== 11 || code.length !== 6 || loading) {
      console.log('登录条件不满足，返回');
      return;
    }

    setLoading(true);
    setError('');

    try {
      console.log('开始登录...');
      const formData = new FormData();
      formData.set('phone', phone);
      formData.set('code', code);

      const result = await loginAction(formData);
      console.log('登录结果:', result);

      if (result.success) {
        console.log('登录成功，跳转到 /onboarding');
        router.push('/onboarding');
        router.refresh();
      } else {
        setError(result.error || '登录失败');
        setLoading(false);
      }
    } catch (e) {
      console.error('登录错误:', e);
      setError('登录失败，请重试');
      setLoading(false);
    }
  };

  const isValid = phone.length === 11 && code.length === 6;

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 11);
    setPhone(value);
  };

  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 6);
    setCode(value);
  };

  return (
    <div className="mobile-container bg-gradient-to-b from-background to-muted/30" style={{ minHeight: '100vh' }}>
      {/* 顶部 Logo 和文案 */}
      <div className="flex flex-col items-center justify-center pt-16 pb-8 px-6">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
          <Heart className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2">匿名情绪缓冲带</h1>
        <p className="text-muted-foreground text-center text-sm">
          在这里，你可以安全地倾诉<br />
          没有人知道你是谁
        </p>
      </div>

      {/* 表单区域 */}
      <div className="px-6 py-4">
        <div className="card-base space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">
              手机号
            </label>
            <div className="flex gap-2">
              <input
                type="tel"
                placeholder="请输入手机号"
                value={phone}
                onChange={handlePhoneChange}
                className="input-base flex-1"
                disabled={loading || sendingCode}
              />
              <button
                onClick={handleSendCode}
                disabled={phone.length !== 11 || sendingCode || loading}
                className="btn-secondary px-4 whitespace-nowrap"
              >
                {sendingCode ? '发送中...' : codeSent ? '重新发送' : '发送验证码'}
              </button>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">
              验证码
            </label>
            <input
              type="tel"
              placeholder="请输入 6 位验证码"
              value={code}
              onChange={handleCodeChange}
              className="input-base"
              disabled={loading}
            />
            <p className="text-xs text-muted-foreground mt-1">
              开发环境固定验证码：123456
            </p>
          </div>

          {error && (
            <p className="text-sm text-destructive">{error}</p>
          )}

          <button
            onClick={handleLogin}
            disabled={!isValid || loading}
            className="btn-primary w-full h-11"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                登录中...
              </>
            ) : (
              '登录'
            )}
          </button>
        </div>
      </div>

      {/* 协议说明 */}
      <div className="px-6 py-4 text-center">
        <p className="text-xs text-muted-foreground mb-2">
          登录即表示同意
          <a href="/terms" className="text-primary ml-1">《用户协议》</a>
          和
          <a href="/privacy" className="text-primary ml-1">《隐私政策》</a>
        </p>
        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Shield className="w-4 h-4" />
          <span>本平台仅面向 18 周岁以上用户</span>
        </div>
      </div>
    </div>
  );
}