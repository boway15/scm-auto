export type ImportTemplateKey =
  | "sku_master"
  | "warehouse_master"
  | "factory_master"
  | "sales_record"
  | "inventory_snapshot"
  | "booking"
  | "tracking_node"
  | "container_sku"
  | "receiving_confirmation";

export type ImportBatchStatus = "completed" | "partial_success" | "failed";
export type SuggestionStatus = "pending" | "accepted" | "adjusted" | "ignored";
export type RoleKey = "management" | "data-ops" | "pmc" | "purchase" | "logistics";

export interface ImportBatch {
  batchId: string;
  template: ImportTemplateKey;
  fileName: string;
  importedBy: string;
  importedAt: string;
  successRows: number;
  failedRows: number;
  status: ImportBatchStatus;
}

export interface ImportError {
  batchId: string;
  rowNo: number;
  field: string;
  errorType: string;
  message: string;
  suggestion: string;
}

export interface InventorySnapshot {
  snapshotDate: string;
  sku: string;
  warehouse: string;
  onHand: number;
  inTransit: number;
  inProduction: number;
}

export interface SalesRecord {
  date: string;
  platform: "Amazon" | "Walmart" | "Wayfair";
  platformSku: string;
  internalSku: string;
  warehouse: string;
  qty: number;
}

export interface ReplenishmentSuggestion {
  id: string;
  sku: string;
  warehouse: string;
  suggestedQty: number;
  latestOrderDate: string;
  reason: string;
  confidence: number;
  status: SuggestionStatus;
}

export interface ContainerBooking {
  containerNo: string;
  carrier: string;
  originPort: string;
  destinationPort: string;
  destinationWarehouse: string;
  etd: string;
  promisedEta: string;
}

export interface ContainerNodeEvent {
  containerNo: string;
  node: string;
  nodeAt: string;
  source: string;
  abnormal: boolean;
}

export interface ContainerSkuDetail {
  containerNo: string;
  sku: string;
  warehouse: string;
  expectedQty: number;
  expectedCbm: number;
}

export interface ReceivingConfirmation {
  containerNo: string;
  sku: string;
  warehouse: string;
  expectedQty: number;
  receivedQty: number;
  confirmedAt: string;
}

export interface EtaSnapshot {
  containerNo: string;
  generatedAt: string;
  predictedEta: string;
  confidence: number;
  reason: string;
}

export interface AiSuggestion {
  id: string;
  module: "inventory" | "planning" | "purchase" | "logistics";
  title: string;
  impact: string;
  recommendation: string;
  confidence: number;
  status: SuggestionStatus;
}

export interface SuggestionActionRecord {
  suggestionId: string;
  module: AiSuggestion["module"];
  action: SuggestionStatus;
  note: string;
  actor: string;
  actedAt: string;
}

export const importBatches: ImportBatch[] = [
  {
    batchId: "IMP-20260528-001",
    template: "sku_master",
    fileName: "sku_master_20260528.xlsx",
    importedBy: "data.ops",
    importedAt: "2026-05-28 09:21",
    successRows: 286,
    failedRows: 3,
    status: "partial_success",
  },
  {
    batchId: "IMP-20260528-002",
    template: "inventory_snapshot",
    fileName: "inventory_snapshot_20260528.csv",
    importedBy: "data.ops",
    importedAt: "2026-05-28 10:15",
    successRows: 1420,
    failedRows: 0,
    status: "completed",
  },
  {
    batchId: "IMP-20260528-003",
    template: "tracking_node",
    fileName: "logistics_nodes_20260528.xlsx",
    importedBy: "logistics.team",
    importedAt: "2026-05-28 10:47",
    successRows: 268,
    failedRows: 5,
    status: "partial_success",
  },
];

export const importErrors: ImportError[] = [
  {
    batchId: "IMP-20260528-001",
    rowNo: 62,
    field: "MOQ",
    errorType: "type_mismatch",
    message: "MOQ 必须为正整数",
    suggestion: "将 MOQ 改为 >=1 的整数",
  },
  {
    batchId: "IMP-20260528-001",
    rowNo: 115,
    field: "SKU",
    errorType: "duplicate_key",
    message: "内部 SKU 重复",
    suggestion: "检查是否重复导入同一 SKU",
  },
  {
    batchId: "IMP-20260528-003",
    rowNo: 41,
    field: "nodeAt",
    errorType: "invalid_sequence",
    message: "节点时间早于上一节点",
    suggestion: "确认离港/到港时间顺序并重传",
  },
];

export const inventorySnapshots: InventorySnapshot[] = [
  { snapshotDate: "2026-05-28", sku: "BG-SF-23018", warehouse: "US-West", onHand: 116, inTransit: 186, inProduction: 124 },
  { snapshotDate: "2026-05-28", sku: "BG-BD-11042", warehouse: "US-East", onHand: 101, inTransit: 142, inProduction: 118 },
  { snapshotDate: "2026-05-28", sku: "BG-DT-47009", warehouse: "UK", onHand: 115, inTransit: 96, inProduction: 44 },
];

