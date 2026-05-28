import { createFileRoute } from "@tanstack/react-router";
import { MvpDataPage } from "../components/MvpPages";

export const Route = createFileRoute("/forecast/sales-data")({
  head: () => ({
    meta: [
      { title: "forecast · sales-data | BG大家具系统" },
      { name: "description", content: "BG大家具跨境电商系统业务页面。" },
      { property: "og:title", content: "forecast · sales-data | BG大家具系统" },
      { property: "og:description", content: "BG大家具跨境电商系统业务页面。" },
    ],
  }),
  component: Page,
});

function Page() {
  return <MvpDataPage pageKey="/forecast/sales-data" />;
}
