import Image from "next/image";
import { Closing, email, Frame, Section, Steps } from "./shared";
import styles from "./pages.module.css";

const included = [
  ["免费搭建网站", "报名后提交店资料，我们会前为你的店免费搭建业务介绍型网站，现场打开就能用。"],
  ["如何利用社交媒体获客", "现场聊聊如何利用 Instagram、Facebook、小红书、TikTok 和 YouTube 展示服务、回答顾客常见问题，让附近的潜在客人认识你的店。"],
  ["如何用 AI 降本增效", "从顾客常问的问题、日常文案和重复工作入手，聊聊 AI 可以怎样帮小店节省时间、提高做事效率。"],
];
const platforms = [
  ["Instagram", "instagram.svg"],
  ["Facebook", "facebook.svg"],
  ["小红书", "xiaohongshu.svg"],
  ["TikTok", "tiktok.svg"],
  ["YouTube", "youtube.svg"],
] as const;
const steps = [
  ["留报名意向", "发邮件、加微信或 WhatsApp 留个意向。告诉我们你的店在哪、做什么。"],
  ["确认日期后付款", "日期确定后，我们邮件通知你。确认参加后再付款。"],
  ["提交店资料", "店名、地址、营业时间、服务和价格、几张照片。会前我们把业务介绍型网站搭好。"],
  ["现场打开你的网站", "聚会现场一起打开网站核对内容，有需要就当场调整。"],
] as const;
const boundaries = [
  ["不卖课", "现场不卖课程、不卖加盟、不拉人头。聊的就是客人从哪来、店怎么在网上被看见。"],
  ["不逼单", "聚会结束不搞限时优惠、不围着你签约。想继续合作的，回家发邮件慢慢谈。"],
  ["不收你的账号密码", "搭建业务介绍型网站只需要店铺资料和你提供的内容，不需要社交媒体、邮箱或其他平台的账号密码。"],
];
const interest = email("线下聚会报名意向");

export function Meetup() {
  return <Frame>
    <section className={styles.meetupHero}><div className={`${styles.container} ${styles.heroGrid}`}>
      <div className={`${styles.heroCopy} ${styles.meetupTitle}`}>
        <p className={styles.pill}>多伦多本地小老板 · 线下聚会</p>
        <h1>跟老板坐下来聊聊<em>客人从哪来</em></h1>
        <p>小店老板最缺的不是道理，是同行怎么做、客人到底从哪来。我们办小场聚会：人不多，聊具体的，顺便把你的店在网上安个家。</p>
        <div className={styles.actions}><a className={styles.primary} href={interest}>我要参加</a></div>
      </div>
      <div className={styles.ticket}>
        <div className={styles.ticketMain}><p className={styles.eyebrow}>门票</p><strong><span>CA</span><bdi>$30</bdi></strong><p>免费搭建网站 · 社交媒体获客 · AI 降本增效</p></div>
        <div className={styles.ticketStub}><Image src="/brand/postory-wordmark-v2.png" alt="PoStory" width={959} height={258} unoptimized /><b>线下聚会</b><span>我要参加</span></div>
      </div>
    </div></section>
    <Section eyebrow="门票" title="$30，换三样东西">
      <div className={`${styles.evidence} ${styles.ticketDetails}`}>
        <div className={styles.ticketPrice}><strong>$30</strong><p>每人 30 加元。确认日期并决定参加后付款。</p></div>
        <div className={styles.rows}>{included.map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p>{title === "如何利用社交媒体获客" && <ul className={styles.platforms} aria-label="社交媒体平台">{platforms.map(([platform, icon]) => <li key={platform}><span>{platform}</span><Image src={`/brand/social-platforms/${icon}`} alt="" width={28} height={28} unoptimized /></li>)}</ul>}</article>)}</div>
      </div>
    </Section>
    <Section eyebrow="怎么参加" title="四步，先留意向" className={styles.meetupProcess}><Steps items={steps} /></Section>
    <Section eyebrow="先说清" title="三件不做的事"><div className={styles.rows}>{boundaries.map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div></Section>
    <Closing title="日期定了，先通知留了意向的人" copy="发邮件说说你的店在哪、做什么，也可以加微信或 WhatsApp 留下意向。日期和场地确定后，我们会通知你；你确认参加，再付款。" primary={["我要参加", interest]} />
  </Frame>;
}
