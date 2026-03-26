'use client';

import { useState, Suspense } from 'react';
import { Send, Loader2, ArrowLeft } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { submitHumanReplyRequestAction } from '@/lib/actions';

const WAIT_TIME_OPTIONS = [
  { id: '1h' as const, label: '1小时内', price: 29.9 },
  { id: '24h' as const, label: '24小时内', price: 19.9 },
  { id: '3d' as const, label: '3天内', price: 9.9 },
];

const PREFERENCE_OPTIONS = [
  { id: 'comfort' as const, label: '安慰为主', desc: '希望得到温暖的陪伴和理解' },
  { id: 'balanced' as const, label: '平衡回应', desc: '既要安慰也要建议' },
  { id: 'advice' as const, label: '建议为主', desc: '希望得到实用的建议和方法' },
];

function HumanReplyRequestContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const postId = searchParams.get('postId');

  const [helpPoint, setHelpPoint] = useState('');
  const [waitTime, setWaitTime] = useState<'1h' | '24h' | '3d'>('24h');
  const [preference, setPreference] = useState<'comfort' | 'balanced' | 'advice'>('balanced');
  const [loading, setLoading] = useState(false);

  const selectedPrice = WAIT_TIME_OPTIONS.find(opt => opt.id === waitTime)?.price || 9.9;

  const handleSubmit = async () => {
    if (!helpPoint.trim() || !postId || loading) return;

    setLoading(true);
    try {
      const result = await submitHumanReplyRequestAction({
        postId,
        helpPoint,
        waitTime,
        preference,
      });

      if (result.success && result.orderId) {
        router.push(`/orders?highlight=${result.orderId}`);
      }
    } catch (e) {
      console.error('提交失败:', e);
      alert('提交失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  if (!postId) {
    return (
      <div className="mobile-container">
        <div className="flex-1 flex items-center justify-center px-4">
          <div className="text-center">
            <p className="text-muted-foreground mb-4">缺少必要参数</p>
            <button onClick={() => router.push('/records')} className="btn-primary">
              返回记录
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mobile-container">
      <div className="px-4 pt-6 pb-2 flex items-center gap-3">
        <button onClick={() => router.back()} className="p-2 hover:bg-muted rounded-lg">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-bold text-foreground">申请真人回复</h1>
      </div>

      <div className="flex-1 px-4 py-4 space-y-5 overflow-y-auto">
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 text-sm">
          <p className="text-foreground">
            真人回复由经过培训的倾听者提供，他们会认真阅读你的倾诉，给出更有针对性的回应。
          </p>
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">
            你最希望得到什么帮助？ <span className="text-red-500">*</span>
          </label>
          <textarea
            placeholder="例如：我不知道该不该辞职，希望有人帮我分析一下..."
            value={helpPoint}
            onChange={(e) => setHelpPoint(e.target.value.slice(0, 200))}
            className="textarea-base min-h-[120px]"
            disabled={loading}
          />
          <div className="text-xs text-muted-foreground mt-1 text-right">
            {helpPoint.length}/200
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">
            期望回复时间
          </label>
          <div className="space-y-2">
            {WAIT_TIME_OPTIONS.map((option) => (
              <button
                key={option.id}
                onClick={() => setWaitTime(option.id)}
                className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                  waitTime === option.id
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-muted-foreground'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-foreground">{option.label}</span>
                  <span className="text-primary font-bold">¥{option.price}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">
            回应偏好
          </label>
          <div className="space-y-2">
            {PREFERENCE_OPTIONS.map((option) => (
              <button
                key={option.id}
                onClick={() => setPreference(option.id)}
                className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                  preference === option.id
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-muted-foreground'
                }`}
              >
                <div className="font-medium text-foreground">{option.label}</div>
                <div className="text-sm text-muted-foreground">{option.desc}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 pb-6 pt-2 border-t border-border">
        <div className="flex items-center justify-between mb-3 text-sm">
          <span className="text-muted-foreground">需支付</span>
          <span className="text-2xl font-bold text-primary">¥{selectedPrice}</span>
        </div>
        <button
          onClick={handleSubmit}
          disabled={!helpPoint.trim() || loading}
          className="btn-primary w-full h-12"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              提交中...
            </>
          ) : (
            <>
              <Send className="w-4 h-4 mr-2" />
              提交申请
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default function HumanReplyRequestPage() {
  return (
    <Suspense fallback={<div className="mobile-container"><div className="flex-1 flex items-center justify-center"><div className="text-muted-foreground">加载中...</div></div></div>}>
      <HumanReplyRequestContent />
    </Suspense>
  );
}
