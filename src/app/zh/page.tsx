import type { Metadata } from "next";
import { OfficialHomePage } from "@/components/visual/official-pages";

export const metadata: Metadata = {
  title: "Postory｜多伦多本地小商家的网站、搜索与社媒",
  description: "Postory 为多伦多和 GTA 的本地商家提供网站建设、搜索推广和社交媒体内容。查看不同行业的网站设计样品。",
  alternates: { canonical: "https://postory.ca/zh" },
};

export default function Page() {
  return <OfficialHomePage chinese />;
}
