import type { Metadata } from "next";
import LowSeasonLanding from "./page-client";

const heroImage = "/activities/slow-day-0.webp";

export const metadata: Metadata = {
  title: "低谷填平 · 把最空那天做成活动日 | Postory",
  description:
    "把你店里最淡的那天定成固定活动日——比如「疯狂星期四」。客人扫码领优惠、留电话，临近活动日我们发短信提醒他回来，再用 Facebook 广告把附近的新客也带进来。",
  openGraph: {
    title: "低谷填平 · 把最空那天做成活动日 | Postory",
    description:
      "把一周最空的那天，做成客人记得住的固定活动日。",
    images: [heroImage],
  },
};

export default function LowSeasonPage() {
  return <LowSeasonLanding />;
}
