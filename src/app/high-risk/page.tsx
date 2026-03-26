'use client';

import { AlertTriangle, Home } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function HighRiskPage() {
  const router = useRouter();

  return (
    <div className="mobile-container">
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <div className="w-16 h-16 rounded-full bg-orange-500/10 flex items-center justify-center mb-6">
          <AlertTriangle className="w-8 h-8 text-orange-500" />
        </div>

        <h1 className="text-xl font-bold text-foreground mb-3 text-center">
          内容正在审核中
        </h1>

        <div className="text-sm text-muted-foreground space-y-3 text-center max-w-sm">
          <p>
            你的倾诉内容包含了一些需要特别关注的信息，我们的团队正在进行人工审核。
          </p>
          <p>
            这是为了确保你的安全，也是为了给你提供更合适的帮助。
          </p>
          <p className="text-xs pt-2">
            审核通常在 1-24 小时内完成，你可以稍后在「我的记录」中查看。
          </p>
        </div>

        <div className="mt-8 space-y-3 w-full max-w-sm">
          <button
            onClick={() => router.push('/records')}
            className="btn-secondary w-full"
          >
            查看我的记录
          </button>

          <button
            onClick={() => router.push('/')}
            className="btn-ghost w-full"
          >
            <Home className="w-4 h-4 mr-2" />
            返回首页
          </button>
        </div>

        <div className="mt-8 p-4 bg-muted/50 rounded-lg text-xs text-muted-foreground max-w-sm">
          <p className="font-medium mb-2">如果你正在经历危机：</p>
          <ul className="space-y-1 list-disc pl-4">
            <li>全国心理援助热线：400-161-9995</li>
            <li>北京心理危机干预热线：010-82951332</li>
            <li>上海心理援助热线：021-12320-5</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
