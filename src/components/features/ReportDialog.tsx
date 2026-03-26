"use client";

import { useState } from "react";
import { AlertTriangle, Send } from "lucide-react";
import { REPORT_REASONS } from "@/types";

interface ReportDialogProps {
  targetType: "post" | "ai_reply" | "human_reply";
  targetId: string;
  onClose: () => void;
}

export function ReportDialog({ targetType, targetId, onClose }: ReportDialogProps) {
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async () => {
    if (!reason) return;

    setSubmitting(true);

    // TODO: 调用举报 API
    await new Promise(resolve => setTimeout(resolve, 500));

    setSubmitted(true);
    setSubmitting(false);
  };

  if (submitted) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="card-base w-full max-w-sm text-center py-8">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">举报成功</h3>
          <p className="text-sm text-muted-foreground mb-4">
            感谢你的反馈，我们会尽快处理
          </p>
          <button onClick={onClose} className="btn-primary w-full">
            关闭
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="card-base w-full max-w-sm">
        <h3 className="text-lg font-semibold text-foreground mb-4">举报</h3>

        <div className="space-y-2 mb-4">
          {REPORT_REASONS.map((r) => (
            <button
              key={r.id}
              onClick={() => setReason(r.id)}
              className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                reason === r.id
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-muted-foreground"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <button onClick={onClose} className="btn-secondary flex-1">
            取消
          </button>
          <button
            onClick={handleSubmit}
            disabled={!reason || submitting}
            className="btn-primary flex-1"
          >
            {submitting ? "提交中..." : "提交"}
          </button>
        </div>
      </div>
    </div>
  );
}