export const salesRecords: SalesRecord[] = [
  { date: "2026-05-27", platform: "Amazon", platformSku: "B0SF23018", internalSku: "BG-SF-23018", warehouse: "US-West", qty: 18 },
  { date: "2026-05-27", platform: "Walmart", platformSku: "WM-BD-442", internalSku: "BG-BD-11042", warehouse: "US-East", qty: 11 },
  { date: "2026-05-27", platform: "Wayfair", platformSku: "WF-DT-09", internalSku: "BG-DT-47009", warehouse: "UK", qty: 6 },
];

export const replenishmentSuggestions: ReplenishmentSuggestion[] = [
  {
    id: "RS-2201",
    sku: "BG-SF-23018",
    warehouse: "US-West",
    suggestedQty: 520,
    latestOrderDate: "2026-05-30",
    reason: "可售天数 8 天，低于安全库存 25 天",
    confidence: 0.89,
    status: "pending",
  },
  {
    id: "RS-2202",
    sku: "BG-BD-11042",
    warehouse: "US-East",
    suggestedQty: 360,
    latestOrderDate: "2026-06-02",
    reason: "销量趋势上升且在途不足覆盖",
    confidence: 0.82,
    status: "adjusted",
  },
];

export const containerBookings: ContainerBooking[] = [
  {
    containerNo: "CONT-MY-8801",
    carrier: "COSCO",
    originPort: "Yantian",
    destinationPort: "Long Beach",
    destinationWarehouse: "US-West",
    etd: "2026-04-30",
    promisedEta: "2026-05-27",
  },
  {
    containerNo: "CONT-MY-8792",
    carrier: "MAERSK",
    originPort: "Nansha",
    destinationPort: "New York",
    destinationWarehouse: "US-East",
    etd: "2026-04-22",
    promisedEta: "2026-05-03",
  },
];

export const containerNodeEvents: ContainerNodeEvent[] = [
  { containerNo: "CONT-MY-8801", node: "离港", nodeAt: "2026-05-01 08:30", source: "人工导入", abnormal: false },
  { containerNo: "CONT-MY-8801", node: "海运中", nodeAt: "2026-05-12 13:20", source: "人工导入", abnormal: false },
  { containerNo: "CONT-MY-8792", node: "清关中", nodeAt: "2026-05-04 11:10", source: "人工导入", abnormal: true },
];

export const containerSkuDetails: ContainerSkuDetail[] = [
  { containerNo: "CONT-MY-8801", sku: "BG-SF-23018", warehouse: "US-West", expectedQty: 320, expectedCbm: 595.2 },
  { containerNo: "CONT-MY-8801", sku: "BG-BD-11042", warehouse: "US-West", expectedQty: 120, expectedCbm: 110.4 },
  { containerNo: "CONT-MY-8792", sku: "BG-BD-11042", warehouse: "US-East", expectedQty: 160, expectedCbm: 147.2 },
];

export const receivingConfirmations: ReceivingConfirmation[] = [
  {
    containerNo: "CONT-MY-8792",
    sku: "BG-BD-11042",
    warehouse: "US-East",
    expectedQty: 160,
    receivedQty: 158,
    confirmedAt: "2026-05-06 16:21",
  },
  {
    containerNo: "CONT-EU-2338",
    sku: "BG-DT-47009",
    warehouse: "DE",
    expectedQty: 96,
    receivedQty: 96,
    confirmedAt: "2026-05-08 10:12",
  },
];

export const etaSnapshots: EtaSnapshot[] = [
  {
    containerNo: "CONT-MY-8801",
    generatedAt: "2026-05-22 09:10",
    predictedEta: "2026-05-28",
    confidence: 0.76,
    reason: "航线拥堵+2天",
  },
  {
    containerNo: "CONT-MY-8792",
    generatedAt: "2026-05-01 14:20",
    predictedEta: "2026-05-05",
    confidence: 0.84,
    reason: "清关排队+1天",
  },
];

export const aiSuggestions: AiSuggestion[] = [
  {
    id: "AI-ALERT-901",
    module: "inventory",
    title: "US-West 沙发 SKU 存在断货风险",
    impact: "预计 8 天后断货，影响近 14.6 单/天",
    recommendation: "优先确认 RS-2201，今日完成计划确认",
    confidence: 0.89,
    status: "pending",
  },
  {
    id: "AI-LOG-221",
    module: "logistics",
    title: "CONT-MY-8792 ETA 偏差超阈值",
    impact: "ETA 偏差 2 天，关联 1 个红灯 SKU",
    recommendation: "优先催促清关节点更新，评估紧急调拨",
    confidence: 0.81,
    status: "pending",
  },
];

const initialAiSuggestions = aiSuggestions.map((item) => ({ ...item }));
let suggestionState: AiSuggestion[] = aiSuggestions.map((item) => ({ ...item }));
let suggestionActionRecords: SuggestionActionRecord[] = [];
const suggestionListeners = new Set<() => void>();

function notifySuggestionListeners() {
  suggestionListeners.forEach((listener) => listener());
}

