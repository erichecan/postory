import type { Metadata } from "next";
import "./proposal.css";

export const metadata: Metadata = {
  title: "SKINA × HArmonyCa｜2027 内容提案",
  description: "从一篇样稿，看见持续策划能力。SKINA × HArmonyCa 2027 新年内容提案。",
};

const chapters = [
  { n: "01", title: "样稿能力", text: "展示内容成品与写法依据" },
  { n: "02", title: "行业理解", text: "看懂注射项目类别与消费者问题" },
  { n: "03", title: "数据理解", text: "从小红书样本提炼标题规律" },
  { n: "04", title: "持续策划", text: "把节点与决策问题转成选题日历" },
];

const categories = [
  ["CATEGORY 01", "神经调节剂", "动态纹 / 表情动作", "从表情动作与纹路关系切入；具体评估与方案由专业人员判断。"],
  ["CATEGORY 02", "玻尿酸填充", "凹陷 / 局部轮廓", "帮助读者描述目标与部位；不能仅凭线上内容决定产品与方案。"],
  ["CATEGORY 03", "生物刺激 / 混合型", "支撑感 / 渐进变化", "解释类别、预期与适配；不把类别特点写成个人效果保证。"],
  ["CATEGORY 04", "Skin Booster / 水光", "干燥 / 肤质与水润感", "区分肤质目标与轮廓目标；产品和护理安排由临床团队确认。"],
];

const weeks = [
  ["第 1 周", "小红书 · 场景拉新", "想拍照更上镜？得先让轮廓更有支撑感", "真人合照 / 咨询场景封面 + 4–5 张轮播；不做效果承诺。"],
  ["第 2 周", "Instagram · 品牌与咨询", "What you want to keep matters, too.", "现场咨询短 Reel；讲客人目标与医生如何听取诉求，不冒充顾客证言。"],
  ["第 3 周", "小红书 · 决策回答", "别只问价格：轮廓面诊这 4 个问题更关键", "轮播拆解费用含项、替代选择、适配评估、恢复安排；不编报价。"],
  ["第 4 周", "Instagram · 产品解释", "Immediate support. Gradual collagen stimulation.", "英文 carousel 用消费者语言解释双重作用；并说明哪些问题要在面诊确认。"],
];

function Header({ label = "SKINA / HARMONYCA / NEW YEAR CONTENT PROPOSAL" }: { label?: string }) {
  return <div className="sh-brand"><span />{label}</div>;
}

