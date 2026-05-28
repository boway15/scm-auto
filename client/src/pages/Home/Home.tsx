import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  Boxes,
  PackageSearch,
  Ship,
  TrendingUp,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  alerts,
  containers,
  kpis,
  purchaseOrders,
  workflowSteps,
  type StatusTone,
} from "../../lib/mvp-data";
import { MvpShell } from "../../components/MvpShell";
import { getRolePendingCounts, getSuggestionMetrics, subscribeSuggestionState } from "@/lib/scm-ops-data";

function toneClass(tone: StatusTone) {
  return {
    risk: "border-destructive/35 bg-destructive/10 text-destructive",
    warning: "border-chart-4/35 bg-chart-4/10 text-foreground",
    healthy: "border-chart-2/35 bg-chart-2/10 text-foreground",
    info: "border-chart-3/35 bg-chart-3/10 text-foreground",
  }[tone];
}

export default function Home() {
  const [version, setVersion] = useState(0);
  useEffect(() => subscribeSuggestionState(() => setVersion((value) => value + 1)), []);
  const metrics = useMemo(() => getSuggestionMetrics(), [version]);
  const rolePending = useMemo(() => getRolePendingCounts(), [version]);

  return (
    <MvpShell>
      <div className="px-4 py-6 sm:px-6 lg:px-8">
        <section className="rounded-md border border-border bg-card p-6 shadow-sm">
          <div className="grid gap-6 lg:grid-cols-[1.3fr_.7fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold text-primary">BG大家具跨境电商系统</p>
              <h1 className="mt-3 max-w-4xl text-3xl font-bold tracking-normal text-foreground sm:text-4xl">
                业务管理工作台
              </h1>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">
                围绕库存预警、PMC计划、采购跟进、调拨组柜和物流入仓建立端到端业务闭环。
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <Link
                to="/imports/center"
                className="rounded-md bg-primary px-4 py-3 font-medium text-primary-foreground text-center"
              >
                导入中心
              </Link>
              <Link
                to="/ai/suggestions"
                className="rounded-md border border-border bg-background px-4 py-3 font-medium hover:bg-accent text-center"
              >
                AI提示
              </Link>
              <Link
                to="/workbench/pmc"
                className="rounded-md border border-border bg-background px-4 py-3 font-medium hover:bg-accent text-center"
              >
                PMC工作台
              </Link>
              <Link
                to="/logistics/overview"
                className="rounded-md border border-border bg-background px-4 py-3 font-medium hover:bg-accent text-center"
              >
                物流总览
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-md border border-border bg-card p-5">
            <p className="text-sm text-muted-foreground">全局待处理建议</p>
            <p className="mt-2 text-2xl font-bold">{metrics.pending}</p>
          </div>
          <div className="rounded-md border border-border bg-card p-5">
            <p className="text-sm text-muted-foreground">建议采纳率</p>
            <p className="mt-2 text-2xl font-bold">{(metrics.acceptanceRate * 100).toFixed(0)}%</p>
          </div>
          <div className="rounded-md border border-border bg-card p-5">
            <p className="text-sm text-muted-foreground">物流待处理提示</p>
            <p className="mt-2 text-2xl font-bold">{metrics.logisticsOpen}</p>
          </div>
        </section>

        <section className="mt-6 rounded-md border border-border bg-card p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold">角色工作台入口</h2>
            <span className="text-xs text-muted-foreground">按角色分工处理建议</span>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-5">
            {[
              ["管理层", "/workbench/management", rolePending.management],
              ["数据运营", "/workbench/data-ops", rolePending["data-ops"]],
              ["PMC", "/workbench/pmc", rolePending.pmc],
              ["采购", "/workbench/purchase", rolePending.purchase],
              ["物流", "/workbench/logistics", rolePending.logistics],
            ].map(([label, path, pending]) => (
              <Link
                key={path}
                to={path}
                className="rounded-md border border-border bg-background px-3 py-2 text-sm font-medium hover:bg-accent"
              >
                <div className="flex items-center justify-between gap-2">
                  <span>{label}</span>
                  <span className="rounded-md bg-secondary px-2 py-0.5 text-xs text-muted-foreground">待处理 {pending}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {kpis.map((kpi) => (
            <div key={kpi.label} className={`rounded-md border p-5 ${toneClass(kpi.tone)}`}>
              <p className="text-sm font-medium">{kpi.label}</p>
              <p className="mt-3 text-3xl font-bold">{kpi.value}</p>
              <p className="mt-2 text-xs opacity-80">{kpi.detail}</p>
            </div>
          ))}
        </section>

        <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_420px]">
          <div className="rounded-md border border-border bg-card p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">核心流程闭环</h2>
                <p className="text-sm text-muted-foreground">从预警到入仓的主路径</p>
              </div>
              <TrendingUp className="size-5 text-primary" />
            </div>
            <div className="grid gap-3">
              {workflowSteps.map((step, index) => (
                <Link
                  key={step.title}
                  to={step.path}
                  className="group grid gap-3 rounded-md border border-border bg-background p-4 hover:bg-accent md:grid-cols-[44px_1fr_24px] md:items-center"
                >
                  <span className="flex size-10 items-center justify-center rounded-md bg-secondary text-sm font-bold text-secondary-foreground">
                    {index + 1}
                  </span>
                  <span>
                    <span className="block font-semibold">{step.title}</span>
                    <span className="block text-sm text-muted-foreground">{step.desc}</span>
                  </span>
                  <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <MiniPanel
              title="最高风险预警"
              icon={<AlertTriangle className="size-5 text-destructive" />}
              rows={alerts.slice(0, 3).map((a) => [a.sku, `${a.warehouse} · ${a.days}天`, a.level])}
            />
            <MiniPanel
              title="待推进采购"
              icon={<Boxes className="size-5 text-primary" />}
              rows={purchaseOrders.map((p) => [p.id, p.factory, p.production])}
            />
            <MiniPanel
              title="在途柜次"
              icon={<Ship className="size-5 text-primary" />}
              rows={containers.map((c) => [c.id, `${c.destination} · ${c.cbm}CBM`, c.node])}
            />
          </div>
        </section>
      </div>
    </MvpShell>
  );
}

function MiniPanel({ title, icon, rows }: { title: string; icon: ReactNode; rows: string[][] }) {
  return (
    <div className="rounded-md border border-border bg-card p-5">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-semibold">{title}</h2>
        {icon}
      </div>
      <div className="space-y-2">
        {rows.map((row) => (
          <div
            key={row.join("-")}
            className="grid grid-cols-[1fr_auto] gap-3 rounded-md bg-secondary px-3 py-2 text-sm"
          >
            <span className="font-medium">{row[0]}</span>
            <span className="text-muted-foreground">{row[2]}</span>
            <span className="col-span-2 text-xs text-muted-foreground">{row[1]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
