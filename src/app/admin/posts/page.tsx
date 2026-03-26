"use client";

import { useState } from "react";
import { Eye, EyeOff, Trash2, AlertTriangle, Search, Filter } from "lucide-react";

// 模拟内容数据
const mockPosts = [
  {
    id: "post_1",
    nickname: "晚风 2741",
    content: "今天在公司被领导骂了，明明不是我的问题，却要我背锅。",
    scene: "工作",
    riskLevel: "low",
    status: "replied",
    createdAt: "2024-01-15 14:30",
  },
  {
    id: "post_2",
    nickname: "星光 8392",
    content: "和男朋友吵架了，他总是嫌我烦...",
    scene: "感情",
    riskLevel: "low",
    status: "replied",
    createdAt: "2024-01-14 20:15",
  },
  {
    id: "post_3",
    nickname: "微光 1234",
    content: "最近失眠好严重，压力大得睡不着",
    scene: "生活",
    riskLevel: "medium",
    status: "pending_review",
    createdAt: "2024-01-13 23:00",
  },
  {
    id: "post_4",
    nickname: "测试用户",
    content: "[敏感内容测试]",
    scene: "其他",
    riskLevel: "high",
    status: "hidden",
    createdAt: "2024-01-12 10:00",
  },
];

export default function AdminPostsPage() {
  const [posts] = useState(mockPosts);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredPosts = posts.filter((post) => {
    const matchesSearch = post.content.includes(searchTerm) || post.nickname.includes(searchTerm);
    const matchesFilter = filterStatus === "all" || post.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const handleToggleVisible = (id: string) => {
    console.log("切换显示:", id);
  };

  const handleDelete = (id: string) => {
    if (confirm("确定删除这条内容吗？")) {
      console.log("删除:", id);
    }
  };

  const handleMarkHighRisk = (id: string) => {
    console.log("标记高风险:", id);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* 顶部导航 */}
      <header className="border-b border-border bg-card px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <h1 className="text-xl font-bold text-foreground">内容管理</h1>
          <a href="/admin/dashboard" className="text-sm text-primary hover:underline">
            返回后台
          </a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        {/* 筛选栏 */}
        <div className="flex gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="搜索内容或用户..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-base pl-10"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="input-base w-40"
          >
            <option value="all">全部状态</option>
            <option value="submitted">待审核</option>
            <option value="replied">已回复</option>
            <option value="hidden">已隐藏</option>
          </select>
        </div>

        {/* 内容列表 */}
        <div className="card-base overflow-hidden">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">用户</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">内容</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">标签</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">风险</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">状态</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">时间</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredPosts.map((post) => (
                <tr key={post.id} className="hover:bg-muted/30">
                  <td className="px-4 py-3">
                    <span className="text-sm text-foreground">{post.nickname}</span>
                  </td>
                  <td className="px-4 py-3 max-w-xs">
                    <span className="text-sm text-foreground line-clamp-2">{post.content}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                      {post.scene}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        post.riskLevel === "high"
                          ? "bg-red-100 text-red-700"
                          : post.riskLevel === "medium"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {post.riskLevel}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                      {post.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs text-muted-foreground">{post.createdAt}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleToggleVisible(post.id)}
                        className="p-1 hover:bg-muted rounded"
                        title={post.status === "hidden" ? "显示" : "隐藏"}
                      >
                        {post.status === "hidden" ? (
                          <Eye className="w-4 h-4 text-muted-foreground" />
                        ) : (
                          <EyeOff className="w-4 h-4 text-muted-foreground" />
                        )}
                      </button>
                      <button
                        onClick={() => handleMarkHighRisk(post.id)}
                        className="p-1 hover:bg-muted rounded"
                        title="标记高风险"
                      >
                        <AlertTriangle className="w-4 h-4 text-yellow-500" />
                      </button>
                      <button
                        onClick={() => handleDelete(post.id)}
                        className="p-1 hover:bg-muted rounded"
                        title="删除"
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            暂无内容
          </div>
        )}
      </main>
    </div>
  );
}