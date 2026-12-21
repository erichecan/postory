import type { Metadata } from "next";
import "./proposal.css";

export const metadata: Metadata = {
  title: "SKINA × HArmonyCa｜2027 内容提案",
  description: "SKINA × HArmonyCa 2027 新年内容提案：六页原版提案在线阅览。",
};

const pages = [
  ["提案总览", "从一篇样稿，看见持续策划能力"],
  ["小红书样稿与竞品分析", "新年愿望与面诊决策两篇中文内容样稿"],
  ["Instagram 样稿", "品牌认知与产品考虑两篇英文内容样稿"],
  ["行业理解", "先分清困扰，再讨论项目类别"],
  ["数据理解", "数据提示两种内容任务：激发需求与给出确定答案"],
  ["持续策划", "下个月怎么做：四篇内容连接兴趣与咨询"],
];

export default function SkinaHarmonycaProposal() {
  return (
    <main className="sh-reader">
      <nav className="sh-reader-nav" aria-label="提案页面导航">
        <a className="sh-reader-brand" href="#page-01">SKINA × HARMONYCA</a>
        <div className="sh-reader-pages">
          {pages.map(([name], i) => <a key={name} href={`#page-${String(i + 1).padStart(2, "0")}`}><span>{String(i + 1).padStart(2, "0")}</span>{name}</a>)}
        </div>
      </nav>
      <div className="sh-reader-content">
        <header className="sh-reader-intro">
          <p>2027 · 内容提案</p>
          <h1>从一篇样稿，看见持续策划能力</h1>
          <span>原提案六页在线阅览</span>
        </header>
        <div className="sh-pages">
          {pages.map(([name, description], i) => {
            const number = String(i + 1).padStart(2, "0");
            return <figure className="sh-page" id={`page-${number}`} key={name}>
              <figcaption><span>{number} / 06</span><b>{name}</b></figcaption>
              <img src={`/resources/skina-harmonyca-pages/page-${number}.jpg`} alt={`SKINA × HArmonyCa 内容提案第 ${i + 1} 页：${description}`} width="1400" height="990" />
            </figure>;
          })}
        </div>
        <footer className="sh-reader-footer">
          <div><b>延伸资料</b><a href="/resources/HarmonyCa美神针-小红书搜索统计分析-2026-12-18.html" target="_blank" rel="noreferrer">HArmonyCa 小红书搜索统计分析 ↗</a><a href="/resources/运营手法全图-六盘91种-通用版.html" target="_blank" rel="noreferrer">运营全景图：六盘 91 种手法 ↗</a></div>
          <a className="sh-back-top" href="#page-01">回到顶部 ↑</a>
        </footer>
      </div>
    </main>
  );
}
