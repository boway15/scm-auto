import { createFileRoute } from "@tanstack/react-router";
import { MvpDataPage } from "../components/MvpPages";

export const Route = createFileRoute("/planning/orders")({
  head: () => ({
    meta: [
      { title: "planning · orders | BG大家具系统" },
      { name: "description", content: "BG大家具跨境电商系统业务页面。" },
      { property: "og:title", content: "planning · orders | BG大家具系统" },
      { property: "og:description", content: "BG大家具跨境电商系统业务页面。" },
    ],
  }),
  component: Page,
});

function Page() {
  return <MvpDataPage pageKey="/planning/orders" />;
}
