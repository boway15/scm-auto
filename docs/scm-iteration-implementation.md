# 智能供应链需求迭代实施说明

## 1. 页面地图（目标信息架构）

## 导入与治理
- `/imports/center` 导入中心（新）
- `/imports` Excel 导入中心（保留旧原型页）

## 计划决策
- `/forecast/sales-data`
- `/inventory/alerts`
- `/planning/recommendations`

## 执行跟进
- `/purchase/orders`
- `/logistics/overview` 物流总览（新）
- `/logistics/bookings`
- `/logistics/tracking`
- `/logistics/receiving`

## 智能与角色
- `/ai/suggestions` AI 提示中心（新）
- `/workbench/management` 管理层工作台（新）
- `/workbench/data-ops` 数据运营工作台（新）
- `/workbench/pmc` PMC 工作台（新）
- `/workbench/purchase` 采购工作台（新）
- `/workbench/logistics` 物流工作台（新）

## 看板
- `/dashboards/pmc`
- `/dashboards/purchase`
- `/dashboards/logistics`
- `/dashboards/executive`

## 2. 导入优先数据对象

新数据对象定义在 `client/src/lib/scm-ops-data.ts`。

### 2.1 导入与错误
- `ImportBatch`
- `ImportError`

### 2.2 业务数据
- `InventorySnapshot`
- `SalesRecord`
- `ReplenishmentSuggestion`

### 2.3 物流数据（SKU x 柜次 x 仓库）
- `ContainerBooking`
- `ContainerNodeEvent`
- `ContainerSkuDetail`
- `ReceivingConfirmation`
- `EtaSnapshot`

### 2.4 智能建议
- `AiSuggestion`

### 2.5 角色工作台
- `RoleKey`
- `roleWorkbench`

## 3. 导入模板字段清单（P0）

## 模板：库存快照
- snapshotDate
- sku
- warehouse
- onHand
- inTransit
- inProduction

## 模板：销量记录
- date
- platform
- platformSku
- internalSku
- warehouse
- qty

## 模板：订舱
- containerNo
- carrier
- originPort
- destinationPort
- destinationWarehouse
- etd
- promisedEta

## 模板：节点
- containerNo
- node
- nodeAt
- source
- abnormal

## 模板：柜次明细
- containerNo
- sku
- warehouse
- expectedQty
- expectedCbm

## 模板：入仓确认
- containerNo
- sku
- warehouse
- expectedQty
- receivedQty
- confirmedAt

## 4. 角色工作台设计

## 管理层
- 关注跨模块风险、采纳率、物流异常
- 核心动作：周会决策、资源调配

## 数据运营
- 关注导入错误、映射补齐、质量评分
- 核心动作：修复错误后重传

## PMC
- 关注红黄灯 SKU、补货建议、最晚下单日
- 核心动作：确认/调整补货建议

## 采购
- 关注付款、排产、交付延期风险
- 核心动作：催办高风险采购单

## 物流
- 关注延误、ETA 偏差、节点缺失、入仓差异
- 核心动作：节点更新、异常复核

## 5. 物流 P0 细化

## 页面与能力
- 物流总览：三大 KPI + 风险提示
- 订舱管理：基础运输计划
- 节点跟踪：节点时间与异常标记
- ETA 监控：预测与偏差分析
- 入仓确认：应收/实收差异确认

## 指标口径
- 延误率：延误柜次 / 到港柜次
- 入仓及时率：SLA 48h 内确认 / 应确认
- ETA 准确率：±2 天命中率 + MAE

## 权限边界
- AI 建议仅提示，不自动更新业务状态
- 所有处理动作由人工执行并留痕

## 6. 三轮实施切片与验收

## 迭代 1：需求与结构对齐
- 目标：PRD v1.1、页面地图、数据对象、路由接入
- 验收：新路由可访问，核心文档可评审

## 迭代 2：前端原型增强
- 目标：导入中心、AI提示中心、角色工作台、物流总览
- 验收：页面数据可联动展示，角色入口可切换

## 迭代 3：处理闭环与指标验收
- 目标：建议状态、说明字段、KPI口径展示
- 验收：可展示 pending/accepted/adjusted/ignored 处理状态，物流 KPI 可复核

## 7. 运维相关指令（Windows + Docker Desktop）

以下命令默认在项目根目录 `d:\Docker\project\scm-auto` 执行，终端使用 PowerShell。

## 环境准备
- 安装依赖：`npm install`
- Node 版本检查：`node -v`（建议 >= 22）
- npm 版本检查：`npm -v`（建议 >= 10）

## 本地开发（前端）
- 启动前端开发服务：`npm run dev:client`
- 指定监听地址（局域网访问）：`npm run dev:client -- --host 0.0.0.0`
- 常见访问地址：`http://localhost:5173`

## Docker 联调（推荐给运维/演示环境）
- 启动容器：`docker compose up -d --build`
- 查看容器状态：`docker compose ps`
- 查看实时日志：`docker compose logs -f client`
- 重启服务：`docker compose restart client`
- 停止并清理：`docker compose down`
- 进入容器：`docker compose exec client sh`
- 清理未使用镜像/缓存：`docker system prune -f`

## 质量校验（发布前必跑）
- 前端构建检查：`npm run build:client`
- TypeScript 检查：`npm run type:check:client`
- 代码规范检查：`npm run lint`
- 单元测试：`npm run test`

## Windows 兼容说明
- `npm run dev` 与 `npm run build` 内部依赖 `./scripts/*.sh`，在原生 Windows 下不建议直接使用。
- Windows 本地请优先使用：`npm run dev:client`、`npm run build:client`、`npm run type:check:client`。
- 若需完整执行 Shell 脚本链路，请在 WSL2 或容器内执行。

## 运行态巡检
- 检查 5173 端口占用（PowerShell）：`Get-NetTCPConnection -LocalPort 5173 -ErrorAction SilentlyContinue`
- 快速探活（PowerShell）：`Invoke-WebRequest http://localhost:5173 -UseBasicParsing`
- 查看 Node 进程（PowerShell）：`Get-Process node`

## 常见运维场景处理
- 依赖异常（锁文件冲突/安装失败）：
  1. 删除 `node_modules`
  2. 执行 `npm install`
- 热更新不生效（Docker）：
  1. `docker compose down`
  2. `docker compose up -d --build`
- Docker 无法启动（Windows）：
  1. 确认 Docker Desktop 已启动且为 Linux 容器模式
  2. 执行 `docker version` 和 `docker compose version` 检查可用性
  3. 重启 Docker Desktop 后再执行 `docker compose up -d --build`
- 子路径部署资源 404：
  1. 检查 `CLIENT_BASE_PATH` 是否正确配置
  2. 确认 public 资源引用均拼接 `process.env.CLIENT_BASE_PATH`
