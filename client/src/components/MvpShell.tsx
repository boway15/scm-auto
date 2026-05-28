import { Link, useLocation } from "react-router-dom";
import {
  BrainCircuit,
  Boxes,
  Factory,
  LayoutDashboard,
  PackageSearch,
  Ship,
  ShoppingCart,
  TrendingUp,
  Upload,
  Warehouse,
} from "lucide-react";
import type { ReactNode } from "react";
import { navigationGroups } from "../lib/mvp-data";

const groupIcons = [
  Boxes,
  TrendingUp,
  Warehouse,
  PackageSearch,
  ShoppingCart,
  Factory,
  Ship,
  BrainCircuit,
  LayoutDashboard,
];

export function MvpShell({ children }: { children: ReactNode }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <aside className="fixed inset-y-0 left-0 hidden w-72 flex-col border-r border-border bg-sidebar px-4 py-5 lg:flex">
        <Link to="/" className="flex items-center gap-3 rounded-md px-2 py-2">
          <span className="flex size-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <PackageSearch className="size-5" />
          </span>
          <span>
            <span className="block text-base font-semibold leading-tight">BG大家具</span>
            <span className="block text-xs text-muted-foreground">跨境电商供应链管理系统</span>
          </span>
        </Link>
        <nav className="mt-6 min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain pb-8 pr-1">
          {navigationGroups.map((group, groupIndex) => {
            const Icon = groupIcons[groupIndex] ?? Boxes;
            return (
              <section key={group.title}>
                <div className="mb-2 flex items-center gap-2 px-2 text-xs font-semibold text-muted-foreground">
                  <Icon className="size-3.5" />
                  {group.title}
                </div>
                <div className="space-y-1">
                  {group.links.map(([label, path]) => {
                    const active = location.pathname === path;
                    return (
                      <Link
                        key={path}
                        to={path}
                        className={`block rounded-md px-3 py-2 text-sm transition-colors ${active ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground" : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"}`}
                      >
                        {label}
                      </Link>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </nav>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-10 border-b border-border bg-background/95 backdrop-blur">
          <div className="flex min-h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <div>
              <p className="text-xs font-medium text-muted-foreground">核心业务闭环</p>
              <p className="text-sm font-semibold">库存预警 → 计划 → 采购 → 调拨组柜 → 物流入仓</p>
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                to="/imports/center"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-sm font-medium hover:bg-accent"
              >
                <Upload className="size-4" /> 导入中心
              </Link>
              <Link
                to="/ai/suggestions"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                <BrainCircuit className="size-4" /> AI提示
              </Link>
            </div>
          </div>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
