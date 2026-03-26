"use client";

import { useState } from "react";
import { Heart, MessageCircle, Bookmark, FileText, User, Sparkles, Loader2 } from "lucide-react";

// 模拟数据
const mockPost = {
  id: "1",
  content: "今天在公司被领导骂了，明明不是我的问题，却要我背锅。感觉很委屈，又不能反驳，心情很低落。",
  scene: "工作",
  createdAt: "2024-01-15 14:30",
};

const mockReply = {
  id: "1",
  content: "听到你今天的经历，我感到很心疼。明明不是你的问题，却要承受领导的情绪，这种委屈一定很难受。\n\n工作中有时就是这样，即使我们做得再好，也可能遇到不公平的对待。但我想告诉你，你的价值不是由别人的评价来定义的。\n\n你现在怎么样？方便的话，可以说说具体发生了什么吗？",
  createdAt: "2024-01-15 14:31",
};

interface LoadingSkeletonProps {
  lines?: number;
}

function ContentSkeleton({ lines = 3 }: LoadingSkeletonProps) {
  return (
    <div className="space-y-3">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="skeleton h-4"
          style={{ width: i === lines - 1 ? "60%" : "100%" }}
        />
      ))}
    </div>
  );
}

export default function ReplyPage() {
  const [loading, setLoading] = useState(false);
  const [post] = useState(mockPost);
  const [reply, setReply] = useState<typeof mockReply | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showContinueInput, setShowContinueInput] = useState(false);
  const [continueContent, setContinueContent] = useState("");

  // 模拟 AI 生成
  useState(() => {
    setLoading(true);
    setTimeout(() => {
      setReply(mockReply);
      setLoading(false);
    }, 2000);
  });

  const handleCollect = () => {
    setIsFavorite(!isFavorite);
  };

  const handleGenerateMemo = () => {
    // 生成情绪备忘
    const memo = `【情绪备忘】${new Date().toLocaleDateString()}\n场景：${post.scene}\n\n${post.content.slice(0, 50)}...\n\nAI回应要点：`;
    navigator.clipboard.writeText(memo);
    alert("已复制到剪贴板");
  };

  const handleHumanReply = () => {
    window.location.href = "/human-reply-request";
  };

  return (
    <div className="mobile-container">
      {/* 顶部 */}
      <div className="px-4 pt-6 pb-4 border-b border-border">
        <h1 className="text-xl font-bold text-foreground">AI 回应</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
        {/* 用户原文卡片 */}
        <div className="card-base">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
              <User className="w-3 h-3 text-muted-foreground" />
            </div>
            <span className="text-sm text-muted-foreground">
              晚风 2741 · {post.scene}
            </span>
          </div>
          <p className="text-foreground whitespace-pre-wrap">{post.content}</p>
        </div>

        {/* AI 回复卡片 */}
        <div className="card-base border-primary/20">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-primary" />
            </div>
            <span className="text-sm text-muted-foreground">AI 回应</span>
          </div>

          {loading ? (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="text-sm">正在思考...</span>
            </div>
          ) : reply ? (
            <p className="text-foreground whitespace-pre-wrap">{reply.content}</p>
          ) : (
            <ContentSkeleton />
          )}
        </div>

        {/* 继续说输入框 */}
        {showContinueInput && (
          <div className="card-base space-y-3">
            <textarea
              placeholder="继续说..."
              value={continueContent}
              onChange={(e) => setContinueContent(e.target.value)}
              className="textarea-base min-h-[100px]"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowContinueInput(false)}
                className="btn-secondary px-4"
              >
                取消
              </button>
              <button
                onClick={() => {
                  // TODO: 提交继续说的内容
                  console.log("继续说:", continueContent);
                  setShowContinueInput(false);
                  setContinueContent("");
                }}
                disabled={!continueContent.trim()}
                className="btn-primary px-4"
              >
                发送
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 底部操作按钮 */}
      <div className="px-4 pb-6 pt-4 border-t border-border space-y-3">
        {/* 主要操作 */}
        <button
          onClick={() => setShowContinueInput(!showContinueInput)}
          className="btn-primary w-full h-12"
        >
          <MessageCircle className="w-4 h-4 mr-2" />
          继续说
        </button>

        {/* 次要操作 */}
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={handleHumanReply}
            className="btn-secondary h-11 flex flex-col items-center justify-center gap-0.5"
          >
            <User className="w-4 h-4" />
            <span className="text-xs">找真人</span>
          </button>

          <button
            onClick={handleGenerateMemo}
            className="btn-secondary h-11 flex flex-col items-center justify-center gap-0.5"
          >
            <FileText className="w-4 h-4" />
            <span className="text-xs">备忘</span>
          </button>

          <button
            onClick={handleCollect}
            className={`btn-secondary h-11 flex flex-col items-center justify-center gap-0.5 ${
              isFavorite ? "text-primary" : ""
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? "fill-current" : ""}`} />
            <span className="text-xs">{isFavorite ? "已收藏" : "收藏"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}