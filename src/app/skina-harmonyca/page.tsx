import type { Metadata } from "next";
import Image from "next/image";
import "./proposal.css";

export const metadata: Metadata = {
  title: "SKINA × HArmonyCa｜2027 内容提案",
  description: "从消费者场景、行业理解与小红书样本出发，为 SKINA × HArmonyCa 规划持续内容。",
};

const chapters = [
  ["01", "样稿能力", "展示成品与写法依据"],
  ["02", "行业理解", "从消费者困扰解释项目类别"],
  ["03", "数据理解", "用搜索样本校准选题"],
  ["04", "持续策划", "把决策问题接入月度日历"],
];

const categories = [
  ["CATEGORY 01", "神经调节剂", "动态纹 / 表情动作", "从表情动作与纹路关系切入；具体评估与方案由专业人员判断。"],
  ["CATEGORY 02", "玻尿酸填充", "凹陷 / 局部轮廓", "帮助读者描述目标与部位；不能仅凭线上内容决定产品与方案。"],
  ["CATEGORY 03", "生物刺激 / 混合型", "支撑感 / 渐进变化", "解释类别、预期与适配；不把类别特点写成个人效果保证。"],
  ["CATEGORY 04", "Skin Booster / 水光", "干燥 / 肤质与水润感", "区分肤质目标与轮廓目标；产品和护理安排由临床团队确认。"],
];

const questions = [["01 目标", "我具体希望改善什么？"], ["02 选择", "有哪些类别或替代方案？"], ["03 适配", "面诊会评估哪些因素？"], ["04 过程", "恢复、护理与随访如何安排？"], ["05 费用", "总费用包含什么？"]];

const weeks = [
  ["第 1 周", "小红书 · 场景拉新", "想拍照更上镜？得先让轮廓更有支撑感", "真人合照 / 咨询场景封面 + 4–5 张轮播；不做效果承诺。"],
  ["第 2 周", "Instagram · 品牌与咨询", "What you want to keep matters, too.", "现场咨询短 Reel；讲客人目标与医生如何听取诉求，不冒充顾客证言。"],
  ["第 3 周", "小红书 · 决策回答", "别只问价格：轮廓面诊这 4 个问题更关键", "轮播拆解费用含项、替代选择、适配评估、恢复安排；不编报价。"],
  ["第 4 周", "Instagram · 产品解释", "Immediate support. Gradual collagen stimulation.", "英文 carousel 用消费者语言解释双重作用；并说明哪些问题要在面诊确认。"],
];

const BOOKING_URL = "https://clients.mase.cloud/shopDetail?compId=536782208040894465&custId=SMACC";

function Brand() {
  return <a className="sh-brand" href="#top"><i /> SKINA / HARMONYCA / 2027 CONTENT PROPOSAL</a>;
}

