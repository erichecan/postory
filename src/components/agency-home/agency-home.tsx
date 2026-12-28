import Image from "next/image";
import { Logo } from "@/components/brand/logo";
import { HomeHeader } from "./home-header";
import styles from "./agency-home.module.css";

const email = "mailto:eric@postory.ca";
const homeEmail = `${email}?subject=${encodeURIComponent("想了解一下 Postory 的服务")}`;

const links = [
  { label: "网站建设", href: "/website" },
  { label: "SEO·SEM·GEO", href: "/seo" },
  { label: "社媒代运营", href: "/social" },
  { label: "线下聚会", href: "/meetup" },
  { label: "样品", href: "/samples" },
];

const samples = [
  { slug: "emerald", title: "Emerald Skin Lab", description: "新开的店，专长一目了然，刷到的人几秒就看懂。", tone: styles.pink },
  { slug: "bellebeaute", title: "BelleBeauté MedSpa", description: "搬了新址，先让老客人和附近的人都知道新地址。", tone: styles.orange },
  { slug: "sonia", title: "Sonia Cosmetic Clinic", description: "三十年经验加一个明码的入门项目，客人不用猜价。", tone: styles.navy },
];

const services = [
  {
    number: "01", title: "网站建设", href: "/website", tone: styles.navy,
    description: "客人点进来，几秒看懂你做什么、在哪、多少钱。",
    items: ["一页站、品牌官网、创意落地页", "预约、电商、在线课程也能做", "价格写在页面上，不等咨询才说"],
  },
  {
    number: "02", title: "SEO · SEM · GEO", href: "/seo", tone: styles.orange,
    description: "客人在 Google 搜你这一行，先搜到你。",
    items: ["搜索广告保现在，SEO 保以后", "广告账号开在你名下，数据是你的", "每月一份月报，每个词排第几看得见"],
  },
  {
    number: "03", title: "社媒代运营", href: "/social", tone: styles.pink,
    description: "每个月有人替你发，店一直有人看见。",
    items: ["图文和短视频，按月排好发好", "选题从你店里的真实项目和活动来", "先看样品，报价单邮件发你"],
  },
];

const reasons = [
  { title: "价格先写出来", description: "网站和搜索的价格直接写在这一站的页面上，你不用留电话、不用等销售回电，自己就能算这笔账划不划算。" },
  { title: "一件事不用找三家", description: "网站、搜索、社媒本来就是一件事：客人先刷到你、再搜到你、最后点进你的站。分给三家做，三家互相推；我们一家做完，出了问题你只找一个人。" },
  { title: "先看样品，再谈钱", description: "我们不拿客户名单和效果数字说事——样品就在上面，点开看。做成什么样，你自己判断；觉得不行，关掉页面就行，不欠任何人情。" },
];

function SampleImage({ sample, hero = false }: { sample: typeof samples[number]; hero?: boolean }) {
  return (
    <Image
      src={`/assets/agency-home/${sample.slug}-zh.webp`}
      alt={`${sample.title} 社媒样品页截图`}
      width={1280}
      height={1500}
      loading={hero ? "eager" : "lazy"}
      unoptimized
    />
  );
}

