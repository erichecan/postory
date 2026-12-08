import type { VerticalSlug } from "@/lib/verticals/config";

type GoalArtwork = { image: string; note: string };

const ARTWORK: Partial<Record<VerticalSlug, Record<string, GoalArtwork>>> = {
  accounting: {
    consult: { image: "/demo/vertical-goal-photos/05-accounting-office-02.webp", note: "示意摄影：会计师与小企业客户交流" },
    service: { image: "/demo/vertical-goal-photos/05-accounting-office-03.webp", note: "示意摄影：共同查看资料" },
    taxseason: { image: "/demo/vertical-goal-photos/05-accounting-office-04.webp", note: "示意摄影：计算器与办公资料" },
    credibility: { image: "/demo/vertical-goal-photos/05-accounting-office-05.webp", note: "示意摄影：商务会谈" },
    business: { image: "/demo/vertical-goal-photos/05-accounting-office-06.webp", note: "示意摄影：会计事务所工作空间" },
    retention: { image: "/demo/vertical-goal-photos/05-accounting-office-01.webp", note: "示意摄影：会计事务所外观" },
  },
  fitness: {
    trial: { image: "/demo/vertical-goal-photos/04-fitness-studio-02.webp", note: "示意摄影：教练指导体验训练" },
    members: { image: "/demo/vertical-goal-photos/04-fitness-studio-06.webp", note: "示意摄影：健身工作室" },
    schedule: { image: "/demo/vertical-goal-photos/04-fitness-studio-03.webp", note: "示意摄影：小组课程" },
    renew: { image: "/demo/vertical-goal-photos/04-fitness-studio-05.webp", note: "示意摄影：力量训练细节" },
    coaches: { image: "/demo/vertical-goal-photos/04-fitness-studio-02.webp", note: "示意摄影：教练指导训练" },
    community: { image: "/demo/vertical-goal-photos/04-fitness-studio-03.webp", note: "示意摄影：小组训练氛围" },
  },
  retail: {
    featured: { image: "/demo/vertical-goal-photos/22-retail-boutique-04.webp", note: "示意摄影：商品陈列细节" },
    bundles: { image: "/demo/vertical-goal-photos/22-retail-boutique-02.webp", note: "示意摄影：店员整理商品" },
    new: { image: "/demo/vertical-goal-photos/22-retail-boutique-05.webp", note: "示意摄影：门店收银台" },
    visit: { image: "/demo/vertical-goal-photos/22-retail-boutique-03.webp", note: "示意摄影：顾客浏览门店" },
    stock: { image: "/demo/vertical-goal-photos/22-retail-boutique-06.webp", note: "示意摄影：零售门店空间" },
    return: { image: "/demo/vertical-goal-photos/22-retail-boutique-01.webp", note: "示意摄影：精品店橱窗" },
  },
};

export function getVerticalGoalArtwork(vertical: VerticalSlug, goalId: string): GoalArtwork | undefined {
  return ARTWORK[vertical]?.[goalId];
}