export default function SkinaHarmonycaProposal() {
  return (
    <main className="sh-web" id="top">
      <nav className="sh-nav"><Brand /><div>{chapters.map(([n, title]) => <a key={n} href={`#chapter-${n}`}>{n} <span>{title}</span></a>)}</div></nav>
      <div className="sh-shell">
        <header className="sh-hero">
          <div><p className="sh-eyebrow">2027　·　内容提案</p><h1>从一篇样稿，看见<br />持续策划能力</h1><p className="sh-intro">从消费者场景出发，结合行业理解与平台样本，规划可持续迭代的内容主题。</p></div>
          <aside className="sh-hero-note"><span>CONTENT STRATEGY</span><b>场景 → 判断 → 内容 → 校准</b><p>先理解消费者正在经历什么，再决定产品信息怎样承接。</p></aside>
        </header>
        <div className="sh-chapter-nav">{chapters.map(([n, title, desc]) => <a href={`#chapter-${n}`} key={n}><span>{n}</span><b>{title}</b><small>{desc}</small></a>)}</div>

        <section className="sh-section" id="chapter-01">
          <div className="sh-section-head"><div><span>CHAPTER 01</span><h2>样稿能力｜先回答真实问题</h2></div><p>两平台、四篇样稿：从生活场景进入，再把读者带到可讨论的咨询问题。</p></div>
          <div className="sh-platform-grid">
            <section className="sh-platform-group sh-xhs" aria-labelledby="sh-xhs-title">
              <header className="sh-platform-heading"><div><span className="sh-platform-mark">小红书</span><h3 id="sh-xhs-title">场景共鸣与决策收藏</h3></div><small>REDNOTE · 2 POSTS</small></header>
              <article className="sh-phone-sample">
                <figure className="sh-phone-visual"><Image src="/assets/skina-samples/01_xhs_scene.png" alt="小红书新年合照场景手机样稿：Skina Cosmetic Clinic 北约克地点与中文封面标题" width={1800} height={3680} sizes="220px" loading="eager" fetchPriority="high" unoptimized /></figure>
                <div className="sh-sample-copy"><div className="sh-sample-meta"><b>A</b><span>新年愿望 · 生活场景</span></div><h4>想拍照更上镜？得先让轮廓更有支撑感</h4><dl><div><dt>内容目的</dt><dd>从合照愿望切入，引出读者想保留与想改善的部分。</dd></div></dl><div className="sh-full-caption"><b>完整正文</b><p>新年合照拍了很多张，最后却总觉得镜头里的自己少了点精神？有时我们在意的不是“变成另一张脸”，而是希望轮廓看起来更清晰，整体状态更协调。</p><p>先别急着把问题归结成某个部位需要调整。可以先想想：你喜欢自己现在的哪些特点？拍照时最在意的是哪个角度或表情？希望改善的是轮廓线条、局部凹陷，还是整体的精神感？</p><p>这些答案能帮助你和专业人员更具体地讨论目标、可选方案、风险与恢复安排。适合的选择因人而异，面诊评估后再决定。</p><p>把想保留的也说出来，让咨询从你的真实目标开始。</p></div><div className="sh-post-tags">#新年愿望　#拍照更上镜　#轮廓感</div><p className="sh-concept-note">概念视觉；发布前由 Skina 提供或批准真实素材。</p></div>
              </article>
              <article className="sh-phone-sample">
                <figure className="sh-phone-visual"><Image src="/assets/skina-samples/02_xhs_decision.png" alt="小红书面诊决策手机样稿：咨询场景概念图与四个面诊问题清单封面" width={1800} height={3680} sizes="220px" loading="lazy" unoptimized /></figure>
                <div className="sh-sample-copy"><div className="sh-sample-meta"><b>B</b><span>面诊决策 · 问题清单</span></div><h4>别只问价格：轮廓面诊这 4 个问题更关键</h4><dl><div><dt>内容目的</dt><dd>让读者带着具体问题去咨询，不在线上替个人作决定。</dd></div></dl><div className="sh-full-caption"><b>完整正文</b><p>咨询轮廓项目时，价格当然要问清楚，但它不应该是唯一的问题。面诊时把下面 4 件事聊明白，才更容易判断方案是否适合自己：</p><ol><li><strong>这次方案的目标是什么？</strong>针对我在意的问题，具体希望改善什么？还有哪些替代选择？</li><li><strong>每种选择的风险与恢复安排是什么？</strong>可能出现哪些反应，通常需要怎样护理，什么情况需要尽快联系诊所？</li><li><strong>总费用如何计算？</strong>费用包含哪些项目，是否需要分次进行，后续复诊或护理是否另计？</li><li><strong>做完之后怎样跟进？</strong>复诊安排是什么，效果或感受不符合预期时应该联系谁、怎么处理？</li></ol><p>你也可以直接告诉专业人员自己的预算、顾虑和希望保留的特点。先完成评估，再一起讨论风险、替代方案和费用，不需要在不了解细节时仓促决定。</p></div><div className="sh-post-tags">#面诊准备　#医美功课　#价格透明</div><p className="sh-concept-note">概念视觉；发布前由 Skina 提供或批准真实素材。</p></div>
              </article>
            </section>

            <section className="sh-platform-group sh-instagram" aria-labelledby="sh-instagram-title">
              <header className="sh-platform-heading"><div><span className="sh-platform-mark">Instagram</span><h3 id="sh-instagram-title">机构观点与产品解释</h3></div><small>INSTAGRAM · 2 POSTS</small></header>
              <article className="sh-phone-sample">
                <figure className="sh-phone-visual"><Image src="/assets/skina-samples/03_ig_consult.png" alt="Instagram 咨询理念手机样稿：@skinacosmeticclinic、North York 与自然温暖的咨询场景" width={1800} height={3680} sizes="220px" loading="eager" unoptimized /></figure>
                <div className="sh-sample-copy"><div className="sh-sample-meta"><b>A</b><span>品牌理念 · 咨询场景</span></div><h4>What you want to keep matters, too.</h4><p className="sh-account">@skinacosmeticclinic <span>· North York</span></p><dl><div><dt>内容目的</dt><dd>表达 Skina 的咨询方式：先理解客人想改变什么、想保留什么。</dd></div></dl><div className="sh-full-caption"><b>Full caption</b><p>Good consultation begins with a conversation, not a preset answer.</p><p>We want to understand what you hope to change — and what you want to keep. Your features, concerns, questions and comfort with different options all belong in that conversation.</p><p>At Skina Cosmetic Clinic in North York, a qualified clinician can assess your goals, explain suitable options and discuss their risks, limitations and aftercare. No single approach is right for everyone, and you can take the time you need to make an informed decision.</p><p>What matters to you is where we begin.</p></div><a className="sh-book-link" href={BOOKING_URL} target="_blank" rel="noreferrer">Book a consultation ↗</a><p className="sh-concept-note">咨询场景为概念视觉，不代表真实患者。</p></div>
              </article>
              <article className="sh-phone-sample">
                <figure className="sh-phone-visual"><Image src="/assets/skina-samples/04_ig_harmonyca.png" alt="Instagram HArmonyCa 手机样稿：@skinacosmeticclinic、North York 与产品咨询场景" width={1800} height={3680} sizes="220px" loading="lazy" unoptimized /></figure>
                <div className="sh-sample-copy"><div className="sh-sample-meta"><b>B</b><span>产品解释 · 咨询引导</span></div><h4>Immediate support. Gradual collagen stimulation.</h4><p className="sh-account">@skinacosmeticclinic <span>· North York</span></p><div className="sh-full-caption"><b>Full caption</b><p>“Immediate support. Gradual collagen stimulation.” What could that mean for you?</p><p>It describes two different ideas: support that may be noticeable sooner, and a collagen response that develops over time. Your experience, timing and suitability can vary, so this phrase should never be treated as a personal result or a guarantee.</p><p>In a consultation, ask your clinician:</p><ol><li>What changes might be realistic for my goals, and when could I expect to assess them?</li><li>How long may the result last, and what factors can affect that?</li><li>Can this product be dissolved? What does that involve, and what are its limitations?</li><li>What alternatives could I consider, and why might one be more suitable for me?</li></ol><p>A clinician can review your health history, explain the known risks and help you decide whether this option is appropriate. Learn first; decide when you feel ready.</p></div><a className="sh-book-link" href={BOOKING_URL} target="_blank" rel="noreferrer">Book a consultation ↗</a><p className="sh-concept-note">产品表述待临床审核；咨询场景为概念视觉。</p></div>
              </article>
            </section>
          </div>
          <aside className="sh-editor-note"><b>内容审核</b><span>演示人物不是患者或疗效案例</span><span>所有医疗表述由 Skina 临床团队确认后发布</span></aside>
        </section>

        <section className="sh-section" id="chapter-02">
          <div className="sh-section-head"><div><span>CHAPTER 02</span><h2>行业理解｜先分清困扰，再讨论项目</h2></div><p>注射类项目不是同一种服务的不同品牌名。内容先对应消费者困扰，再解释选择与适配问题。</p></div>
          <div className="sh-category-grid">{categories.map(([eyebrow, title, sub, body]) => <article key={eyebrow}><span>{eyebrow}</span><h3>{title}</h3><b>{sub}</b><p>{body}</p></article>)}</div>
          <div className="sh-product"><div><span>本次样稿主产品</span><strong>HArmonyCa</strong></div><p>放在混合型注射框架中理解：公开产品信息描述其结合透明质酸与羟基磷灰石钙。先呈现消费者目标与问题，再由合资格专业人员评估是否适合；成分不能替代个体评估。</p></div>
          <h3 className="sh-mini-heading">消费者的判断顺序</h3><div className="sh-question-grid">{questions.map(([title, text]) => <article key={title}><b>{title}</b><p>{text}</p></article>)}</div>
          <p className="sh-caveat">行业知识在提案中的作用：辨别消费者问题、项目类别、选择边界与临床问题，而不是替产品做效果承诺。所有具体产品描述以加拿大现行资料及 Skina 临床审核为准。</p>
        </section>

        <section className="sh-section" id="chapter-03">
          <div className="sh-section-head"><div><span>CHAPTER 03</span><h2>数据理解｜激发需求 + 给出确定答案</h2></div><p>HArmonyCa 相关小红书搜索快照：43 张结果卡片，深读 12 篇代表笔记（2026-12-18）。</p></div>
          <div className="sh-data-layout"><div><div className="sh-stat-grid">{[["43", "搜索结果卡片"], ["12", "代表笔记深读"], ["14", "点赞中位数"], ["65%", "前 5 条卡片样本总点赞占比"]].map(([value, label]) => <article key={label}><b>{value}</b><span>{label}</span></article>)}</div><div className="sh-bars"><h3>标题类型（人工归类约数）</h3>{[["个人记录 / 求助", 26], ["警告 / 避坑", 23], ["具体提问", 19], ["打法 / 部位", 17], ["对比 / 框架", 15]].map(([label, value]) => <div className="sh-bar" key={label}><span>{label}</span><i><em style={{ width: `${value}%` }} /></i><b>{value}%</b></div>)}</div></div>
            <div className="sh-highlights"><h3>高互动标题｜拆表达结构，不借用医疗结论</h3><article><b>打错老十岁！少女针 / 美神针，快速扫盲</b><span>483 赞 · 357 藏 · 21 评</span></article><article><b>Caca 别乱打，不好取的</b><span>409 赞 · 194 藏 · 122 评</span></article><article><b>钝针≠不栓塞？这篇 JAMA 研究到底说了啥</b><span>402 赞 · 235 藏 · 31 评</span></article><p>样本提示：消费需求集中在风险理解、类别对比与适配判断。点赞快照不代表全平台表现，也不证明内容带来转化。</p></div>
          </div>
          <div className="sh-insight"><b>内容任务 A</b><span>激发愿望：把“外轮廓提升”转成新年合照、拍照更上镜的生活场景。</span><b>内容任务 B</b><span>回答决策：围绕“价格多少、适合谁”等问题，给出面诊前可带走的问题清单。</span></div>
          <a className="sh-context-link" href="/resources/HarmonyCa美神针-小红书搜索统计分析-2026-12-18.html" target="_blank" rel="noreferrer"><span>配套调研 · 2026-12-18</span><b>查看 HarmonyCa 小红书搜索统计分析</b><i>包含 43 条样本分布、标题类型、封面观察与选题建议 ↗</i></a>
          <p className="sh-caveat">样本边界：排序受账号与地域影响；互动为浏览时快照；部分高赞内容并非 HArmonyCa 专篇。22/43 条点赞低于 20。样本不能代表平台平均表现。</p>
        </section>

        <section className="sh-section" id="chapter-04">
          <div className="sh-section-head"><div><span>CHAPTER 04</span><h2>持续策划｜四篇内容连接兴趣与咨询</h2></div><p>建议先用一个月、每个平台各两篇试运行。每篇围绕一个真实问题；Skina 集中拍一次、逐篇快速核事实。</p></div>
          <div className="sh-calendar">{weeks.map(([week, platform, title, desc], index) => <article key={week}><header><span>{week}</span><b>{platform}</b></header><div className="sh-calendar-body"><span className="sh-calendar-index">0{index + 1}</span><h3>{title}</h3><p>{desc}</p><small>交付：1 篇 / 1 平台</small>{index === 3 && <a className="sh-context-link sh-playbook-link" href="/resources/运营手法全图-六盘91种-通用版.html" target="_blank" rel="noreferrer"><span>策划参考</span><b>查看运营全景图：六盘 91 种手法 ↗</b><i>用于延伸选题与运营动作设计</i></a>}</div></article>)}</div>
          <p className="sh-caveat">发布前由 Skina 确认现行产品资料、医疗表述、出镜同意与预约入口。若需出现价格或疗程时长，先提供可核实的官方口径；没有确认的信息不写成承诺。</p>
        </section>
        <footer className="sh-footer"><Brand /><span>提案审阅版 · 2026.12</span><a href="#top">返回顶部 ↑</a></footer>
      </div>
    </main>
  );
}
