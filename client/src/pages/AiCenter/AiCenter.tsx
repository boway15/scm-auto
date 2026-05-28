import { Brain, CircleCheck, CircleDashed, CircleOff, Filter, RotateCcw } from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import { MvpShell } from "@/components/MvpShell";
import {
  getSuggestionMetrics,
  getSuggestionState,
  resetSuggestionState,
  subscribeSuggestionState,
  updateSuggestionStatus,
  type SuggestionStatus,
} from "@/lib/scm-ops-data";

export default function AiCenter() {
  const [filter, setFilter] = useState<"all" | "pending" | "processed">("pending");
  const [noteById, setNoteById] = useState<Record<string, string>>({});
  const [suggestions, setSuggestions] = useState(getSuggestionState());

  useEffect(() => {
    return subscribeSuggestionState(() => {
      setSuggestions(getSuggestionState());
    });
  }, []);

  const metrics = useMemo(() => getSuggestionMetrics(), [suggestions]);
  const filteredSuggestions = useMemo(() => {
    if (filter === "all") return suggestions;
    if (filter === "pending") return suggestions.filter((item) => item.status === "pending");
    return suggestions.filter((item) => item.status !== "pending");
  }, [filter, suggestions]);

  const handleAction = (suggestionId: string, status: Exclude<SuggestionStatus, "pending">) => {
    updateSuggestionStatus({
      suggestionId,
      status,
      note: noteById[suggestionId],
      actor: "planner.demo",
    });
  };

  return (
    <MvpShell>
      <div className="px-4 py-6 sm:px-6 lg:px-8">
        <header className="rounded-md border border-border bg-card p-6">
          <p className="text-sm font-semibold text-primary">智能中心</p>
          <h1 className="mt-2 text-3xl font-bold">AI 提示与解释</h1>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
            AI 在当前阶段仅提供提示、解释与排序，不会自动执行任何业务动作。所有建议都需要业务角色手动确认或忽略，并保留处理痕迹。
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              onClick={() => setFilter("all")}
              className={`inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm ${filter === "all" ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"}`}
            >
              <Filter className="size-4" />
              全部
            </button>
            <button
              onClick={() => setFilter("pending")}
              className={`inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm ${filter === "pending" ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"}`}
            >
              待处理
            </button>
            <button
              onClick={() => setFilter("processed")}
              className={`inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm ${filter === "processed" ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"}`}
            >
              已处理
            </button>
            <button
              onClick={() => resetSuggestionState()}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-3 py-2 text-sm"
            >
              <RotateCcw className="size-4" />
              重置演示状态
            </button>
          </div>
        </header>

        <section className="mt-6 grid gap-4 md:grid-cols-3">
          <Metric title="待处理建议" value={String(metrics.pending)} />
          <Metric title="建议采纳率" value={`${(metrics.acceptanceRate * 100).toFixed(0)}%`} />
          <Metric title="平均置信度" value={`${(metrics.avgConfidence * 100).toFixed(0)}%`} />
        </section>

        <section className="mt-6 space-y-4">
          {filteredSuggestions.map((suggestion) => (
            <article key={suggestion.id} className="rounded-md border border-border bg-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-muted-foreground">{suggestion.module.toUpperCase()}</p>
                  <h2 className="text-lg font-semibold">{suggestion.title}</h2>
                </div>
                <div className="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-1 text-xs">
                  <Brain className="size-3.5" />
                  置信度 {(suggestion.confidence * 100).toFixed(0)}%
                </div>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">影响：{suggestion.impact}</p>
              <p className="mt-2 text-sm text-muted-foreground">建议动作：{suggestion.recommendation}</p>
              <div className="mt-2">
                <span className="rounded-md bg-secondary px-2 py-1 text-xs">
                  当前状态：
                  {suggestion.status === "pending"
                    ? "待处理"
                    : suggestion.status === "accepted"
                      ? "已确认"
                      : suggestion.status === "adjusted"
                        ? "已调整"
                        : "已忽略"}
                </span>
              </div>
              <textarea
                value={noteById[suggestion.id] ?? ""}
                onChange={(event) =>
                  setNoteById((prev) => ({
                    ...prev,
                    [suggestion.id]: event.target.value,
                  }))
                }
                className="mt-3 min-h-20 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                placeholder="填写处理备注（可选）"
              />
              <div className="mt-4 flex flex-wrap gap-2">
                <ActionTag
                  label="确认"
                  icon={<CircleCheck className="size-3.5" />}
                  onClick={() => handleAction(suggestion.id, "accepted")}
                />
                <ActionTag
                  label="调整"
                  icon={<CircleDashed className="size-3.5" />}
                  onClick={() => handleAction(suggestion.id, "adjusted")}
                />
                <ActionTag
                  label="忽略"
                  icon={<CircleOff className="size-3.5" />}
                  onClick={() => handleAction(suggestion.id, "ignored")}
                />
              </div>
            </article>
          ))}
        </section>
      </div>
    </MvpShell>
  );
}

function Metric({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-md border border-border bg-card p-5">
      <p className="text-sm text-muted-foreground">{title}</p>
      <p className="mt-2 text-2xl font-bold">{value}</p>
    </div>
  );
}

function ActionTag({ label, icon, onClick }: { label: string; icon: ReactNode; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2 py-1 text-xs text-muted-foreground hover:bg-accent"
    >
      {icon}
      {label}
    </button>
  );
}
