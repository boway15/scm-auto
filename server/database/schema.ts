/* eslint-disable */
/** auto generated, do not edit */
import { pgTable, uniqueIndex, pgPolicy, uuid, varchar, text, index, doublePrecision, integer, boolean, date, customType } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"

export const userProfile = customType<{
  data: string;
  driverData: string;
}>({
  dataType() {
    return 'user_profile';
  },
  toDriver(value: string) {
    return sql`ROW(${value})::user_profile`;
  },
  fromDriver(value: string) {
    const [userId] = value.slice(1, -1).split(',');
    return userId.trim();
  },
});

export type FileAttachment = {
  bucket_id: string;
  file_path: string;
};

export const fileAttachment = customType<{
  data: FileAttachment;
  driverData: string;
}>({
  dataType() {
    return 'file_attachment';
  },
  toDriver(value: FileAttachment) {
    return sql`ROW(${value.bucket_id},${value.file_path})::file_attachment`;
  },
  fromDriver(value: string): FileAttachment {
    const [bucketId, filePath] = value.slice(1, -1).split(',');
    return { bucket_id: bucketId.trim(), file_path: filePath.trim() };
  },
});

/** Escape single quotes in SQL string literals */
function escapeLiteral(str: string): string {
  return `'${str.replace(/'/g, "''")}'`;
}

export const userProfileArray = customType<{
  data: string[];
  driverData: string;
}>({
  dataType() {
    return 'user_profile[]';
  },
  toDriver(value: string[]) {
    if (!value || value.length === 0) {
      return sql`'{}'::user_profile[]`;
    }
    const elements = value.map(id => `ROW(${escapeLiteral(id)})::user_profile`).join(',');
    return sql.raw(`ARRAY[${elements}]::user_profile[]`);
  },
  fromDriver(value: string): string[] {
    if (!value || value === '{}') return [];
    const inner = value.slice(1, -1);
    const matches = inner.match(/\([^)]*\)/g) || [];
    return matches.map(m => m.slice(1, -1).split(',')[0].trim());
  },
});

export const fileAttachmentArray = customType<{
  data: FileAttachment[];
  driverData: string;
}>({
  dataType() {
    return 'file_attachment[]';
  },
  toDriver(value: FileAttachment[]) {
    if (!value || value.length === 0) {
      return sql`'{}'::file_attachment[]`;
    }
    const elements = value.map(f =>
      `ROW(${escapeLiteral(f.bucket_id)},${escapeLiteral(f.file_path)})::file_attachment`
    ).join(',');
    return sql.raw(`ARRAY[${elements}]::file_attachment[]`);
  },
  fromDriver(value: string): FileAttachment[] {
    if (!value || value === '{}') return [];
    const inner = value.slice(1, -1);
    const matches = inner.match(/\([^)]*\)/g) || [];
    return matches.map(m => {
      const [bucketId, filePath] = m.slice(1, -1).split(',');
      return { bucket_id: bucketId.trim(), file_path: filePath.trim() };
    });
  },
});

export const customTimestamptz = customType<{
  data: Date;
  driverData: string;
  config: { precision?: number};
}>({
  dataType(config) {
    const precision = typeof config?.precision !== 'undefined'
      ? ` (${config.precision})`
      : '';
    return `timestamptz${precision}`;
  },
  toDriver(value: Date | string | number){
    if(value == null) return value as any;
    if (typeof value === 'number') {
      return new Date(value).toISOString();
    }
    if(typeof value === 'string') {
      return value;
    }
    if (value instanceof Date) {
      return value.toISOString();
    }
    throw new Error('Invalid timestamp value');
  },
  fromDriver(value: string | Date): Date {
    if(value instanceof Date) return value;
    return new Date(value);
  },
});

