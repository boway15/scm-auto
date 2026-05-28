import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  CircleDollarSign,
  Clock,
  PackageCheck,
  Ship,
  TrendingUp,
} from "lucide-react";
import type { ReactNode } from "react";
import {
  alerts,
  containers,
  kpis,
  pageCopy,
  purchaseOrders,
  workflowSteps,
  type StatusTone,
} from "../lib/mvp-data";
import { MvpShell } from "./MvpShell";

function toneClass(tone: StatusTone) {
  return {
    risk: "border-destructive/35 bg-destructive/10 text-destructive",
    warning: "border-chart-4/35 bg-chart-4/10 text-foreground",
    healthy: "border-chart-2/35 bg-chart-2/10 text-foreground",
    info: "border-chart-3/35 bg-chart-3/10 text-foreground",
  }[tone];
}

export function HomeDashboard() {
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
                to="/inventory/alerts"
                className="rounded-md bg-primary px-4 py-3 font-medium text-primary-foreground"
              >
                库存预警
              </Link>
              <Link
                to="/planning/recommendations"
                className="rounded-md border border-border bg-background px-4 py-3 font-medium hover:bg-accent"
              >
                计划建议
              </Link>
              <Link
                to="/purchase/orders"
                className="rounded-md border border-border bg-background px-4 py-3 font-medium hover:bg-accent"
              >
                采购跟进
              </Link>
              <Link
                to="/logistics/tracking"
                className="rounded-md border border-border bg-background px-4 py-3 font-medium hover:bg-accent"
              >
                物流追踪
              </Link>
            </div>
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
              icon={<CircleDollarSign className="size-5 text-primary" />}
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

export function MvpDataPage({ pageKey }: { pageKey: keyof typeof pageCopy }) {
  const page = pageCopy[pageKey];

  return (
    <MvpShell>
      <div className="px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 xl:flex-row xl:items-end">
          <div>
            <p className="text-sm font-semibold text-primary">{page.eyebrow}</p>
            <h1 className="mt-2 text-3xl font-bold tracking-normal">{page.title}</h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
              {page.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {page.actions.map((action, index) => (
              <button
                key={action}
                className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium ${index === 0 ? "bg-primary text-primary-foreground" : "border border-border bg-card hover:bg-accent"}`}
              >
                {index === 0 ? <CheckCircle2 className="size-4" /> : <Clock className="size-4" />}{" "}
                {action}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <SummaryCard
            icon={<AlertTriangle className="size-5" />}
            label="风险项"
            value={page.rows.length > 2 ? "3" : "1"}
          />
          <SummaryCard
            icon={<PackageCheck className="size-5" />}
            label="本页记录"
            value={String(page.rows.length)}
          />
          <SummaryCard icon={<TrendingUp className="size-5" />} label="闭环状态" value="运行中" />
        </div>

        <div className="mt-6 overflow-hidden rounded-md border border-border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-secondary text-secondary-foreground">
                <tr>
                  {page.columns.map((column) => (
                    <th key={column} className="px-4 py-3 font-semibold">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {page.rows.map((row) => (
                  <tr key={row.join("-")} className="hover:bg-accent/60">
                    {row.map((cell, index) => (
                      <td
                        key={`${cell}-${index}`}
                        className="px-4 py-3 text-muted-foreground first:font-medium first:text-foreground"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </MvpShell>
  );
}

function SummaryCard({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-md border border-border bg-card p-5">
      <div className="mb-3 flex items-center justify-between text-primary">
        {icon}
        <span className="text-xs text-muted-foreground">系统</span>
      </div>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-bold">{value}</p>
    </div>
  );
}
