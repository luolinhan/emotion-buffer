"use client";

import { useState } from "react";
import { User, Settings, Shield, HelpCircle, LogOut, ChevronRight, Heart, FileText } from "lucide-react";

const menuItems = [
  { icon: User, label: "个人资料", href: "/profile/edit", description: "修改昵称、头像" },
  { icon: Heart, label: "我的收藏", href: "/records?tab=favorites" },
  { icon: FileText, label: "情绪备忘", href: "/memos" },
  { icon: Shield, label: "隐私与安全", href: "/privacy" },
  { icon: Settings, label: "设置", href: "/settings" },
  { icon: HelpCircle, label: "帮助与反馈", href: "/help" },
];

export default function ProfilePage() {
  const [nickname] = useState("晚风 2741");
  const [joinedDays] = useState(15);

  return (
    <div className="mobile-container">
      {/* 顶部标题 */}
      <div className="px-4 pt-6 pb-4 border-b border-border">
        <h1 className="text-xl font-bold text-foreground">我的</h1>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* 用户信息卡片 */}
        <div className="p-4">
          <div className="card-base flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-8 h-8 text-primary" />
            </div>
            <div className="flex-1">
              <h2 className="font-semibold text-foreground">{nickname}</h2>
              <p className="text-sm text-muted-foreground">已加入 {joinedDays} 天</p>
            </div>
          </div>
        </div>

        {/* 统计数据 */}
        <div className="px-4 py-2">
          <div className="grid grid-cols-3 gap-2">
            <div className="card-base text-center py-3">
              <div className="text-lg font-semibold text-foreground">12</div>
              <div className="text-xs text-muted-foreground">发声次数</div>
            </div>
            <div className="card-base text-center py-3">
              <div className="text-lg font-semibold text-foreground">5</div>
              <div className="text-xs text-muted-foreground">收藏</div>
            </div>
            <div className="card-base text-center py-3">
              <div className="text-lg font-semibold text-foreground">0</div>
              <div className="text-xs text-muted-foreground">真人回复</div>
            </div>
          </div>
        </div>

        {/* 菜单列表 */}
        <div className="px-4 py-4">
          <div className="card-base divide-y divide-border">
            {menuItems.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 py-3 ${
                  index === 0 ? "pt-0" : ""
                } ${index === menuItems.length - 1 ? "pb-0" : ""}`}
              >
                <item.icon className="w-5 h-5 text-muted-foreground" />
                <div className="flex-1">
                  <span className="text-foreground">{item.label}</span>
                  {item.description && (
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  )}
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </a>
            ))}
          </div>
        </div>

        {/* 退出登录 */}
        <div className="px-4 py-4">
          <button className="btn-secondary w-full text-destructive">
            <LogOut className="w-4 h-4 mr-2" />
            退出登录
          </button>
        </div>

        {/* 版本信息 */}
        <div className="px-4 py-6 text-center text-xs text-muted-foreground">
          匿名情绪缓冲带 v0.1.0
        </div>
      </div>
    </div>
  );
}