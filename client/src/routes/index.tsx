import { createFileRoute } from "@tanstack/react-router";
import { HomeDashboard } from "../components/MvpPages";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BG大家具跨境电商系统" },
      {
        name: "description",
        content: "库存预警、PMC计划、采购、调拨组柜和物流入仓的业务管理工作台。",
      },
      { property: "og:title", content: "BG大家具跨境电商系统" },
      { property: "og:description", content: "打通大家具跨境补货核心闭环的业务系统。" },
    ],
  }),
  component: HomeDashboard,
});
