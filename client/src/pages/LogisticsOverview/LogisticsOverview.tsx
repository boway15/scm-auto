import { AlertTriangle, Clock3, Ship } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { MvpShell } from "@/components/MvpShell";
import {
  containerNodeEvents,
  containerSkuDetails,
  etaSnapshots,
  getSuggestionMetrics,
  getSuggestionState,
  logisticsKpis,
  receivingConfirmations,
  subscribeSuggestionState,
  updateSuggestionStatus,
} from "@/lib/scm-ops-data";

export default function LogisticsOverview() {
  const [version, setVersion] = useState(0);
  const [noteById, setNoteById] = useState<Record<string, string>>({});

  useEffect(() => {
    return subscribeSuggestionState(() => setVersion((prev) => prev + 1));
  }, []);

  const logisticsSuggestions = useMemo(
    () => getSuggestionState().filter((item) => item.module === "logistics"),
    [version],
  );
  const metrics = useMemo(() => getSuggestionMetrics(), [version]);

  return (
    <MvpShell>
      <div className="px-4 py-6 sm:px-6 lg:px-8">
        <header className="rounded-md border border-border bg-card p-6">
          <p className="text-sm font-semibold text-primary">物流模块 P0</p>
          <h1 className="mt-2 text-3xl font-bold">物流总览</h1>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
            模块范围仅覆盖订舱、节点、ETA 与入仓确认，数据粒度统一到 SKU x 柜次 x 仓库。智能能力当前仅做提示，不自动执行业务动作。
          </p>
        </header>

        <section className="mt-6 grid gap-4 md:grid-cols-3">
          {logisticsKpis.map((kpi) => (
            <div key={kpi.label} className="rounded-md border border-border bg-card p-5">
              <p className="text-sm text-muted-foreground">{kpi.label}</p>
              <p className="mt-2 text-2xl font-bold">{kpi.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{kpi.detail}</p>
            </div>
          ))}
          <div className="rounded-md border border-border bg-card p-5">
            <p className="text-sm text-muted-foreground">异常关闭率</p>
            <p className="mt-2 text-2xl font-bold">{(metrics.logisticsClosureRate * 100).toFixed(0)}%</p>
            <p className="mt-1 text-xs text-muted-foreground">已处理 {metrics.byModule.logistics.resolved} / {metrics.byModule.logistics.total}</p>
          </div>
          <div className="rounded-md border border-border bg-card p-5">
            <p className="text-sm text-muted-foreground">待处理物流提示</p>
            <p className="mt-2 text-2xl font-bold">{metrics.logisticsOpen}</p>
            <p className="mt-1 text-xs text-muted-foreground">仅提示，不自动执行</p>
          </div>
        </section>

        <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_380px]">
          <article className="rounded-md border border-border bg-card p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">节点与ETA异常提示</h2>
              <Ship className="size-5 text-primary" />
            </div>
            <div className="space-y-3">
              {etaSnapshots.map((snapshot) => (
                <div key={snapshot.containerNo} className="rounded-md bg-secondary px-4 py-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-medium">{snapshot.containerNo}</p>
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock3 className="size-3.5" />
                      置信度 {(snapshot.confidence * 100).toFixed(0)}%
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">预测 ETA: {snapshot.predictedEta}</p>
                  <p className="mt-1 text-xs text-muted-foreground">触发原因: {snapshot.reason}</p>
                </div>
              ))}
            </div>
          </article>

          <aside className="rounded-md border border-border bg-card p-5">
            <h2 className="text-lg font-semibold">重点提示（仅提示）</h2>
            <div className="mt-3 space-y-3 text-sm text-muted-foreground">
              {logisticsSuggestions.map((suggestion) => (
                <div key={suggestion.id} className="rounded-md bg-secondary px-3 py-2">
                  <p className="font-medium text-foreground">{suggestion.title}</p>
                  <p className="mt-1 text-xs">{suggestion.impact}</p>
                  <p className="mt-1 text-xs">状态：{formatStatus(suggestion.status)}</p>
                  <textarea
                    value={noteById[suggestion.id] ?? ""}
                    onChange={(event) =>
                      setNoteById((prev) => ({
                        ...prev,
                        [suggestion.id]: event.target.value,
                      }))
                    }
                    className="mt-2 min-h-16 w-full rounded-md border border-border bg-background px-2 py-1 text-xs"
                    placeholder="物流处理备注"
                  />
                  <div className="mt-2 flex gap-2">
                    <button
                      onClick={() =>
                        updateSuggestionStatus({
                          suggestionId: suggestion.id,
                          status: "accepted",
                          note: noteById[suggestion.id],
                          actor: "logistics.owner",
                        })
                      }
                      className="rounded-md border border-border bg-background px-2 py-1 text-xs hover:bg-accent"
                    >
                      标记已处理
                    </button>
                    <button
                      onClick={() =>
                        updateSuggestionStatus({
                          suggestionId: suggestion.id,
                          status: "ignored",
                          note: noteById[suggestion.id],
                          actor: "logistics.owner",
                        })
                      }
                      className="rounded-md border border-border bg-background px-2 py-1 text-xs hover:bg-accent"
                    >
                      忽略
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </section>

        <section className="mt-6 overflow-hidden rounded-md border border-border bg-card">
          <div className="border-b border-border px-4 py-3">
            <h2 className="font-semibold">SKU x 柜次 x 仓库明细</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-secondary text-secondary-foreground">
                <tr>
                  {["柜号", "SKU", "仓库", "应到数量", "应到CBM", "最近节点", "节点异常", "实收/应收"].map((head) => (
                    <th key={head} className="px-4 py-3 font-semibold">
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {containerSkuDetails.map((detail) => {
                  const node = containerNodeEvents.find((event) => event.containerNo === detail.containerNo);
                  const receiving = receivingConfirmations.find(
                    (item) =>
                      item.containerNo === detail.containerNo &&
                      item.sku === detail.sku &&
                      item.warehouse === detail.warehouse,
                  );
                  return (
                    <tr key={`${detail.containerNo}-${detail.sku}-${detail.warehouse}`} className="hover:bg-accent/50">
                      <td className="px-4 py-3 font-medium">{detail.containerNo}</td>
                      <td className="px-4 py-3 text-muted-foreground">{detail.sku}</td>
                      <td className="px-4 py-3 text-muted-foreground">{detail.warehouse}</td>
                      <td className="px-4 py-3 text-muted-foreground">{detail.expectedQty}</td>
                      <td className="px-4 py-3 text-muted-foreground">{detail.expectedCbm}</td>
                      <td className="px-4 py-3 text-muted-foreground">{node?.node ?? "-"}</td>
                      <td className="px-4 py-3">
                        {node?.abnormal ? (
                          <span className="inline-flex items-center gap-1 rounded-md bg-destructive/10 px-2 py-1 text-xs text-destructive">
                            <AlertTriangle className="size-3.5" />
                            异常
                          </span>
                        ) : (
                          <span className="rounded-md bg-secondary px-2 py-1 text-xs">正常</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {receiving ? `${receiving.receivedQty}/${receiving.expectedQty}` : `-/${detail.expectedQty}`}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </MvpShell>
  );
}

function formatStatus(status: string) {
  if (status === "accepted") return "已确认";
  if (status === "adjusted") return "已调整";
  if (status === "ignored") return "已忽略";
  return "待处理";
}
