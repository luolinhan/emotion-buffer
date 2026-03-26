"use client";

import { useState } from "react";
import { Users, FileText, AlertTriangle, ShoppingCart, TrendingUp, LogOut } from "lucide-react";
import Link from "next/link";

const stats = [
  { label: "今日发声", value: 12, icon: FileText, color: "text-blue-500" },
  { label: "待审核", value: 3, icon: AlertTriangle, color: "text-yellow-500" },
  { label: "高风险", value: 1, icon: AlertTriangle, color: "text-red-500" },
  { label: "真人请求", value: 5, icon: Users, color: "text-green-500" },
  { label: "订单", value: 8, icon: ShoppingCart, color: "text-purple-500" },
];

const menuItems = [
  { label: "内容管理", href: "/admin/posts", icon: FileText },
  { label: "举报管理", href: "/admin/reports", icon: AlertTriangle },
  { label: "真人请求", href: "/admin/human-requests", icon: Users },
  { label: "订单管理", href: "/admin/orders", icon: ShoppingCart },
  { label: "用户管理", href: "/admin/users", icon: Users },
];

export default function AdminDashboard() {
  const [currentTime] = useState(new Date().toLocaleString());

  return (
    <div className="min-h-screen bg-background">
      {/* 顶部导航 */}
      <header className="border-b border-border bg-card px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <h1 className="text-xl font-bold text-foreground">管理后台</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{currentTime}</span>
            <button className="btn-ghost text-sm">
              <LogOut className="w-4 h-4 mr-1" />
              退出
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        {/* 统计卡片 */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="card-base">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">{stat.label}</span>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* 快捷操作 */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-foreground mb-4">快捷操作</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="card-base hover:border-primary transition-colors flex items-center gap-3"
              >
                <item.icon className="w-5 h-5 text-primary" />
                <span className="font-medium text-foreground">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* 最近活动 */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">最近操作</h2>
          <div className="card-base">
            <div className="space-y-4">
              {[
                { action: "用户 138****8000 提交发声", time: "2分钟前" },
                { action: "举报内容已处理", time: "15分钟前" },
                { action: "新订单: 真人回复", time: "30分钟前" },
                { action: "高风险内容标记", time: "1小时前" },
                { action: "新用户注册", time: "2小时前" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-foreground">{item.action}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}