export function AgencyHome() {
  return (
    <div className={styles.home} lang="zh-CN">
      <HomeHeader links={links} />
      <main>
        <section className={styles.hero} aria-labelledby="home-title">
          <div className={`${styles.container} ${styles.heroGrid}`}>
            <div className={styles.heroCopy}>
              <p className={`${styles.eyebrow} ${styles.outlinePill}`}>多伦多本地商家 · 网站 / 搜索 / 社媒</p>
              <h1 id="home-title"><span className={styles.titleLine}><span>让附近的人，</span><span>先在网上</span></span>看见<span className={styles.titleAccent}>你的店。</span></h1>
              <p className={styles.intro}>我们帮多伦多和 GTA 的小店做三件事：把网站建好、让客人在 Google 上搜得到你、每个月把社媒发起来。网站、搜索、社媒一家做完，价格写在页面上，不用找三家、不用等销售回电。不用先听推销——先看我们给同行做的样品，觉得对路，再发邮件。</p>
              <div className={styles.actions}>
                <a className={styles.primary} href="/samples">先看样品</a>
                <a className={styles.textLink} href={homeEmail}>邮件聊聊 →</a>
              </div>
            </div>
            <figure className={styles.heroSamples}>
              <div className={styles.stack}>
                {samples.map((sample) => (
                  <a className={styles.stackCard} key={sample.slug} href={`https://postory.ca/${sample.slug}`} target="_blank" rel="noopener noreferrer">
                    <SampleImage sample={sample} hero />
                    <span className={`${styles.badge} ${sample.tone}`}>医美 · 社媒样品</span>
                  </a>
                ))}
              </div>
              <figcaption>样品：同行样品页，点开看全页</figcaption>
            </figure>
          </div>
        </section>

        <section className={styles.section} id="samples" aria-labelledby="home-samples">
          <div className={styles.container}>
            <div className={styles.center} data-reveal>
              <p className={styles.eyebrow}>先看样品，再决定</p>
              <h2 id="home-samples">给跟你一样的店，做出来是这样</h2>
              <p className={styles.sampleIntro}>下面都是真样品，点开就能看全页。它们是提案样例，不是已签客户——我们不拿假案例糊弄人。</p>
            </div>
            <div className={styles.cards}>
              {samples.map((sample) => (
                <div key={sample.slug} data-reveal>
                  <a className={styles.sampleCard} href={`https://postory.ca/${sample.slug}`} target="_blank" rel="noopener noreferrer">
                    <div className={styles.sampleImage}><SampleImage sample={sample} /></div>
                    <div className={styles.sampleHeading}><h3>{sample.title}</h3><span>医美</span></div>
                    <p>{sample.description}</p>
                  </a>
                </div>
              ))}
            </div>
            <div className={styles.sampleAction}><a className={styles.secondary} href="/samples">看全部样品</a></div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="home-services">
          <div className={styles.container}>
            <div className={styles.center} data-reveal>
              <p className={styles.eyebrow}>我们做三件事</p>
              <h2 id="home-services">客人从哪来，一件事说清</h2>
            </div>
            <div className={styles.cards}>
              {services.map((service) => (
                <div key={service.href} data-reveal>
                  <a href={service.href} className={`${styles.serviceCard} ${service.tone}`}>
                    <span className={styles.cardNumber}>{service.number}</span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <ul>{service.items.map((item) => <li key={item}>— {item}</li>)}</ul>
                    <span className={styles.serviceLink}>看这一页 →</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="home-reasons">
          <div className={`${styles.container} ${styles.reasons}`}>
            <div data-reveal>
              <p className={styles.eyebrow}>为什么是我们</p>
              <h2 id="home-reasons">不跟你讲虚的，讲三件具体的</h2>
            </div>
            <div>
              {reasons.map((reason) => (
                <div className={styles.reason} key={reason.title} data-reveal>
                  <h3>{reason.title}</h3>
                  <p>{reason.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.closing} aria-labelledby="home-next">
          <div className={`${styles.container} ${styles.center}`} data-reveal>
            <h2 id="home-next">先看样品，再决定要不要聊</h2>
            <p>看完样品觉得对路，发封邮件告诉我们你的店在哪、做什么、现在客人主要从哪来。我们回你样品和报价，不打电话骚扰你。</p>
            <div className={styles.actions}>
              <a className={styles.primary} href="/samples">看样品</a>
              <a className={styles.secondary} href={homeEmail}>邮件聊聊</a>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerTop}>
            <Logo className={styles.brandLogo} href="/" />
            <nav aria-label="页脚导航">
              {links.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
            </nav>
          </div>
          <div className={styles.footerMeta}>
            <a href={email}>eric@postory.ca</a>
            <span>Toronto, Canada</span>
            <span>本地小商家的网站、搜索与社媒</span>
          </div>
          <p className={styles.copyright}>© 2026 Postory</p>
        </div>
      </footer>
    </div>
  );
}