export function subscribeSuggestionState(listener: () => void) {
  suggestionListeners.add(listener);
  return () => suggestionListeners.delete(listener);
}

export function getSuggestionState() {
  return suggestionState.map((item) => ({ ...item }));
}

export function getSuggestionActionRecords(limit?: number) {
  const records = [...suggestionActionRecords];
  return typeof limit === "number" ? records.slice(0, limit) : records;
}

export function updateSuggestionStatus({
  suggestionId,
  status,
  note,
  actor,
}: {
  suggestionId: string;
  status: Exclude<SuggestionStatus, "pending">;
  note?: string;
  actor: string;
}) {
  suggestionState = suggestionState.map((item) =>
    item.id === suggestionId
      ? {
          ...item,
          status,
        }
      : item,
  );

  const current = suggestionState.find((item) => item.id === suggestionId);
  if (!current) {
    return;
  }

  suggestionActionRecords = [
    {
      suggestionId,
      module: current.module,
      action: status,
      note: note?.trim() || "-",
      actor,
      actedAt: new Date().toISOString(),
    },
    ...suggestionActionRecords,
  ];

  notifySuggestionListeners();
}

export function resetSuggestionState() {
  suggestionState = initialAiSuggestions.map((item) => ({ ...item }));
  suggestionActionRecords = [];
  notifySuggestionListeners();
}

export function getSuggestionMetrics() {
  const total = suggestionState.length;
  const pending = suggestionState.filter((item) => item.status === "pending").length;
  const accepted = suggestionState.filter((item) => item.status === "accepted").length;
  const adjusted = suggestionState.filter((item) => item.status === "adjusted").length;
  const ignored = suggestionState.filter((item) => item.status === "ignored").length;
  const resolved = total - pending;
  const avgConfidence =
    total === 0
      ? 0
      : suggestionState.reduce((sum, item) => {
          return sum + item.confidence;
        }, 0) / total;

  const byModule = {
    inventory: getModuleSuggestionSummary("inventory"),
    planning: getModuleSuggestionSummary("planning"),
    purchase: getModuleSuggestionSummary("purchase"),
    logistics: getModuleSuggestionSummary("logistics"),
  };

  return {
    total,
    pending,
    accepted,
    adjusted,
    ignored,
    resolved,
    acceptanceRate: total === 0 ? 0 : accepted / total,
    completionRate: total === 0 ? 0 : resolved / total,
    avgConfidence,
    byModule,
    logisticsOpen: byModule.logistics.pending,
    logisticsClosureRate: byModule.logistics.total === 0 ? 0 : byModule.logistics.resolved / byModule.logistics.total,
  };
}

export function getModuleSuggestionSummary(module: AiSuggestion["module"]) {
  const items = suggestionState.filter((item) => item.module === module);
  const total = items.length;
  const pending = items.filter((item) => item.status === "pending").length;
  const accepted = items.filter((item) => item.status === "accepted").length;
  const adjusted = items.filter((item) => item.status === "adjusted").length;
  const ignored = items.filter((item) => item.status === "ignored").length;
  const resolved = total - pending;
  return {
    total,
    pending,
    accepted,
    adjusted,
    ignored,
    resolved,
  };
}

export function getRolePendingCounts() {
  const moduleSummary = getSuggestionMetrics().byModule;
  return {
    management: moduleSummary.inventory.pending + moduleSummary.planning.pending + moduleSummary.purchase.pending + moduleSummary.logistics.pending,
    "data-ops": importErrors.length,
    pmc: moduleSummary.inventory.pending + moduleSummary.planning.pending,
    purchase: moduleSummary.purchase.pending,
    logistics: moduleSummary.logistics.pending,
  };
}

export const roleWorkbench = {
  management: {
    name: "管理层",
    focus: "跨模块风险、预算、履约效率",
    tasks: ["查看断货风险榜", "确认周度供应链例会事项", "审批重点资源调配"],
  },
  "data-ops": {
    name: "数据运营",
    focus: "导入质量、字段映射、异常修复",
    tasks: ["修复导入错误行", "完成平台SKU映射", "跟踪数据质量评分"],
  },
  pmc: {
    name: "PMC",
    focus: "库存预警、补货建议、计划转换",
    tasks: ["处理红灯 SKU", "确认最晚下单日", "发布计划单草稿"],
  },
  purchase: {
    name: "采购",
    focus: "付款、排产、交付风险",
    tasks: ["推进待付定金订单", "处理延期风险工厂", "同步生产节点"],
  },
  logistics: {
    name: "物流",
    focus: "订舱、节点、ETA、入仓确认",
    tasks: ["更新异常柜次节点", "处理 ETA 偏差", "确认 SKU 入仓差异"],
  },
} as const;

export const logisticsKpis = [
  { label: "延误率", value: "19.0%", detail: "4 / 21 柜次延误" },
  { label: "入仓及时率", value: "93.2%", detail: "SLA 48h 内完成 137 / 147 条" },
  { label: "ETA准确率", value: "86.0%", detail: "±2天 命中 18 / 21 柜次" },
];
