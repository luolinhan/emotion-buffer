import { ReactNode } from "react";
import { BottomNav } from "@/components/features/BottomNav";

interface AppLayoutProps {
  children: ReactNode;
  showBottomNav?: boolean;
}

/**
 * 全局应用布局
 * - 移动端优先设计
 * - 顶部安全区域
 * - 可选的底部导航
 */
export function AppLayout({ children, showBottomNav = false }: AppLayoutProps) {
  return (
    <div className="mobile-container bg-background safe-top safe-bottom">
      <main className="flex-1 flex flex-col min-h-screen">
        {children}
      </main>
      {showBottomNav && (
        <>
          <div className="bottom-nav-spacer" />
          <BottomNav />
        </>
      )}
    </div>
  );
}