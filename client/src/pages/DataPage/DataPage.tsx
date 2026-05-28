import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  PackageCheck,
  TrendingUp,
} from "lucide-react";
import type { ReactNode } from "react";
import { pageCopy } from "../../lib/mvp-data";
import { MvpShell } from "../../components/MvpShell";

export default function DataPage({ pageKey }: { pageKey: keyof typeof pageCopy }) {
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
