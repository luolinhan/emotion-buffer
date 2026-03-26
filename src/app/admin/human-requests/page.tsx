"use client";

import { useState } from "react";
import { Check, Clock, DollarSign, User } from "lucide-react";

// 模拟真人请求数据
const mockRequests = [
  {
    id: "req_1",
    nickname: "晚风 2741",
    helpPoint: "想被理解和支持",
    waitTime: "24h",
    preference: "comfort",
    status: "pending_payment",
    price: 9.9,
    createdAt: "2024-01-15 14:30",
  },
  {
    id: "req_2",
    nickname: "星光 8392",
    helpPoint: "希望得到具体建议",
    waitTime: "3d",
    preference: "advice",
    status: "queued",
    price: 9.9,
    createdAt: "2024-01-14 20:15",
  },
  {
    id: "req_3",
    nickname: "微光 1234",
    helpPoint: "需要情感支持",
    waitTime: "1h",
    preference: "balanced",
    status: "in_progress",
    price: 9.9,
    createdAt: "2024-01-13 10:00",
  },
];

export default function AdminHumanRequestsPage() {
  const [requests] = useState(mockRequests);

  const getStatusText = (status: string) => {
    switch (status) {
      case "pending_payment": return "待支付";
      case "pending_review": return "待审核";
      case "queued": return "排队中";
      case "in_progress": return "处理中";
      case "completed": return "已完成";
      case "closed": return "已关闭";
      default: return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending_payment": return "bg-yellow-100 text-yellow-700";
      case "pending_review": return "bg-blue-100 text-blue-700";
      case "queued": return "bg-purple-100 text-purple-700";
      case "in_progress": return "bg-green-100 text-green-700";
      case "completed": return "bg-green-100 text-green-700";
      case "closed": return "bg-gray-100 text-gray-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const handleUpdateStatus = (id: string, status: string) => {
    console.log("更新状态:", id, status);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <h1 className="text-xl font-bold text-foreground">真人请求管理</h1>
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
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">用户</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">需求</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">等待时间</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">价格</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">状态</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">时间</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {requests.map((req) => (
                <tr key={req.id} className="hover:bg-muted/30">
                  <td className="px-4 py-3">
                    <span className="text-sm text-foreground">{req.nickname}</span>
                  </td>
                  <td className="px-4 py-3 max-w-xs">
                    <span className="text-sm text-muted-foreground line-clamp-1">{req.helpPoint}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-foreground">{req.waitTime}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-foreground">¥{req.price}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${getStatusColor(req.status)}`}>
                      {getStatusText(req.status)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs text-muted-foreground">{req.createdAt}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleUpdateStatus(req.id, "in_progress")}
                        className="p-1 hover:bg-muted rounded"
                        title="开始处理"
                      >
                        <User className="w-4 h-4 text-green-500" />
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(req.id, "completed")}
                        className="p-1 hover:bg-muted rounded"
                        title="标记完成"
                      >
                        <Check className="w-4 h-4 text-blue-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {requests.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            暂无请求
          </div>
        )}
      </main>
    </div>
  );
}