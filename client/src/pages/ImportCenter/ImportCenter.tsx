import { AlertTriangle, CheckCircle2, FileSpreadsheet, Upload } from "lucide-react";
import { MvpShell } from "@/components/MvpShell";
import { importBatches, importErrors } from "@/lib/scm-ops-data";

export default function ImportCenter() {
  return (
    <MvpShell>
      <div className="px-4 py-6 sm:px-6 lg:px-8">
        <header className="rounded-md border border-border bg-card p-6">
          <p className="text-sm font-semibold text-primary">导入与治理</p>
          <h1 className="mt-2 text-3xl font-bold">导入中心</h1>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
            前期不接老 ERP，所有业务数据以导入批次为准。每次导入都会记录批次、状态和错误回执，作为后续计算与审计基础。
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="inline-flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground">
              <Upload className="size-4" /> 上传模板
            </button>
            <button className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-3 py-2 text-sm font-medium">
              <FileSpreadsheet className="size-4" /> 下载模板
            </button>
          </div>
        </header>

        <section className="mt-6 grid gap-4 md:grid-cols-3">
          <MetricCard title="导入批次" value={String(importBatches.length)} detail="今日累计批次" ok />
          <MetricCard title="错误行" value={String(importErrors.length)} detail="需修复后重传" />
          <MetricCard title="成功率" value="98.4%" detail="按行统计" ok />
        </section>

        <section className="mt-6 overflow-hidden rounded-md border border-border bg-card">
          <div className="border-b border-border px-4 py-3">
            <h2 className="font-semibold">导入批次</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-secondary text-secondary-foreground">
                <tr>
                  {["批次号", "模板", "文件", "导入人", "导入时间", "成功行", "失败行", "状态"].map((head) => (
                    <th key={head} className="px-4 py-3 font-semibold">
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {importBatches.map((batch) => (
                  <tr key={batch.batchId} className="hover:bg-accent/50">
                    <td className="px-4 py-3 font-medium">{batch.batchId}</td>
                    <td className="px-4 py-3 text-muted-foreground">{batch.template}</td>
                    <td className="px-4 py-3 text-muted-foreground">{batch.fileName}</td>
                    <td className="px-4 py-3 text-muted-foreground">{batch.importedBy}</td>
                    <td className="px-4 py-3 text-muted-foreground">{batch.importedAt}</td>
                    <td className="px-4 py-3 text-muted-foreground">{batch.successRows}</td>
                    <td className="px-4 py-3 text-muted-foreground">{batch.failedRows}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-md bg-secondary px-2 py-1 text-xs">
                        {batch.status === "completed" ? "已完成" : batch.status === "partial_success" ? "部分成功" : "失败"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-6 overflow-hidden rounded-md border border-border bg-card">
          <div className="border-b border-border px-4 py-3">
            <h2 className="font-semibold">错误回执（示例）</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-secondary text-secondary-foreground">
                <tr>
                  {["批次号", "行号", "字段", "错误类型", "错误说明", "修复建议"].map((head) => (
                    <th key={head} className="px-4 py-3 font-semibold">
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {importErrors.map((error) => (
                  <tr key={`${error.batchId}-${error.rowNo}-${error.field}`} className="hover:bg-accent/50">
                    <td className="px-4 py-3 font-medium">{error.batchId}</td>
                    <td className="px-4 py-3 text-muted-foreground">{error.rowNo}</td>
                    <td className="px-4 py-3 text-muted-foreground">{error.field}</td>
                    <td className="px-4 py-3 text-muted-foreground">{error.errorType}</td>
                    <td className="px-4 py-3 text-muted-foreground">{error.message}</td>
                    <td className="px-4 py-3 text-muted-foreground">{error.suggestion}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </MvpShell>
  );
}

function MetricCard({
  title,
  value,
  detail,
  ok = false,
}: {
  title: string;
  value: string;
  detail: string;
  ok?: boolean;
}) {
  return (
    <div className="rounded-md border border-border bg-card p-5">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{title}</p>
        {ok ? <CheckCircle2 className="size-4 text-chart-2" /> : <AlertTriangle className="size-4 text-chart-4" />}
      </div>
      <p className="text-2xl font-bold">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
    </div>
  );
}
