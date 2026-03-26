import Link from "next/link";
import { Home, Heart, User } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/post", label: "发声", icon: Home },
  { href: "/records", label: "记录", icon: Heart },
  { href: "/profile", label: "我的", icon: User },
];

interface BottomNavProps {
  className?: string;
}

/**
 * 底部导航组件
 * 固定在底部，提供主要功能入口
 */
export function BottomNav({ className }: BottomNavProps) {
  return (
    <nav
      className={cn(
        "fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
        className
      )}
    >
      <div className="mx-auto max-w-md flex items-center justify-around h-16 safe-bottom">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex flex-col items-center justify-center gap-1 flex-1 h-full py-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <item.icon className="h-5 w-5" />
            <span className="text-xs">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}