export default function SkinaHarmonycaProposal() {
  return (
    <main className="sh-proposal">
      <section className="sh-cover">
        <Header />
        <div className="sh-cover-copy">
          <p className="sh-kicker">2027　·　内容提案</p>
          <h1>从一篇样稿，<br />看见持续策划能力</h1>
          <p className="sh-lead">这份提案用四个章节说明：内容怎样从消费者场景出发，怎样建立在行业理解上，怎样由平台数据校准，以及怎样继续生成后续选题。</p>
        </div>
        <div className="sh-chapter-grid">{chapters.map((c) => <article className="sh-chapter" key={c.n}><span>{c.n}</span><h2>{c.title}</h2><p>{c.text}</p></article>)}</div>
        <nav className="sh-resource-nav" aria-label="提案参考资料">
          <span>参考资料</span>
          <a href="/resources/HarmonyCa美神针-小红书搜索统计分析-2026-12-18.html" target="_blank" rel="noreferrer">HArmonyCa 小红书搜索统计分析 ↗</a>
          <a href="/resources/运营手法全图-六盘91种-通用版.html" target="_blank" rel="noreferrer">运营全景图：六盘 91 种手法 ↗</a>
        </nav>
        <div className="sh-callout">核心逻辑：先从消费者正在经历的场景和问题出发，再决定产品信息如何承接。</div>
        <footer><span>SKINA × HARMONYCA</span><span>提案审阅版　·　2026.12</span></footer>
      </section>

      <section className="sh-section sh-samples">
        <Header label="SKINA / HARMONYCA / SAMPLE CHAPTER" />
        <div className="sh-section-heading"><span>01 / 样稿能力</span><h2>先让内容回答一个真实问题</h2><p>两篇样稿上下排列｜中文内容 + English content</p></div>
        <div className="sh-sample-layout">
          <div className="sh-sample-list">
            <article className="sh-sample"><div className="sh-phone"><div className="sh-phone-top">◉　SKINA　　⋯</div><div className="sh-phone-photo sh-photo-one"><span>想拍照更上镜？<br />轮廓需要有支撑感</span></div><small>新年愿望｜拍照场景 + 轮廓诉求</small></div><div><span className="sh-tag">A　新年愿望｜拍照场景 + 轮廓诉求</span><label>标题｜17字</label><h3>想拍照更上镜？得先让轮廓更有支撑感</h3><label>正文</label><p>今年的新年愿望：合照里更喜欢镜头中的自己。想要的轮廓更有支撑感，不是先选项目，而是先想清楚自己希望看到什么样的变化。你今年最想实现的愿望是什么？</p><label>Hashtags</label><p className="sh-hashtags">#新年愿望 #拍照更上镜 #轮廓感<br />#合照瞬间 #变美愿望</p></div></article>
            <article className="sh-sample"><div className="sh-phone"><div className="sh-phone-top">◉　SKINA　　⋯</div><div className="sh-phone-photo sh-photo-two"><span>别只问价格：<br />轮廓面诊这4个问题更关键</span></div><small>面诊决策｜价格反差 + 可带走的问题清单</small></div><div><span className="sh-tag">B　面诊决策｜价格反差 + 可带走的问题清单</span><label>标题｜18字</label><h3>别只问价格：轮廓面诊这 4 个问题更关键</h3><label>正文</label><p>面诊时，除了价格，这 4 个问题也要问：<br />1. 方案针对我想改善的什么目标？<br />2. 有哪些替代方案，各有什么风险和恢复期？<br />3. 需要几次、总费用包含什么？<br />4. 后续护理、复诊和异常情况怎么处理？</p><label>Hashtags</label><p className="sh-hashtags">#面诊准备 #医美功课 #轮廓管理<br />#价格透明 #做功课</p></div></article>
          </div>
          <aside className="sh-why"><h3>为什么这样写</h3><p><b>A 从熟悉的拍照场景开始。</b><br />把“上镜”与“轮廓支撑感”连起来，标题用“得先”形成明确判断，开头直接邀请读者一个可回答的问题。</p><p><b>B 不停在“多少钱”。</b><br />把消费决策拆成目标、替代选择、费用、后续护理四个可讨论的问题，点开能带走什么。</p><div className="sh-data-note"><b>竞品标题模式｜搜索样本</b><p>· 后果 + 对比：打错若干 / 483赞<br />· 风险自查：不好取 / 409赞 / 122评<br />· 反常识问句：钝针不控量 / 402赞</p><hr /><b>搜索样本校准</b><p>43张卡片，中位数点赞 14；22/43 条 ≥20 赞。前 5 条占样本总赞数约 65%。</p></div><small>来源：HArmonyCa 相关小红书搜索结果样本，2026-12-18。样本仅供内容观察，不代表平台整体表现。</small></aside>
        </div>
        <p className="sh-footnote">本章节展示写作逻辑与样稿形式；互动数据为公开搜索样本，不构成效果承诺。</p>
      </section>

      <section className="sh-section">
        <Header />
        <div className="sh-section-heading"><span>02 / 行业理解</span><h2>先分清困扰，再讨论项目类别</h2><p>注射类项目不是同一种服务的不同品牌名。内容先对应消费者的困扰，再用准确、克制的信息解释选项。</p></div>
        <div className="sh-category-grid">{categories.map(([eyebrow,title,sub,body]) => <article className="sh-category" key={eyebrow}><small>{eyebrow}</small><h3>{title}</h3><b>{sub}</b><p>{body}</p></article>)}</div>
        <div className="sh-product"><strong>HArmonyCa</strong><p>放在混合型注射框架中理解：公开产品信息描述其结合透明质酸与轻基磷灰石钙。先呈现消费者的目标与问题，再由合资格专业人员评估是否适合；成分不能替代个体评估。</p></div>
        <h3 className="sh-subhead">消费者的判断顺序</h3><div className="sh-steps">{[["01 目标","我具体希望改善什么？"],["02 选择","有哪些类别或替代方案？"],["03 适配","面诊会评估哪些因素？"],["04 过程","恢复、护理与随访如何安排？"],["05 费用","总费用包含什么？"]].map(([a,b])=><article key={a}><b>{a}</b><p>{b}</p></article>)}</div>
        <p className="sh-footnote">行业知识在提案中的作用：辨别消费者问题、项目类别、选择边界与临床问题，而不是替产品做效果承诺。所有具体产品描述以加拿大现行资料及 Skina 临床审核为准。</p>
      </section>

      <section className="sh-section">
        <Header />
        <div className="sh-section-heading"><span>03 / 数据理解</span><h2>数据提示两种内容任务：激发需求 + 给出确定答案</h2><p>HArmonyCa 相关小红书搜索快照：43 张结果卡片，深读 12 篇代表笔记（2026-12-18）。搜索问题和高互动笔记共同呈现消费者的两类内容需求。</p></div>
        <div className="sh-data-layout"><div><div className="sh-stats">{[["43","搜索结果卡片"],["12","代表笔记深读"],["14","点赞中位数"],["65%","前 5 条卡片样本总点赞约比"]].map(([n,t])=><article key={t}><strong>{n}</strong><span>{t}</span></article>)}</div><div className="sh-bars"><h3>标题类型（人工归类约数）</h3>{[["个人记录 / 求助",26],["警告 / 避坑",23],["具体提问",19],["打法 / 部位",17],["对比 / 框架",15]].map(([t,v])=><div className="sh-bar" key={t}><span>{t}</span><i><em style={{width:`${v}%`}} /></i><b>{v}%</b></div>)}</div></div><div className="sh-examples"><h3>高互动例子：拆表达结构，不借用医疗结论</h3>{[["打错若干！少女针 / 美神针，快速扫盲","483 赞　·　357 藏　·　21 评｜对比 + 数字化理解"],["Caca 别乱打 不好取的","409 赞　·　194 藏　·　122 评｜风险具体化 + 争议点"],["钝针≠不控量？这篇 JAMA 研究到底说了啥","402 赞　·　235 藏　·　31 评｜反常识提问 + 专业解释"]].map(([h,d])=><article key={h}><b>{h}</b><p>{d}</p></article>)}</div></div>
        <div className="sh-callout">把数据转成内容：A 先激发愿望——把“外轮廓提升效果”转成新年合照、拍照更上镜的生活场景；B 再给确定答案——围绕“价格多少”“能不能打、适合谁”等决策问题，给面诊前的 4 个问题。两篇分别承担需求与回答两种任务。</div>
        <p className="sh-footnote">样本边界：排序受账号与地域影响；互动是浏览时快照；部分高赞内容并非 HArmonyCa 专篇。数据说明样本中的需求与互动表达，不等于全平台平均表现，也不代表具体内容可承诺的点击或转化。</p>
      </section>

      <section className="sh-section sh-last">
        <Header />
        <div className="sh-section-heading"><span>04 / 持续策划</span><h2>下个月怎么做：4 篇内容，先把兴趣和咨询问题接起来</h2><p>建议先用一个月、每个平台各 2 篇试运行。每篇围绕一个真实问题；Skina 只需集中拍一次、逐篇快速核事实。</p></div>
        <div className="sh-week-grid">{weeks.map(([week,platform,title,desc])=><article className="sh-week" key={week}><header><small>{week}</small><b>{platform}</b></header><h3>{title}</h3><p>{desc}</p>{week === "第 4 周" && <a className="sh-resource-link" href="/resources/运营手法全图-六盘91种-通用版.html" target="_blank" rel="noreferrer">查看运营全景图：六盘 91 种手法 ↗</a>}<small className="sh-deliver">交付：1 篇 / 1 平台</small></article>)}</div>
        <p className="sh-footnote">发布前由 Skina 确认现行产品资料、医疗表述、出镜同意与预约入口。若需出现价格或疗程时长，先提供可核实的官方口径；没有确认的信息不写成承诺。</p>
        <footer><span>SKINA × HARMONYCA</span><span>内容策略提案 · 2027</span></footer>
      </section>
    </main>
  );
}
