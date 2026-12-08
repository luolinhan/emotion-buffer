"use client";

import { useState, useTransition } from "react";
import { Shield, Heart, AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { confirmAgeAction } from "@/lib/actions";

export default function OnboardingPage() {
  const [agreed, setAgreed] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleConfirm = () => {
    if (!agreed) return;

    startTransition(async () => {
      const result = await confirmAgeAction();
      if (result.success) {
        router.push("/post");
        router.refresh();
      }
    });
  };

  return (
    <div className="mobile-container bg-gradient-to-b from-background to-muted/30">
      <div className="flex flex-col items-center pt-12 pb-6 px-6">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
          <Heart className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-3">欢迎来到匿名情绪缓冲带</h1>
      </div>

      {/* 平台说明 */}
      <div className="flex-1 px-6 py-4 space-y-4">
        <div className="card-base space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="text-primary font-bold">前</span>
            </div>
            <div>
              <h3 className="font-medium text-foreground">前台完全匿名</h3>
              <p className="text-sm text-muted-foreground">
                你会获得一个随机昵称（如「晚风2741」），所有人看到的都是这个昵称，不知道你是谁。
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="text-primary font-bold">后</span>
            </div>
            <div>
              <h3 className="font-medium text-foreground">后台记录手机号</h3>
              <p className="text-sm text-muted-foreground">
                为确保平台安全，我们记录你的手机号用于风控，但不会对外展示。
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-destructive/10 flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-4 h-4 text-destructive" />
            </div>
            <div>
              <h3 className="font-medium text-foreground">平台边界</h3>
              <p className="text-sm text-muted-foreground">
                这是一个情绪倾诉平台，不是医疗机构。如果你正在经历心理危机，请寻求专业帮助。
              </p>
            </div>
          </div>
        </div>

        {/* 年龄确认 */}
        <div className="card-base">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-1 w-5 h-5 rounded border-border text-primary focus:ring-primary"
            />
            <div className="text-sm">
              <span className="text-foreground">我已年满 18 周岁</span>
              <p className="text-muted-foreground mt-1">
                我理解这是一个情绪倾诉平台，会对自己的行为负责。
              </p>
            </div>
          </label>
        </div>
      </div>

      {/* 底部按钮 */}
      <div className="px-6 pb-8">
        <button
          onClick={handleConfirm}
          disabled={!agreed || isPending}
          className="btn-primary w-full h-12 text-base"
        >
          {isPending ? "进入中..." : "进入平台"}
        </button>
        <div className="flex items-center justify-center gap-1 mt-4 text-xs text-muted-foreground">
          <Shield className="w-3 h-3" />
          <span>你的隐私会得到保护</span>
        </div>
      </div>
    </div>
  );
}
