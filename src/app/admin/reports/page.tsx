"use client";

import { useState } from "react";
import { Check, X, AlertTriangle } from "lucide-react";

// 模拟举报数据
const mockReports = [
  {
    id: "report_1",
    targetType: "ai_reply",
    targetId: "reply_1",
    reason: "不适内容",
    status: "open",
    description: "AI 回复让我感到不舒服",
    createdAt: "2024-01-15 14:30",
  },
  {
    id: "report_2",
    targetType: "post",
    targetId: "post_2",
    reason: "风险内容",
    status: "reviewing",
    description: "担心用户有自杀倾向",
    createdAt: "2024-01-14 20:15",
  },
];

export default function AdminReportsPage() {
  const [reports] = useState(mockReports);
  const [selectedReport, setSelectedReport] = useState<string | null>(null);

  const handleResolve = (id: string) => {
    console.log("处理举报:", id);
    setSelectedReport(null);
  };

  const handleReject = (id: string) => {
    console.log("驳回举报:", id);
    setSelectedReport(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <h1 className="text-xl font-bold text-foreground">举报管理</h1>
          <a href="/admin/dashboard" className="text-sm text-primary hover:underline">
            返回后台
          </a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <div className="card-base overflow-hidden">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">类型</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">原因</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">描述</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">状态</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">时间</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {reports.map((report) => (
                <tr key={report.id} className="hover:bg-muted/30">
                  <td className="px-4 py-3">
                    <span className="text-sm text-foreground">{report.targetType}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-foreground">{report.reason}</span>
                  </td>
                  <td className="px-4 py-3 max-w-xs">
                    <span className="text-sm text-muted-foreground line-clamp-1">{report.description}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      report.status === "open" ? "bg-yellow-100 text-yellow-700" :
                      report.status === "reviewing" ? "bg-blue-100 text-blue-700" :
                      report.status === "resolved" ? "bg-green-100 text-green-700" :
                      "bg-gray-100 text-gray-700"
                    }`}>
                      {report.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs text-muted-foreground">{report.createdAt}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleResolve(report.id)}
                        className="p-1 hover:bg-muted rounded"
                        title="标记已处理"
                      >
                        <Check className="w-4 h-4 text-green-500" />
                      </button>
                      <button
                        onClick={() => handleReject(report.id)}
                        className="p-1 hover:bg-muted rounded"
                        title="驳回"
                      >
                        <X className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {reports.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            暂无举报
          </div>
        )}
      </main>
    </div>
  );
}