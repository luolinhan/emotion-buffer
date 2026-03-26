"use client";

import { useState } from "react";
import { Heart, Trash2, ChevronRight, MessageCircle, Bookmark, Empty } from "lucide-react";

// 模拟数据
const mockRecords = [
  {
    id: "1",
    content: "今天在公司被领导骂了，明明不是我的问题，却要我背锅。",
    scene: "工作",
    createdAt: "2024-01-15 14:30",
    replyCount: 2,
    hasReply: true,
  },
  {
    id: "2",
    content: "和男朋友吵架了，他总是嫌我烦...",
    scene: "感情",
    createdAt: "2024-01-14 20:15",
    replyCount: 1,
    hasReply: true,
  },
  {
    id: "3",
    content: "最近失眠好严重，压力大得睡不着",
    scene: "生活",
    createdAt: "2024-01-13 23:00",
    replyCount: 0,
    hasReply: false,
  },
];

const mockFavorites = [
  {
    id: "1",
    content: "今天在公司被领导骂了...",
    replyPreview: "听到你今天的经历，我感到很心疼...",
    createdAt: "2024-01-15",
  },
];

type TabType = "records" | "favorites";

export default function RecordsPage() {
  const [activeTab, setActiveTab] = useState<TabType>("records");
  const [records] = useState(mockRecords);
  const [favorites] = useState(mockFavorites);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);

  const handleDelete = (id: string) => {
    // TODO: 实际删除逻辑
    console.log("删除:", id);
    setShowDeleteConfirm(null);
  };

  return (
    <div className="mobile-container">
      {/* 顶部标题 */}
      <div className="px-4 pt-6 pb-4 border-b border-border">
        <h1 className="text-xl font-bold text-foreground">我的记录</h1>
      </div>

      {/* Tab 切换 */}
      <div className="flex border-b border-border">
        <button
          onClick={() => setActiveTab("records")}
          className={`flex-1 py-3 text-sm font-medium transition-colors ${
            activeTab === "records"
              ? "text-primary border-b-2 border-primary"
              : "text-muted-foreground"
          }`}
        >
          全部记录
        </button>
        <button
          onClick={() => setActiveTab("favorites")}
          className={`flex-1 py-3 text-sm font-medium transition-colors ${
            activeTab === "favorites"
              ? "text-primary border-b-2 border-primary"
              : "text-muted-foreground"
          }`}
        >
          收藏
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {activeTab === "records" ? (
          records.length > 0 ? (
            <div className="divide-y divide-border">
              {records.map((record) => (
                <div key={record.id} className="p-4 hover:bg-muted/30 transition-colors">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                          {record.scene}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {record.createdAt}
                        </span>
                      </div>
                      <p className="text-sm text-foreground line-clamp-2">
                        {record.content}
                      </p>
                      <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MessageCircle className="w-3 h-3" />
                          {record.replyCount} 条回复
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  </div>

                  {/* 删除按钮 */}
                  <button
                    onClick={() => setShowDeleteConfirm(record.id)}
                    className="mt-3 flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 className="w-3 h-3" />
                    删除
                  </button>

                  {/* 删除确认 */}
                  {showDeleteConfirm === record.id && (
                    <div className="mt-3 p-3 bg-muted rounded-lg">
                      <p className="text-sm text-foreground mb-2">确定删除这条记录吗？</p>
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setShowDeleteConfirm(null)}
                          className="btn-secondary px-3 py-1.5 text-xs"
                        >
                          取消
                        </button>
                        <button
                          onClick={() => handleDelete(record.id)}
                          className="btn-destructive px-3 py-1.5 text-xs"
                        >
                          删除
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <EmptyState type="records" />
          )
        ) : favorites.length > 0 ? (
          <div className="divide-y divide-border">
            {favorites.map((fav) => (
              <div key={fav.id} className="p-4 hover:bg-muted/30 transition-colors">
                <div className="flex items-start gap-2">
                  <Heart className="w-4 h-4 text-primary fill-current flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground line-clamp-2 mb-2">
                      {fav.content}
                    </p>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      💬 {fav.replyPreview}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState type="favorites" />
        )}
      </div>

      {/* 底部操作 */}
      {activeTab === "records" && records.length > 0 && (
        <div className="px-4 py-4 border-t border-border">
          <button
            onClick={() => {
              if (confirm("确定清空所有记录吗？此操作不可恢复。")) {
                console.log("清空全部");
              }
            }}
            className="btn-secondary w-full text-destructive"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            清空全部记录
          </button>
        </div>
      )}
    </div>
  );
}

function EmptyState({ type }: { type: "records" | "favorites" }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6">
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
        {type === "records" ? (
          <MessageCircle className="w-8 h-8 text-muted-foreground" />
        ) : (
          <Bookmark className="w-8 h-8 text-muted-foreground" />
        )}
      </div>
      <h3 className="font-medium text-foreground mb-1">
        {type === "records" ? "还没有记录" : "还没有收藏"}
      </h3>
      <p className="text-sm text-muted-foreground text-center">
        {type === "records"
          ? "去发声页说说你的心事吧"
          : "收藏有价值的 AI 回复方便回顾"}
      </p>
    </div>
  );
}