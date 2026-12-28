import Image from "next/image";
import { Closing, email, Frame, Section, Steps } from "./shared";
import styles from "./pages.module.css";

const roles = [
  ["SEO", "自然搜索里找到你", "把网站和 Google 商家资料做扎实，让客人搜行业或服务时能看到你的店。见效需要时间，排名建立后可以持续带来自然访问。"],
  ["SEM", "花钱买搜索曝光", "客人在 Google 搜关键词时，让你的广告出现在搜索结果前面。按点击付费，适合新店、搬新址或旺季需要尽快获得访问时使用。"],
  ["GEO", "让生成式 AI 提到你", "整理清楚店铺、服务和可信来源，让 ChatGPT、Gemini 等生成式 AI 在回答相关问题时能理解并引用你的店。"],
  ["AEO", "让问题直接得到你的答案", "把常见问题和服务信息写成清楚、准确、结构化的答案，争取出现在搜索摘要、AI Overview 和语音问答等答案位置。"],
];
const prices = [
  { name: "SEO", price: "$599/月", description: "持续优化网站和商家资料，目标是核心词进自然结果前两页。每月月报看每个词排第几，不承诺名次，承诺过程看得见。", kind: "单项服务" },
  { name: "GEO", price: "$1,899 一次性", description: "把店信息、服务、问答整理成 AI 愿意引用的结构。做完交付清单，以后你自己维护或按次找我们更新。", kind: "单项服务" },
  { name: "SEO+SEM 全包 · 入门", price: "$899/月", description: "含广告预算。一个价全包：广告保现在、SEO 保以后，月报看每个词的位置。适合点击便宜的行业，如美甲、按摩、餐饮。", kind: "全包可选" },
  { name: "SEO+SEM 全包 · 成长", price: "$1,399/月", description: "含广告预算。服务线多、搜索量大的店用这一档，广告和 SEO 一起推。", kind: "全包可选" },
  { name: "SEO+SEM 全包 · 扩展", price: "$2,299/月", description: "含广告预算。点击贵的行业（屋顶、水暖、牙科这类）从这一档起，先查点击价再签，不让你倒贴。", kind: "全包可选" },
] as const;
const reports = [
  ["每个词排第几", "核心词这个月在 Google 排第几、上个月第几，涨了跌了，一眼看清。"],
  ["广告钱花在哪", "花了多少、带来多少次点击、哪些词最贵，逐项列明，不给你一团总数。"],
  ["下个月做什么", "停掉哪个词、加哪个词、页面改什么，写清再做，不先斩后奏。"],
] as const;

export function Seo() {
  return <Frame>
    <section className={styles.hero}><div className={`${styles.container} ${styles.heroGrid} ${styles.seoHeroGrid}`}>
      <div className={`${styles.heroCopy} ${styles.seoTitle}`}>
        <p className={styles.pill}>SEO · SEM · GEO · AEO</p>
        <h1>客人在 Google<br />搜你这一行，<br /><mark>先搜到你</mark></h1>
        <p>客人找店，先搜再点。搜不到你，就去点同行了。这一页把 SEO、SEM、GEO、AEO 四件事说清，再看哪种方式适合你的店。</p>
        <ul className={styles.searchLines}>
          <li><strong>SEM</strong> 搜索广告，保现在——今天投，今天有人看见</li>
          <li><strong>SEO</strong> 自然排名，保以后——<mark><strong>$599/月</strong></mark></li>
          <li><strong>GEO</strong> 让 AI 回答时提到你——<mark><strong>$1,899</strong></mark> 一次性</li>
          <li><strong>AEO</strong> 让搜索和问答服务直接给出你的答案</li>
        </ul>
        <div className={styles.actions}><a className={styles.primary} href="#pricing">看价格表</a><a className={styles.textLink} href="/samples">先看样品 →</a></div>
      </div>
      <figure className={styles.seoHeroArt}>
        <Image src="/assets/agency-home/seo-search-analytics-realistic-2026.png" alt="写实的 Google 搜索页面，显示搜索框、Sponsored 广告结果和 Google Ads 点击转化分析面板" width={1536} height={1024} sizes="(max-width: 768px) 100vw, 48vw" priority />
        <figcaption className={styles.note}>搜索、广告与数据分析示意，不代表真实排名或结果。</figcaption>
      </figure>
    </div></section>
    <Section eyebrow="搜索与 AI 获客" title="先说清四件事">
      <figure className={styles.seoMethodsArt}>
        <Image src="/assets/agency-home/seo-sem-geo-aeo-framework.png" alt="SEO、SEM、GEO、AEO 四种获客方式：自然搜索、付费搜索广告、生成式 AI 推荐和直接答案" width={1536} height={1024} sizes="(max-width: 768px) 100vw, 100vw" />
      </figure>
      <div className={styles.cards}>{roles.map(([name, title, copy]) => <article key={name}><strong>{name}</strong><h3>{title}</h3><p>{copy}</p></article>)}</div>
      <p className={`${styles.sectionNote} ${styles.seoMethodNote}`}>先看客人从哪里找答案，再决定怎么做：SEO 做自然搜索，SEM 买即时曝光，GEO 争取被生成式 AI 引用，AEO 把店的信息整理成搜索与问答服务能直接采用的答案。</p>
    </Section>
    <Section id="pricing" eyebrow="价格表" title="明码标价，全包可选">
      <div className={styles.seoPricingWrap}>
        <table className={styles.seoPricing}>
          <thead><tr><th scope="col">项目</th><th scope="col">价格</th><th scope="col">说明</th></tr></thead>
          <tbody>{prices.map(({ name, price, description, kind }) => <tr key={name}>
            <th scope="row"><span className={kind === "全包可选" ? styles.seoPriceBundle : styles.seoPriceType}>{kind}</span><strong>{name}</strong></th>
            <td><strong className={styles.seoPriceValue}>{price}</strong></td>
            <td>{description}</td>
          </tr>)}</tbody>
        </table>
      </div>
      <p className={`${styles.note} ${styles.seoPricingNote}`}>注：以上为加币价格，HST 另计。广告费是代收代付，月报里逐项列明花在哪。广告账号开在你名下，数据是你的。</p>
    </Section>
    <Section eyebrow="花了钱，看得见" title="每月一份月报，只看三件事">
      <figure className={styles.reportVisual}>
        <Image src="/assets/agency-home/seo-monthly-report-realistic-2026.png" alt="写实月报界面：左侧展示关键词排名变化，中间展示广告花费、点击和转化趋势，右侧列出下个月的优化计划" width={1536} height={1024} sizes="(max-width: 768px) 100vw, 100vw" />
        <figcaption>月报界面示意，屏幕中的日期、数字和店铺信息均为演示内容。</figcaption>
      </figure>
      <Steps items={reports} />
    </Section>
    <Closing title="先说说你的店在哪、做什么" copy="发邮件告诉我们行业和区域，我们回你：你的客人主要搜什么词、大概要花多少、适不适合做。" primary={["咨询详情", email("想做搜索 - 我的店")]} />
  </Frame>;
}