export const spuProducts = pgTable("spu_products", {
  id: uuid().defaultRandom().notNull(),
  spuCode: varchar("spu_code", { length: 255 }).notNull(),
  name: text().notNull(),
  category: varchar({ length: 255 }),
  description: text(),
  status: varchar({ length: 255 }).default('active'),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: customTimestamptz('_created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Creator (auto-filled, do not modify)
  createdBy: userProfile("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: customTimestamptz('_updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: userProfile("_updated_by"),
}, (table) => [
  uniqueIndex("idx_spu_products_code").using("btree", table.spuCode.asc().nullsLast().op("text_ops")),
  pgPolicy("service_role_bypass_policy", { as: "permissive", for: "all", to: ["service_role_workspace_aadj6hzyxuykw"], using: sql`true` }),
  pgPolicy("修改全部数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("查看全部数据", { as: "permissive", for: "select", to: ["anon_workspace_aadj6hzyxuykw", "authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("修改本人数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
]);

export const skus = pgTable("skus", {
  id: uuid().defaultRandom().notNull(),
  skuCode: varchar("sku_code", { length: 255 }).notNull(),
  spuId: uuid("spu_id").notNull(),
  productName: text("product_name").notNull(),
  category: varchar({ length: 255 }),
  cbm: doublePrecision().default(0),
  moq: integer().default(0),
  abcClass: varchar("abc_class", { length: 255 }).default('C'),
  seasonalFactor: doublePrecision("seasonal_factor").default(1),
  defaultDailySales: doublePrecision("default_daily_sales").default(0),
  status: varchar({ length: 255 }).default('active'),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: customTimestamptz('_created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Creator (auto-filled, do not modify)
  createdBy: userProfile("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: customTimestamptz('_updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: userProfile("_updated_by"),
}, (table) => [
  uniqueIndex("idx_skus_code").using("btree", table.skuCode.asc().nullsLast().op("text_ops")),
  index("idx_skus_spu").using("btree", table.spuId.asc().nullsLast().op("uuid_ops")),
  pgPolicy("service_role_bypass_policy", { as: "permissive", for: "all", to: ["service_role_workspace_aadj6hzyxuykw"], using: sql`true` }),
  pgPolicy("修改全部数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("查看全部数据", { as: "permissive", for: "select", to: ["anon_workspace_aadj6hzyxuykw", "authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("修改本人数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
]);

export const factories = pgTable("factories", {
  id: uuid().defaultRandom().notNull(),
  factoryCode: varchar("factory_code", { length: 255 }).notNull(),
  factoryName: text("factory_name").notNull(),
  contactName: text("contact_name"),
  contactPhone: text("contact_phone"),
  address: text(),
  defaultLeadDays: integer("default_lead_days").default(30),
  supportMixedContainer: boolean("support_mixed_container").default(true),
  moqNote: text("moq_note"),
  status: varchar({ length: 255 }).default('active'),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: customTimestamptz('_created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Creator (auto-filled, do not modify)
  createdBy: userProfile("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: customTimestamptz('_updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: userProfile("_updated_by"),
}, (table) => [
  uniqueIndex("idx_factories_code").using("btree", table.factoryCode.asc().nullsLast().op("text_ops")),
  pgPolicy("service_role_bypass_policy", { as: "permissive", for: "all", to: ["service_role_workspace_aadj6hzyxuykw"], using: sql`true` }),
  pgPolicy("修改全部数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("查看全部数据", { as: "permissive", for: "select", to: ["anon_workspace_aadj6hzyxuykw", "authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("修改本人数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
]);

export const warehouses = pgTable("warehouses", {
  id: uuid().defaultRandom().notNull(),
  warehouseCode: varchar("warehouse_code", { length: 255 }).notNull(),
  warehouseName: text("warehouse_name").notNull(),
  country: varchar({ length: 255 }),
  region: varchar({ length: 255 }),
  routeGroup: varchar("route_group", { length: 255 }),
  safetyDays: integer("safety_days").default(30),
  transitDays: integer("transit_days").default(30),
  status: varchar({ length: 255 }).default('active'),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: customTimestamptz('_created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Creator (auto-filled, do not modify)
  createdBy: userProfile("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: customTimestamptz('_updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: userProfile("_updated_by"),
}, (table) => [
  uniqueIndex("idx_warehouses_code").using("btree", table.warehouseCode.asc().nullsLast().op("text_ops")),
  pgPolicy("service_role_bypass_policy", { as: "permissive", for: "all", to: ["service_role_workspace_aadj6hzyxuykw"], using: sql`true` }),
  pgPolicy("修改全部数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("查看全部数据", { as: "permissive", for: "select", to: ["anon_workspace_aadj6hzyxuykw", "authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("修改本人数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
]);

export const skuFactoryBindings = pgTable("sku_factory_bindings", {
  id: uuid().defaultRandom().notNull(),
  skuId: uuid("sku_id").notNull(),
  factoryId: uuid("factory_id").notNull(),
  supplierType: varchar("supplier_type", { length: 255 }).default('primary'),
  purchasePriority: integer("purchase_priority").default(1),
  moq: integer().default(0),
  leadDays: integer("lead_days").default(30),
  unitCost: doublePrecision("unit_cost").default(0),
  isActive: boolean("is_active").default(true),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: customTimestamptz('_created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Creator (auto-filled, do not modify)
  createdBy: userProfile("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: customTimestamptz('_updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: userProfile("_updated_by"),
}, (table) => [
  index("idx_sku_factory_factory").using("btree", table.factoryId.asc().nullsLast().op("uuid_ops")),
  index("idx_sku_factory_sku").using("btree", table.skuId.asc().nullsLast().op("uuid_ops")),
  pgPolicy("service_role_bypass_policy", { as: "permissive", for: "all", to: ["service_role_workspace_aadj6hzyxuykw"], using: sql`true` }),
  pgPolicy("修改全部数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("查看全部数据", { as: "permissive", for: "select", to: ["anon_workspace_aadj6hzyxuykw", "authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("修改本人数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
]);

export const platformSkuMappings = pgTable("platform_sku_mappings", {
  id: uuid().defaultRandom().notNull(),
  skuId: uuid("sku_id").notNull(),
  platform: varchar({ length: 255 }).notNull(),
  platformSku: varchar("platform_sku", { length: 255 }).notNull(),
  asin: varchar({ length: 255 }),
  storeName: text("store_name"),
  status: varchar({ length: 255 }).default('matched'),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: customTimestamptz('_created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Creator (auto-filled, do not modify)
  createdBy: userProfile("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: customTimestamptz('_updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: userProfile("_updated_by"),
}, (table) => [
  index("idx_platform_sku_mapping_sku").using("btree", table.skuId.asc().nullsLast().op("uuid_ops")),
  uniqueIndex("idx_platform_sku_unique").using("btree", table.platform.asc().nullsLast().op("text_ops"), table.platformSku.asc().nullsLast().op("text_ops")),
  pgPolicy("service_role_bypass_policy", { as: "permissive", for: "all", to: ["service_role_workspace_aadj6hzyxuykw"], using: sql`true` }),
  pgPolicy("修改全部数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("查看全部数据", { as: "permissive", for: "select", to: ["anon_workspace_aadj6hzyxuykw", "authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("修改本人数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
]);

export const salesRecords = pgTable("sales_records", {
  id: uuid().defaultRandom().notNull(),
  saleDate: date("sale_date").notNull(),
  platform: varchar({ length: 255 }).notNull(),
  storeName: text("store_name"),
  platformSku: varchar("platform_sku", { length: 255 }).notNull(),
  skuId: uuid("sku_id"),
  warehouseId: uuid("warehouse_id"),
  quantity: integer().default(0),
  isPromotion: boolean("is_promotion").default(false),
  isAbnormal: boolean("is_abnormal").default(false),
  importBatchId: uuid("import_batch_id"),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: customTimestamptz('_created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Creator (auto-filled, do not modify)
  createdBy: userProfile("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: customTimestamptz('_updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: userProfile("_updated_by"),
}, (table) => [
  index("idx_sales_date").using("btree", table.saleDate.asc().nullsLast().op("date_ops")),
  index("idx_sales_platform_sku").using("btree", table.platformSku.asc().nullsLast().op("text_ops")),
  index("idx_sales_sku").using("btree", table.skuId.asc().nullsLast().op("uuid_ops")),
  pgPolicy("service_role_bypass_policy", { as: "permissive", for: "all", to: ["service_role_workspace_aadj6hzyxuykw"], using: sql`true` }),
  pgPolicy("修改全部数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("查看全部数据", { as: "permissive", for: "select", to: ["anon_workspace_aadj6hzyxuykw", "authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("修改本人数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
]);

export const forecastResults = pgTable("forecast_results", {
  id: uuid().defaultRandom().notNull(),
  skuId: uuid("sku_id").notNull(),
  warehouseId: uuid("warehouse_id"),
  baseDailySales: doublePrecision("base_daily_sales").default(0),
  seasonalFactor: doublePrecision("seasonal_factor").default(1),
  manualAdjustment: doublePrecision("manual_adjustment").default(0),
  forecastDailySales: doublePrecision("forecast_daily_sales").default(0),
  forecast7Days: integer("forecast_7_days").default(0),
  forecast14Days: integer("forecast_14_days").default(0),
  forecast30Days: integer("forecast_30_days").default(0),
  forecast60Days: integer("forecast_60_days").default(0),
  forecast90Days: integer("forecast_90_days").default(0),
  calculatedAt: customTimestamptz('calculated_at').default(sql`CURRENT_TIMESTAMP`),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: customTimestamptz('_created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Creator (auto-filled, do not modify)
  createdBy: userProfile("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: customTimestamptz('_updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: userProfile("_updated_by"),
}, (table) => [
  index("idx_forecast_sku").using("btree", table.skuId.asc().nullsLast().op("uuid_ops")),
  uniqueIndex("idx_forecast_sku_warehouse").using("btree", table.skuId.asc().nullsLast().op("uuid_ops"), table.warehouseId.asc().nullsLast().op("uuid_ops")),
  pgPolicy("service_role_bypass_policy", { as: "permissive", for: "all", to: ["service_role_workspace_aadj6hzyxuykw"], using: sql`true` }),
  pgPolicy("修改全部数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("查看全部数据", { as: "permissive", for: "select", to: ["anon_workspace_aadj6hzyxuykw", "authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("修改本人数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
]);

export const inventoryHealthSnapshots = pgTable("inventory_health_snapshots", {
  id: uuid().defaultRandom().notNull(),
  skuId: uuid("sku_id").notNull(),
  warehouseId: uuid("warehouse_id").notNull(),
  onHandQty: integer("on_hand_qty").default(0),
  inTransitQty: integer("in_transit_qty").default(0),
  inProductionQty: integer("in_production_qty").default(0),
  forecastDailySales: doublePrecision("forecast_daily_sales").default(0),
  availableDays: doublePrecision("available_days").default(0),
  totalCoverageDays: doublePrecision("total_coverage_days").default(0),
  safetyDays: integer("safety_days").default(30),
  healthStatus: varchar("health_status", { length: 255 }).default('green'),
  estimatedStockoutDate: date("estimated_stockout_date"),
  calculatedAt: customTimestamptz('calculated_at').default(sql`CURRENT_TIMESTAMP`),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: customTimestamptz('_created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Creator (auto-filled, do not modify)
  createdBy: userProfile("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: customTimestamptz('_updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: userProfile("_updated_by"),
}, (table) => [
  index("idx_health_sku").using("btree", table.skuId.asc().nullsLast().op("uuid_ops")),
  index("idx_health_status").using("btree", table.healthStatus.asc().nullsLast().op("text_ops")),
  index("idx_health_warehouse").using("btree", table.warehouseId.asc().nullsLast().op("uuid_ops")),
  pgPolicy("service_role_bypass_policy", { as: "permissive", for: "all", to: ["service_role_workspace_aadj6hzyxuykw"], using: sql`true` }),
  pgPolicy("修改全部数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("查看全部数据", { as: "permissive", for: "select", to: ["anon_workspace_aadj6hzyxuykw", "authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("修改本人数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
]);

export const inventoryBalances = pgTable("inventory_balances", {
  id: uuid().defaultRandom().notNull(),
  skuId: uuid("sku_id").notNull(),
  warehouseId: uuid("warehouse_id").notNull(),
  onHandQty: integer("on_hand_qty").default(0),
  inTransitQty: integer("in_transit_qty").default(0),
  inProductionQty: integer("in_production_qty").default(0),
  reservedQty: integer("reserved_qty").default(0),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: customTimestamptz('_created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Creator (auto-filled, do not modify)
  createdBy: userProfile("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: customTimestamptz('_updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: userProfile("_updated_by"),
}, (table) => [
  uniqueIndex("idx_inventory_sku_warehouse").using("btree", table.skuId.asc().nullsLast().op("uuid_ops"), table.warehouseId.asc().nullsLast().op("uuid_ops")),
  pgPolicy("service_role_bypass_policy", { as: "permissive", for: "all", to: ["service_role_workspace_aadj6hzyxuykw"], using: sql`true` }),
  pgPolicy("修改全部数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("查看全部数据", { as: "permissive", for: "select", to: ["anon_workspace_aadj6hzyxuykw", "authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("修改本人数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
]);

export const inventoryTransactions = pgTable("inventory_transactions", {
  id: uuid().defaultRandom().notNull(),
  skuId: uuid("sku_id").notNull(),
  warehouseId: uuid("warehouse_id").notNull(),
  transactionType: varchar("transaction_type", { length: 255 }).notNull(),
  quantity: integer().default(0),
  stockLayer: varchar("stock_layer", { length: 255 }).default('on_hand'),
  relatedDocType: varchar("related_doc_type", { length: 255 }),
  relatedDocId: uuid("related_doc_id"),
  note: text(),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: customTimestamptz('_created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Creator (auto-filled, do not modify)
  createdBy: userProfile("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: customTimestamptz('_updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: userProfile("_updated_by"),
}, (table) => [
  index("idx_inv_trans_sku").using("btree", table.skuId.asc().nullsLast().op("uuid_ops")),
  index("idx_inv_trans_warehouse").using("btree", table.warehouseId.asc().nullsLast().op("uuid_ops")),
  pgPolicy("service_role_bypass_policy", { as: "permissive", for: "all", to: ["service_role_workspace_aadj6hzyxuykw"], using: sql`true` }),
  pgPolicy("修改全部数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("查看全部数据", { as: "permissive", for: "select", to: ["anon_workspace_aadj6hzyxuykw", "authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("修改本人数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
]);

export const planningOrders = pgTable("planning_orders", {
  id: uuid().defaultRandom().notNull(),
  planNo: varchar("plan_no", { length: 255 }).notNull(),
  factoryId: uuid("factory_id").notNull(),
  status: varchar({ length: 255 }).default('draft'),
  totalSkuCount: integer("total_sku_count").default(0),
  totalQty: integer("total_qty").default(0),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: customTimestamptz('_created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Creator (auto-filled, do not modify)
  createdBy: userProfile("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: customTimestamptz('_updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: userProfile("_updated_by"),
}, (table) => [
  index("idx_planning_factory").using("btree", table.factoryId.asc().nullsLast().op("uuid_ops")),
  uniqueIndex("idx_planning_order_no").using("btree", table.planNo.asc().nullsLast().op("text_ops")),
  index("idx_planning_status").using("btree", table.status.asc().nullsLast().op("text_ops")),
  pgPolicy("service_role_bypass_policy", { as: "permissive", for: "all", to: ["service_role_workspace_aadj6hzyxuykw"], using: sql`true` }),
  pgPolicy("修改全部数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("查看全部数据", { as: "permissive", for: "select", to: ["anon_workspace_aadj6hzyxuykw", "authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("修改本人数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
]);

export const purchaseOrders = pgTable("purchase_orders", {
  id: uuid().defaultRandom().notNull(),
  purchaseNo: varchar("purchase_no", { length: 255 }).notNull(),
  planningOrderId: uuid("planning_order_id"),
  factoryId: uuid("factory_id").notNull(),
  status: varchar({ length: 255 }).default('pending_payment'),
  paymentStatus: varchar("payment_status", { length: 255 }).default('unpaid'),
  productionStatus: varchar("production_status", { length: 255 }).default('pending'),
  totalQty: integer("total_qty").default(0),
  totalAmount: doublePrecision("total_amount").default(0),
  expectedDeliveryDate: date("expected_delivery_date"),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: customTimestamptz('_created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Creator (auto-filled, do not modify)
  createdBy: userProfile("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: customTimestamptz('_updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: userProfile("_updated_by"),
}, (table) => [
  index("idx_purchase_factory").using("btree", table.factoryId.asc().nullsLast().op("uuid_ops")),
  uniqueIndex("idx_purchase_order_no").using("btree", table.purchaseNo.asc().nullsLast().op("text_ops")),
  index("idx_purchase_status").using("btree", table.status.asc().nullsLast().op("text_ops")),
  pgPolicy("service_role_bypass_policy", { as: "permissive", for: "all", to: ["service_role_workspace_aadj6hzyxuykw"], using: sql`true` }),
  pgPolicy("修改全部数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("查看全部数据", { as: "permissive", for: "select", to: ["anon_workspace_aadj6hzyxuykw", "authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("修改本人数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
]);

export const purchaseOrderItems = pgTable("purchase_order_items", {
  id: uuid().defaultRandom().notNull(),
  purchaseOrderId: uuid("purchase_order_id").notNull(),
  planningOrderItemId: uuid("planning_order_item_id"),
  skuId: uuid("sku_id").notNull(),
  warehouseId: uuid("warehouse_id").notNull(),
  qty: integer().default(0),
  unitCost: doublePrecision("unit_cost").default(0),
  amount: doublePrecision().default(0),
  cbm: doublePrecision().default(0),
  totalCbm: doublePrecision("total_cbm").default(0),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: customTimestamptz('_created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Creator (auto-filled, do not modify)
  createdBy: userProfile("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: customTimestamptz('_updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: userProfile("_updated_by"),
}, (table) => [
  index("idx_purchase_item_order").using("btree", table.purchaseOrderId.asc().nullsLast().op("uuid_ops")),
  index("idx_purchase_item_sku").using("btree", table.skuId.asc().nullsLast().op("uuid_ops")),
  pgPolicy("service_role_bypass_policy", { as: "permissive", for: "all", to: ["service_role_workspace_aadj6hzyxuykw"], using: sql`true` }),
  pgPolicy("修改全部数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("查看全部数据", { as: "permissive", for: "select", to: ["anon_workspace_aadj6hzyxuykw", "authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("修改本人数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
]);

export const purchaseBatches = pgTable("purchase_batches", {
  id: uuid().defaultRandom().notNull(),
  batchNo: varchar("batch_no", { length: 255 }).notNull(),
  purchaseOrderId: uuid("purchase_order_id").notNull(),
  batchSeq: integer("batch_seq").default(1),
  status: varchar({ length: 255 }).default('pending'),
  plannedDeliveryDate: date("planned_delivery_date"),
  actualDeliveryDate: date("actual_delivery_date"),
  totalQty: integer("total_qty").default(0),
  note: text(),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: customTimestamptz('_created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Creator (auto-filled, do not modify)
  createdBy: userProfile("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: customTimestamptz('_updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: userProfile("_updated_by"),
}, (table) => [
  uniqueIndex("idx_purchase_batch_no").using("btree", table.batchNo.asc().nullsLast().op("text_ops")),
  index("idx_purchase_batch_order").using("btree", table.purchaseOrderId.asc().nullsLast().op("uuid_ops")),
  pgPolicy("service_role_bypass_policy", { as: "permissive", for: "all", to: ["service_role_workspace_aadj6hzyxuykw"], using: sql`true` }),
  pgPolicy("修改全部数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("查看全部数据", { as: "permissive", for: "select", to: ["anon_workspace_aadj6hzyxuykw", "authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("修改本人数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
]);

export const purchaseBatchItems = pgTable("purchase_batch_items", {
  id: uuid().defaultRandom().notNull(),
  purchaseBatchId: uuid("purchase_batch_id").notNull(),
  purchaseOrderItemId: uuid("purchase_order_item_id").notNull(),
  skuId: uuid("sku_id").notNull(),
  qty: integer().default(0),
  readyQty: integer("ready_qty").default(0),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: customTimestamptz('_created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Creator (auto-filled, do not modify)
  createdBy: userProfile("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: customTimestamptz('_updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: userProfile("_updated_by"),
}, (table) => [
  index("idx_batch_item_batch").using("btree", table.purchaseBatchId.asc().nullsLast().op("uuid_ops")),
  index("idx_batch_item_sku").using("btree", table.skuId.asc().nullsLast().op("uuid_ops")),
  pgPolicy("service_role_bypass_policy", { as: "permissive", for: "all", to: ["service_role_workspace_aadj6hzyxuykw"], using: sql`true` }),
  pgPolicy("修改全部数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("查看全部数据", { as: "permissive", for: "select", to: ["anon_workspace_aadj6hzyxuykw", "authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("修改本人数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
]);

export const planningOrderItems = pgTable("planning_order_items", {
  id: uuid().defaultRandom().notNull(),
  planningOrderId: uuid("planning_order_id").notNull(),
  recommendationId: uuid("recommendation_id"),
  skuId: uuid("sku_id").notNull(),
  warehouseId: uuid("warehouse_id").notNull(),
  suggestedQty: integer("suggested_qty").default(0),
  confirmedQty: integer("confirmed_qty").default(0),
  moq: integer().default(0),
  expectedArrivalDate: date("expected_arrival_date"),
  note: text(),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: customTimestamptz('_created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Creator (auto-filled, do not modify)
  createdBy: userProfile("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: customTimestamptz('_updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: userProfile("_updated_by"),
}, (table) => [
  index("idx_planning_item_order").using("btree", table.planningOrderId.asc().nullsLast().op("uuid_ops")),
  index("idx_planning_item_sku").using("btree", table.skuId.asc().nullsLast().op("uuid_ops")),
  pgPolicy("service_role_bypass_policy", { as: "permissive", for: "all", to: ["service_role_workspace_aadj6hzyxuykw"], using: sql`true` }),
  pgPolicy("修改全部数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("查看全部数据", { as: "permissive", for: "select", to: ["anon_workspace_aadj6hzyxuykw", "authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("修改本人数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
]);

export const allocationOrders = pgTable("allocation_orders", {
  id: uuid().defaultRandom().notNull(),
  allocationNo: varchar("allocation_no", { length: 255 }).notNull(),
  purchaseBatchId: uuid("purchase_batch_id").notNull(),
  status: varchar({ length: 255 }).default('draft'),
  totalQty: integer("total_qty").default(0),
  totalCbm: doublePrecision("total_cbm").default(0),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: customTimestamptz('_created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Creator (auto-filled, do not modify)
  createdBy: userProfile("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: customTimestamptz('_updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: userProfile("_updated_by"),
}, (table) => [
  index("idx_allocation_batch").using("btree", table.purchaseBatchId.asc().nullsLast().op("uuid_ops")),
  uniqueIndex("idx_allocation_order_no").using("btree", table.allocationNo.asc().nullsLast().op("text_ops")),
  index("idx_allocation_status").using("btree", table.status.asc().nullsLast().op("text_ops")),
  pgPolicy("service_role_bypass_policy", { as: "permissive", for: "all", to: ["service_role_workspace_aadj6hzyxuykw"], using: sql`true` }),
  pgPolicy("修改全部数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("查看全部数据", { as: "permissive", for: "select", to: ["anon_workspace_aadj6hzyxuykw", "authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("修改本人数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
]);

export const allocationOrderItems = pgTable("allocation_order_items", {
  id: uuid().defaultRandom().notNull(),
  allocationOrderId: uuid("allocation_order_id").notNull(),
  purchaseBatchItemId: uuid("purchase_batch_item_id").notNull(),
  skuId: uuid("sku_id").notNull(),
  targetWarehouseId: uuid("target_warehouse_id").notNull(),
  allocatedQty: integer("allocated_qty").default(0),
  priorityLevel: varchar("priority_level", { length: 255 }).default('G'),
  cbm: doublePrecision().default(0),
  totalCbm: doublePrecision("total_cbm").default(0),
  checkStatus: varchar("check_status", { length: 255 }).default('passed'),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: customTimestamptz('_created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Creator (auto-filled, do not modify)
  createdBy: userProfile("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: customTimestamptz('_updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: userProfile("_updated_by"),
}, (table) => [
  index("idx_allocation_item_order").using("btree", table.allocationOrderId.asc().nullsLast().op("uuid_ops")),
  index("idx_allocation_item_sku").using("btree", table.skuId.asc().nullsLast().op("uuid_ops")),
  pgPolicy("service_role_bypass_policy", { as: "permissive", for: "all", to: ["service_role_workspace_aadj6hzyxuykw"], using: sql`true` }),
  pgPolicy("修改全部数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("查看全部数据", { as: "permissive", for: "select", to: ["anon_workspace_aadj6hzyxuykw", "authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("修改本人数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
]);

export const containers = pgTable("containers", {
  id: uuid().defaultRandom().notNull(),
  containerNo: varchar("container_no", { length: 255 }).notNull(),
  allocationOrderId: uuid("allocation_order_id").notNull(),
  destinationWarehouseId: uuid("destination_warehouse_id").notNull(),
  totalCbm: doublePrecision("total_cbm").default(0),
  skuCount: integer("sku_count").default(0),
  factoryCount: integer("factory_count").default(0),
  status: varchar({ length: 255 }).default('draft'),
  validationStatus: varchar("validation_status", { length: 255 }).default('passed'),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: customTimestamptz('_created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Creator (auto-filled, do not modify)
  createdBy: userProfile("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: customTimestamptz('_updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: userProfile("_updated_by"),
}, (table) => [
  index("idx_container_allocation").using("btree", table.allocationOrderId.asc().nullsLast().op("uuid_ops")),
  uniqueIndex("idx_container_no").using("btree", table.containerNo.asc().nullsLast().op("text_ops")),
  index("idx_container_status").using("btree", table.status.asc().nullsLast().op("text_ops")),
  pgPolicy("service_role_bypass_policy", { as: "permissive", for: "all", to: ["service_role_workspace_aadj6hzyxuykw"], using: sql`true` }),
  pgPolicy("修改全部数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("查看全部数据", { as: "permissive", for: "select", to: ["anon_workspace_aadj6hzyxuykw", "authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("修改本人数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
]);

export const containerItems = pgTable("container_items", {
  id: uuid().defaultRandom().notNull(),
  containerId: uuid("container_id").notNull(),
  allocationOrderItemId: uuid("allocation_order_item_id").notNull(),
  skuId: uuid("sku_id").notNull(),
  factoryId: uuid("factory_id").notNull(),
  warehouseId: uuid("warehouse_id").notNull(),
  qty: integer().default(0),
  cbm: doublePrecision().default(0),
  totalCbm: doublePrecision("total_cbm").default(0),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: customTimestamptz('_created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Creator (auto-filled, do not modify)
  createdBy: userProfile("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: customTimestamptz('_updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: userProfile("_updated_by"),
}, (table) => [
  index("idx_container_item_container").using("btree", table.containerId.asc().nullsLast().op("uuid_ops")),
  index("idx_container_item_sku").using("btree", table.skuId.asc().nullsLast().op("uuid_ops")),
  pgPolicy("service_role_bypass_policy", { as: "permissive", for: "all", to: ["service_role_workspace_aadj6hzyxuykw"], using: sql`true` }),
  pgPolicy("修改全部数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("查看全部数据", { as: "permissive", for: "select", to: ["anon_workspace_aadj6hzyxuykw", "authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("修改本人数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
]);

export const logisticsBookings = pgTable("logistics_bookings", {
  id: uuid().defaultRandom().notNull(),
  containerId: uuid("container_id").notNull(),
  forwarder: text(),
  carrier: text(),
  bookingNo: varchar("booking_no", { length: 255 }),
  etd: date(),
  eta: date(),
  destinationWarehouseId: uuid("destination_warehouse_id").notNull(),
  status: varchar({ length: 255 }).default('booked'),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: customTimestamptz('_created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Creator (auto-filled, do not modify)
  createdBy: userProfile("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: customTimestamptz('_updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: userProfile("_updated_by"),
}, (table) => [
  uniqueIndex("idx_booking_container").using("btree", table.containerId.asc().nullsLast().op("uuid_ops")),
  index("idx_booking_status").using("btree", table.status.asc().nullsLast().op("text_ops")),
  pgPolicy("service_role_bypass_policy", { as: "permissive", for: "all", to: ["service_role_workspace_aadj6hzyxuykw"], using: sql`true` }),
  pgPolicy("修改全部数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("查看全部数据", { as: "permissive", for: "select", to: ["anon_workspace_aadj6hzyxuykw", "authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("修改本人数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
]);

export const logisticsTrackingEvents = pgTable("logistics_tracking_events", {
  id: uuid().defaultRandom().notNull(),
  containerId: uuid("container_id").notNull(),
  node: varchar({ length: 255 }).notNull(),
  nodeTime: customTimestamptz('node_time').default(sql`CURRENT_TIMESTAMP`),
  eta: date(),
  isDelayed: boolean("is_delayed").default(false),
  note: text(),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: customTimestamptz('_created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Creator (auto-filled, do not modify)
  createdBy: userProfile("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: customTimestamptz('_updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: userProfile("_updated_by"),
}, (table) => [
  index("idx_tracking_container").using("btree", table.containerId.asc().nullsLast().op("uuid_ops")),
  index("idx_tracking_node").using("btree", table.node.asc().nullsLast().op("text_ops")),
  pgPolicy("service_role_bypass_policy", { as: "permissive", for: "all", to: ["service_role_workspace_aadj6hzyxuykw"], using: sql`true` }),
  pgPolicy("修改全部数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("查看全部数据", { as: "permissive", for: "select", to: ["anon_workspace_aadj6hzyxuykw", "authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("修改本人数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
]);

export const receivingOrders = pgTable("receiving_orders", {
  id: uuid().defaultRandom().notNull(),
  receivingNo: varchar("receiving_no", { length: 255 }).notNull(),
  containerId: uuid("container_id").notNull(),
  warehouseId: uuid("warehouse_id").notNull(),
  status: varchar({ length: 255 }).default('pending'),
  receivedAt: customTimestamptz('received_at'),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: customTimestamptz('_created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Creator (auto-filled, do not modify)
  createdBy: userProfile("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: customTimestamptz('_updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: userProfile("_updated_by"),
}, (table) => [
  index("idx_receiving_container").using("btree", table.containerId.asc().nullsLast().op("uuid_ops")),
  uniqueIndex("idx_receiving_order_no").using("btree", table.receivingNo.asc().nullsLast().op("text_ops")),
  index("idx_receiving_status").using("btree", table.status.asc().nullsLast().op("text_ops")),
  pgPolicy("service_role_bypass_policy", { as: "permissive", for: "all", to: ["service_role_workspace_aadj6hzyxuykw"], using: sql`true` }),
  pgPolicy("修改全部数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("查看全部数据", { as: "permissive", for: "select", to: ["anon_workspace_aadj6hzyxuykw", "authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("修改本人数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
]);

export const receivingOrderItems = pgTable("receiving_order_items", {
  id: uuid().defaultRandom().notNull(),
  receivingOrderId: uuid("receiving_order_id").notNull(),
  containerItemId: uuid("container_item_id").notNull(),
  skuId: uuid("sku_id").notNull(),
  expectedQty: integer("expected_qty").default(0),
  receivedQty: integer("received_qty").default(0),
  differenceQty: integer("difference_qty").default(0),
  differenceReason: text("difference_reason"),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: customTimestamptz('_created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Creator (auto-filled, do not modify)
  createdBy: userProfile("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: customTimestamptz('_updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: userProfile("_updated_by"),
}, (table) => [
  index("idx_receiving_item_order").using("btree", table.receivingOrderId.asc().nullsLast().op("uuid_ops")),
  index("idx_receiving_item_sku").using("btree", table.skuId.asc().nullsLast().op("uuid_ops")),
  pgPolicy("service_role_bypass_policy", { as: "permissive", for: "all", to: ["service_role_workspace_aadj6hzyxuykw"], using: sql`true` }),
  pgPolicy("修改全部数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("查看全部数据", { as: "permissive", for: "select", to: ["anon_workspace_aadj6hzyxuykw", "authenticated_workspace_aadj6hzyxuykw"] }),
  pgPolicy("修改本人数据", { as: "permissive", for: "all", to: ["authenticated_workspace_aadj6hzyxuykw"] }),
]);

// table aliases
export const allocationOrderItemsTable = allocationOrderItems;
export const allocationOrdersTable = allocationOrders;
export const containerItemsTable = containerItems;
export const containersTable = containers;
export const factoriesTable = factories;
export const forecastResultsTable = forecastResults;
export const inventoryBalancesTable = inventoryBalances;
export const inventoryHealthSnapshotsTable = inventoryHealthSnapshots;
export const inventoryTransactionsTable = inventoryTransactions;
export const logisticsBookingsTable = logisticsBookings;
export const logisticsTrackingEventsTable = logisticsTrackingEvents;
export const planningOrderItemsTable = planningOrderItems;
export const planningOrdersTable = planningOrders;
export const platformSkuMappingsTable = platformSkuMappings;
export const purchaseBatchItemsTable = purchaseBatchItems;
export const purchaseBatchesTable = purchaseBatches;
export const purchaseOrderItemsTable = purchaseOrderItems;
export const purchaseOrdersTable = purchaseOrders;
export const receivingOrderItemsTable = receivingOrderItems;
export const receivingOrdersTable = receivingOrders;
export const salesRecordsTable = salesRecords;
export const skuFactoryBindingsTable = skuFactoryBindings;
export const skusTable = skus;
export const spuProductsTable = spuProducts;
export const warehousesTable = warehouses;
