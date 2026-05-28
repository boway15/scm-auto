import { Link, Navigate, useParams } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { MvpShell } from "@/components/MvpShell";
import {
  getRolePendingCounts,
  getSuggestionActionRecords,
  getSuggestionMetrics,
  importErrors,
  roleWorkbench,
  subscribeSuggestionState,
  type RoleKey,
} from "@/lib/scm-ops-data";

const roleOrder: RoleKey[] = ["management", "data-ops", "pmc", "purchase", "logistics"];

export default function RoleWorkbench() {
  const { roleKey } = useParams<{ roleKey: RoleKey }>();
  if (!roleKey || !(roleKey in roleWorkbench)) {
    return <Navigate to="/" replace />;
  }

  const typedRoleKey = roleKey as RoleKey;
  const role = roleWorkbench[typedRoleKey];
  const [version, setVersion] = useState(0);

  useEffect(() => {
    return subscribeSuggestionState(() => setVersion((value) => value + 1));
  }, []);

  const metrics = useMemo(() => getSuggestionMetrics(), [version]);
  const pendingCounts = useMemo(() => getRolePendingCounts(), [version]);
  const recentActions = useMemo(() => getSuggestionActionRecords(6), [version]);
  const highlights = buildRoleHighlights(typedRoleKey, metrics, pendingCounts);

  return (
    <MvpShell>
      <div className="px-4 py-6 sm:px-6 lg:px-8">
        <header className="rounded-md border border-border bg-card p-6">
          <p className="text-sm font-semibold text-primary">角色工作台</p>
          <h1 className="mt-2 text-3xl font-bold">{role.name}</h1>
          <p className="mt-2 text-sm text-muted-foreground">关注重点：{role.focus}</p>
        </header>

        <section className="mt-6 grid gap-4 md:grid-cols-3">
          {highlights.map((metric) => (
            <div key={metric.title} className="rounded-md border border-border bg-card p-5">
              <p className="text-sm text-muted-foreground">{metric.title}</p>
              <p className="mt-2 text-2xl font-bold">{metric.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{metric.detail}</p>
            </div>
          ))}
        </section>

        <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_300px]">
          <article className="rounded-md border border-border bg-card p-5">
            <h2 className="text-lg font-semibold">本角色待办</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {role.tasks.map((task, idx) => (
                <li key={task} className="rounded-md bg-secondary px-3 py-2">
                  {idx + 1}. {task}
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-md border border-border bg-card p-5">
            <h2 className="text-lg font-semibold">最近处理记录</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {recentActions.length === 0 ? (
                <li className="rounded-md bg-secondary px-3 py-2">暂无处理记录</li>
              ) : (
                recentActions.map((record) => (
                  <li key={`${record.suggestionId}-${record.actedAt}`} className="rounded-md bg-secondary px-3 py-2">
                    [{record.module}] {translateAction(record.action)} · {record.actor}
                    <div className="text-xs">{record.note}</div>
                  </li>
                ))
              )}
            </ul>
          </article>

          <aside className="rounded-md border border-border bg-card p-5">
            <h2 className="text-lg font-semibold">角色切换</h2>
            <div className="mt-3 space-y-2">
              {roleOrder.map((candidate) => (
                <Link
                  key={candidate}
                  to={`/workbench/${candidate}`}
                  className={`block rounded-md px-3 py-2 text-sm ${candidate === typedRoleKey ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}
                >
                  {roleWorkbench[candidate].name}
                </Link>
              ))}
            </div>
          </aside>
        </section>
      </div>
    </MvpShell>
  );
}

function buildRoleHighlights(
  roleKey: RoleKey,
  metrics: ReturnType<typeof getSuggestionMetrics>,
  pendingCounts: ReturnType<typeof getRolePendingCounts>,
) {
  if (roleKey === "data-ops") {
    return [
      { title: "待修复错误", value: String(importErrors.length), detail: "导入错误行" },
      { title: "映射待补齐", value: "7", detail: "平台SKU未匹配" },
      { title: "数据质量评分", value: "91", detail: "低于95需处理" },
    ];
  }
  if (roleKey === "pmc") {
    return [
      { title: "红灯SKU", value: "18", detail: "优先处理补货建议" },
      { title: "待确认建议", value: String(pendingCounts.pmc), detail: "含 MOQ 与建议解释" },
      { title: "最晚下单临近", value: "4", detail: "48h 内需确认" },
    ];
  }
  if (roleKey === "purchase") {
    return [
      { title: "待处理建议", value: String(pendingCounts.purchase), detail: "影响排产进度" },
      { title: "建议采纳率", value: `${(metrics.acceptanceRate * 100).toFixed(0)}%`, detail: "跨模块统计" },
      { title: "处理中建议", value: String(metrics.adjusted), detail: "需持续跟进闭环" },
    ];
  }
  if (roleKey === "logistics") {
    return [
      { title: "待处理物流提示", value: String(pendingCounts.logistics), detail: "仅提示，不自动执行" },
      { title: "异常关闭率", value: `${(metrics.logisticsClosureRate * 100).toFixed(0)}%`, detail: "物流模块处理进度" },
      { title: "物流已确认", value: String(metrics.byModule.logistics.accepted), detail: "已人工确认建议" },
    ];
  }
  return [
    { title: "跨模块待处理", value: String(pendingCounts.management), detail: "待决策事项" },
    { title: "建议采纳率", value: `${(metrics.acceptanceRate * 100).toFixed(0)}%`, detail: "动态联动计算" },
    { title: "高风险未关闭", value: String(metrics.logisticsOpen), detail: "物流提示待处理" },
  ];
}

function translateAction(action: string) {
  if (action === "accepted") return "确认";
  if (action === "adjusted") return "调整";
  if (action === "ignored") return "忽略";
  return "待处理";
}
