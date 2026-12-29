"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowRight,
  BellRing,
  CalendarDays,
  Check,
  ChevronDown,
  CircleDollarSign,
  ClipboardList,
  MapPin,
  Menu,
  MessageSquareText,
  QrCode,
  Store,
  UsersRound,
  X,
} from "lucide-react";
import "./low-season.css";

type Language = "zh" | "en";
type ShopType = "hotpot" | "japanese" | "dining" | "bbq";
type FieldErrors = Partial<Record<"store" | "type" | "day" | "phone" | "consent", string>>;

const translations = {
  zh: {
    nav: ["怎么运作", "短信示例", "常见问题"],
    navCta: "拿我的活动方案",
    heroEyebrow: "多伦多餐饮 · 低峰日活动",
    heroPink: "最空",
    heroBody:
      "把你店里最淡的那天定成固定活动日——比如「疯狂星期四」。客人扫码领优惠、留电话，临近活动日周三，提醒老客他回来，再用 Facebook 广告把附近的新客也带进来。你定日子和优惠。没有名单，就从第一桌扫码开始。",
    heroCta: "拿我的低峰活动方案",
    heroSecondary: "先看怎么运作",
    heroTrust: "不保证效果 · 不绑长期合约 · 名单归你所有",
    messageCard: "老街火锅",
    messagePreview: "周四疯狂日：到店送招牌小酥肉…",
    activityBadge: "周四 · 活动日",
    sections: ["老板的账", "怎么运作", "看得见的变化", "短信示例", "先说清", "常见问题", "下一步"],
    painTitle: "周四晚上六点，菜备好了，客人呢？",
    pains: [
      ["人手排好了，桌子还空着", "服务员照样排班，食材照样备，房租水电一天不少。少坐几桌，能用来摊这些开销的钱就少了。"],
      ["上次说好吃，怎么没再来？", "吃过一次觉得不错的客人，没有提醒，下次想起来可能已经是两个月后。名单不在你手里，客人就不算你的。"],
      ["广告有人赞，今晚谁来吃？", "点赞看不出谁会来。把地点、日期和优惠放在一起，月底再看多少人领券、多少桌到店核销。"],
    ],
    painClose: "低谷不用填满整周。先把最空那天，变成一个客人记得住的日子。",
    processTitle: "拿周四举例，看看客人怎么回来",
    process: [
      ["定一天，选一道菜", "选最空那天，定一个简单优惠：送小菜、第二份半价、指定菜品特价都行。你只决定这两件事。"],
      ["结账前，扫码领券", "桌上放二维码牌，客人扫码领下个活动日的优惠，留电话并勾选同意接收提醒。名单实时进你的表。"],
      ["周三，提醒老客", "临近活动日，我们替你发短信提醒名单上的客人回来。每条带店名、活动和退订方式，说停就停。"],
      ["附近新客也能看到", "同一活动再投一轮附近人群的 Facebook 广告，让没来过的人也知道你周四有活动。"],
    ],
    youProvideTitle: "你提供",
    youProvide: "① 最空哪天　② 一个优惠　③ 现有客人名单（如果有，须注明来源）",
    weDoTitle: "我们替你做",
    weDo: "活动页和二维码牌 · 名单收集与整理 · 短信发送（合规）· Facebook 广告投放 · 每月一份数：名单多少、发了几次、领券多少",
    qrText: "扫码领周四优惠",
    qrSmall: "示意 · 扫码留电话",
    adLabel: "广告示意",
    adTitle: "周四疯狂日 · 老街火锅",
    adButton: "查看活动",
    trafficTitle: "低谷抬起来，周末不用更挤。",
    trafficNow: "现在",
    trafficAfter: "活动跑起来后",
    weekdays: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
    trafficNote: "示意图，不是效果承诺。活动只抬最空那天，不改变你周末的生意。",
    trafficBullets: ["活动日固定，客人形成习惯", "优惠只在低峰日用，不稀释周末利润", "每周记下核销桌数，月底对照平常的周四"],
    smsTitle: "客人收到的，就是这样一条。",
    storeTypes: ["火锅", "日餐", "正餐", "烧烤"],
    sms: {
      hotpot: "【老街火锅】周四疯狂日：到店送招牌小酥肉一份，凭此短信核销。订位回 T。退订回 STOP",
      japanese: "【Sakura 日料】周二寿司日：指定卷物第二份半价，凭此短信核销。订位回 T。退订回 STOP",
      dining: "【阿婆家常菜】周三家庭日：三菜一汤套餐 $39.99，凭此短信核销。订位回 T。退订回 STOP",
      bbq: "【炭火烧烤】周四串串夜：指定串品买十送二，凭此短信核销。订位回 T。退订回 STOP",
    },
    smsFoot: "每月最多发 4 次，只在活动日前发。客人回 STOP，立刻停发，永不再发。",
    compliance: "合规发送：只给勾选同意的客人发；你提供的名单须注明来源和最近消费时间，说不清来源的名单我们不发，先扫码重新攒。",
    fitTitle: "适合这样的店，不适合的我们直说。",
    fitGood: "勾选你店里符合的情况",
    fitGoodItems: ["一周有一两天明显比周末空", "客单价能撑起一个小优惠", "愿意在桌上放二维码牌", "想把老客名单攥在自己手里"],
    fitBad: "先别做，如果",
    fitBadItems: ["每天都排队（恭喜，不需要）", "只想投一次广告就爆满", "不愿意给任何优惠", "名单来源说不清，又不愿扫码重攒"],
    faqTitle: "老板最常问的四句。",
    faqs: [
      ["效果能保证吗？", "不能，谁保证谁在骗你。我们承诺的是过程和可核对的数：活动页上线、名单多少、短信发了几次、领券和订位多少。第一个月就是付费测试，看数决定要不要继续。"],
      ["为什么不能先免费试？", "因为短信和广告费是真金白银先花出去的。免费试的，最后都靠别处找补回来。我们明码标价，你看数决定去留，不绑长期合约。"],
      ["我自己发短信、自己投广告不行吗？", "当然行，工具都公开。难的是每周坚持：选日子、做活动、收名单、合规发送、看数调整。你忙店里，我们替你操作，你只看每月那份数。"],
      ["名单归谁？客人会不会被骚扰？", "名单归你，随时可导出带走。每月最多 4 条，只在活动日前发，每条带退订；客人回 STOP 立刻停发。我们不拿你的名单给任何人。"],
    ],
    contactTitle: "告诉我们你店最空哪天，方案我们来写。",
    storeLabel: "店名",
    storePlaceholder: "例如：老街火锅",
    typeLabel: "店型",
    typePlaceholder: "选择店型",
    typeOptions: ["火锅", "日餐", "正餐", "烧烤", "其他餐饮"],
    dayLabel: "最空哪天",
    dayPlaceholder: "选择星期",
    phoneLabel: "你的电话",
    phonePlaceholder: "方便联系你的电话号码",
    consent: "我同意 Postory 就此事联系我。",
    submit: "拿我的低峰活动方案",
    altEmail: "不想填表？直接发邮件：",
    emailHint: "写上店名和最空哪天就行。",
    success: "还差一步，请在邮箱里发送申请。",
    mailNote: "邮件客户端会打开一封已填写内容的草稿，请发送邮件完成提交。",
    errors: { store: "请填写店名。", type: "请选择店型。", day: "请选择最空的星期。", phone: "请输入有效电话号码。", consent: "请先同意我们就此事联系你。" },
    footerBrand: "Postory · 多伦多本地实体店营销",
    footerNote: "本页不承诺进店人数或营业额；活动效果因店而异。",
  },
  en: {
    nav: ["How it works", "Text example", "FAQ"],
    navCta: "Get my slow-day plan",
    heroEyebrow: "Toronto restaurants · Slow-day events",
    heroPink: "emptiest",
    heroBody:
      "Pick your slowest day and make it a fixed weekly event — like a Crazy Thursday. Guests scan a QR code, leave their number, and get a text reminder before event day, while Facebook ads bring in nearby new faces. Choose the day and offer. Start with QR sign-ups if you have no list.",
    heroCta: "Get my slow-day plan",
    heroSecondary: "See how it works",
    heroTrust: "No guaranteed results · No long-term contract · Your list stays yours",
    messageCard: "Old Street Hot Pot",
    messagePreview: "Crazy Thursday: Get our signature…",
    activityBadge: "Thursday · Event day",
    sections: ["The owner’s math", "How it works", "See the difference", "Text example", "A clear fit", "FAQ", "Next step"],
    painTitle: "Thursday, 6 pm. Dinner is ready. Where are the guests?",
    pains: [
      ["Empty tables still cost money", "Staff are still scheduled, ingredients are still prepped, and rent and utilities still come due. Every empty table on a slow day leaves fixed costs uncovered."],
      ["Regulars don’t stop coming. They forget.", "A guest can enjoy one visit and still forget to come back for two months if no one reminds them. Without a list you own, they are hard to reach again."],
      ["Ads run, but who sees them?", "Broad ads reach people ten kilometres away who were not planning to go out today. Slow-day ads should reach nearby people who want to eat out this week."],
    ],
    painClose: "You don’t need to fill the whole week. Start by making your emptiest day a day guests remember.",
    processTitle: "How Thursday brings guests back.",
    process: [
      ["Choose the event", "Pick your emptiest day and one simple offer: a side dish, half off the second item, or a special price on a selected dish. You decide those two things."],
      ["Guests scan and leave a number", "Put a QR sign on the table. Guests scan to claim an offer for the next event day, leave their number, and consent to reminders. The list goes into your sheet."],
      ["We send the reminder", "Before event day, we text the guests on your list and invite them back. Each message names your shop and offer and includes an opt-out. Stop means stop."],
      ["Facebook ads reach new guests", "We run the same event to a nearby Facebook audience, so people who have not visited yet can hear about your Thursday event."],
    ],
    youProvideTitle: "You provide",
    youProvide: "① Your slowest day　② One offer　③ Your existing guest list, if you have one, with its source noted",
    weDoTitle: "We handle",
    weDo: "Event page and QR sign · List collection and organization · Compliant text messages · Facebook ad placement · A monthly count: list size, messages sent, and coupons redeemed",
    qrText: "Scan for Thursday’s offer",
    qrSmall: "Illustration · Scan and join",
    adLabel: "AD MOCKUP",
    adTitle: "Crazy Thursday · Old Street Hot Pot",
    adButton: "View event",
    trafficTitle: "Lift the slow day. Leave the weekend alone.",
    trafficNow: "Now",
    trafficAfter: "With the event",
    weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    trafficNote: "Illustrative chart, not a promise of results. The event lifts the slowest day without changing your weekend business.",
    trafficBullets: ["A regular event day becomes a habit", "Offers run on slow days, protecting weekend margins", "Compare redemptions and covers with a typical Thursday"],
    smsTitle: "This is what your guests receive.",
    storeTypes: ["Hot pot", "Japanese", "Dining", "BBQ"],
    sms: {
      hotpot: "[Old Street Hot Pot] Crazy Thursday: Get one signature crispy pork side with your visit. Show this text to redeem. Reply T to book. Reply STOP to unsubscribe.",
      japanese: "[Sakura Japanese] Sushi Tuesday: Get the second selected roll half off. Show this text to redeem. Reply T to book. Reply STOP to unsubscribe.",
      dining: "[Auntie’s Kitchen] Family Wednesday: Three dishes and soup for $39.99. Show this text to redeem. Reply T to book. Reply STOP to unsubscribe.",
      bbq: "[Charcoal BBQ] Skewer Thursday: Buy ten selected skewers, get two more. Show this text to redeem. Reply T to book. Reply STOP to unsubscribe.",
    },
    smsFoot: "At most 4 messages per month, sent only before event day. If a guest replies STOP, messages stop immediately and never resume.",
    compliance: "Consent-based messaging: we only text guests who opted in. Lists you provide must include the source and most recent purchase date. If the source is unclear, we won’t send to that list; we’ll rebuild it through QR sign-ups.",
    fitTitle: "A fit for some shops. We’ll tell you when it isn’t.",
    fitGood: "Check what applies to you",
    fitGoodItems: ["One or two weekdays are clearly quieter than the weekend", "Your average ticket can support a small offer", "You are willing to put a QR sign on tables", "You want to own your regular guest list"],
    fitBad: "Not a fit if",
    fitBadItems: ["You have a line every day (congratulations, you don’t need this)", "You expect one ad to fill every table", "You are unwilling to offer anything", "The list source is unclear and you won’t rebuild it with QR sign-ups"],
    faqTitle: "Four questions owners ask most.",
    faqs: [
      ["Can you guarantee results?", "No. Anyone who does is misleading you. We commit to the process and numbers you can check: the event page going live, list size, messages sent, coupons redeemed, and bookings. Month one is a paid test; review the numbers and decide whether to continue."],
      ["Why can’t I try it for free first?", "Because text messages and ads cost real money up front. Free trials usually get paid for somewhere else. We show the numbers so you can decide whether to continue, with no long-term contract."],
      ["Can’t I send texts and run ads myself?", "Of course. The tools are public. The hard part is keeping it going every week: choosing a day, making an offer, collecting the list, sending compliantly, and adjusting based on the numbers. You run the shop; we handle the work and share a monthly report."],
      ["Who owns the list? Will guests be bothered?", "You own the list and can export it any time. We send at most 4 messages per month, only before event day, and every message includes an opt-out. A STOP reply ends messages immediately. We never share your list."],
    ],
    contactTitle: "Tell us your shop’s slowest day. We’ll write the plan.",
    storeLabel: "Shop name",
    storePlaceholder: "For example: Old Street Hot Pot",
    typeLabel: "Restaurant type",
    typePlaceholder: "Choose a type",
    typeOptions: ["Hot pot", "Japanese", "Dining", "BBQ", "Other restaurant"],
    dayLabel: "Slowest day",
    dayPlaceholder: "Choose a day",
    phoneLabel: "Your phone",
    phonePlaceholder: "A number where we can reach you",
    consent: "I agree that Postory may contact me about this request.",
    submit: "Get my slow-day plan",
    altEmail: "Prefer email? Write to",
    emailHint: "Include your shop name and slowest day.",
    success: "One last step: send your email request.",
    mailNote: "Your email app will open a prefilled draft. Send it to complete your request.",
    errors: { store: "Enter your shop name.", type: "Choose a restaurant type.", day: "Choose the slowest day.", phone: "Enter a valid phone number.", consent: "Please agree that we may contact you about this request." },
    footerBrand: "Postory · Local business marketing in Toronto",
    footerNote: "This page does not promise guest counts or revenue. Results vary by business.",
  },
} as const;

const chartNow = [42, 38, 45, 35, 68, 100, 88];
const chartAfter = [42, 38, 45, 72, 68, 100, 88];
const typeKeys: ShopType[] = ["hotpot", "japanese", "dining", "bbq"];
const dayKeys = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const dayLabels = {
  zh: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
  en: dayKeys,
};
const typeFormKeys = ["hotpot", "japanese", "dining", "bbq", "other"] as const;

function SectionHeading({
  id,
  number,
  eyebrow,
  title,
  variant,
}: {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  variant: string;
}) {
  return (
    <div className="ls-section-heading ls-reveal">
      <p className="ls-eyebrow">{eyebrow}</p>
      <h2 id={id} className={`ls-title-pill ${variant}`}>
        <span>{number}</span>{title}
      </h2>
    </div>
  );
}

export default function LowSeasonLanding() {
  const [language, setLanguage] = useState<Language>("zh");
  const [menuOpen, setMenuOpen] = useState(false);
  const [after, setAfter] = useState(false);
  const [shopType, setShopType] = useState<ShopType>("hotpot");
  const [ready,setReady]=useState([false,false,false,false]);
  const [openFaq, setOpenFaq] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const zh = language === "zh";
  const t = translations[language];
  const days = dayLabels[language];

  useEffect(() => {
    const saved = window.localStorage.getItem("postory-low-season-language");
    const languageFrame = saved === "en" || saved === "zh"
      ? window.requestAnimationFrame(() => setLanguage(saved))
      : undefined;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("ls-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.1 },
    );
    document.querySelectorAll(".ls-reveal").forEach((item) => observer.observe(item));
    return () => {
      observer.disconnect();
      if (languageFrame !== undefined) window.cancelAnimationFrame(languageFrame);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
    window.localStorage.setItem("postory-low-season-language", language);
  }, [language]);

  function changeLanguage(next: Language) {
    setLanguage(next);
    setMenuOpen(false);
  }

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const store = String(data.get("store_name") ?? "").trim();
    const type = String(data.get("store_type") ?? "");
    const day = String(data.get("slowest_day") ?? "");
    const phone = String(data.get("phone") ?? "").trim();
    const consent = data.get("consent") === "on";
    const nextErrors: FieldErrors = {};
    if (!store) nextErrors.store = t.errors.store;
    if (!type) nextErrors.type = t.errors.type;
    if (!day) nextErrors.day = t.errors.day;
    if (!/^\+?[\d\s().-]{7,20}$/.test(phone)) nextErrors.phone = t.errors.phone;
    if (!consent) nextErrors.consent = t.errors.consent;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const localizedType = language === "zh"
      ? t.typeOptions[typeFormKeys.indexOf(type as (typeof typeFormKeys)[number])]
      : type === "hotpot" ? "Hot pot" : type === "japanese" ? "Japanese" : type === "dining" ? "Dining" : type === "bbq" ? "BBQ" : "Other restaurant";
    const selectedDay = days[dayKeys.indexOf(day)];
    const subject = language === "zh" ? "低峰日活动方案申请" : "Slow-day event plan request";
    const body = language === "zh"
      ? `店名：${store}\n店型：${localizedType}\n最空哪天：${selectedDay}\n电话：${phone}\n同意联系：是`
      : `Shop name: ${store}\nRestaurant type: ${localizedType}\nSlowest day: ${selectedDay}\nPhone: ${phone}\nContact consent: Yes`;
    const mailto = `mailto:eric@postory.ca?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const mailLink = document.createElement("a");
    mailLink.href = mailto;
    mailLink.target = "_blank";
    mailLink.rel = "noreferrer";
    mailLink.click();
    setSubmitted(true);
  }

  const navLinks = [
    ["#process", t.nav[0]],
    ["#sms", t.nav[1]],
    ["#faq", t.nav[2]],
  ];

  return (
    <div className={`ls-page ${language === "en" ? "ls-en" : "ls-zh"}`}>
      <header className="ls-nav">
        <div className="ls-nav-inner">
          <a href="#top" className="ls-wordmark" aria-label="Postory home"><Image src="/brand/postory-website-logo-480.png" alt="PoStory" width={118} height={32}/></a>
          <nav className="ls-desktop-nav" aria-label={language === "zh" ? "页面导航" : "Page navigation"}>
            {navLinks.map(([href, label]) => <a href={href} key={href}>{label}</a>)}
          </nav>
          <div className="ls-nav-actions">
            <div className="ls-language" aria-label={language === "zh" ? "选择语言" : "Choose language"}>
              <button type="button" onClick={() => changeLanguage("en")} aria-pressed={language === "en"}>EN</button>
              <i aria-hidden="true">|</i>
              <button type="button" onClick={() => changeLanguage("zh")} aria-pressed={language === "zh"}>中文</button>
            </div>
            <a className="ls-button ls-button-nav" href="#contact" data-event="cta_click">{t.navCta}</a>
            <button className="ls-menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {menuOpen && <nav className="ls-mobile-menu" aria-label={language === "zh" ? "页面导航" : "Page navigation"}>
          {navLinks.map(([href, label]) => <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}<ArrowRight size={16}/></a>)}
          <a className="ls-button" href="#contact" data-event="cta_click" onClick={() => setMenuOpen(false)}>{t.navCta}</a>
        </nav>}
      </header>

      <main>
      <section className="ls-hero" id="top">
        <div className="ls-hero-inner">
          <div className="ls-hero-copy ls-reveal">
            <p className="ls-hero-eyebrow">{t.heroEyebrow}</p>
            <h1>{language === "zh" ? <>一周<span className="ls-hero-pink">{t.heroPink}</span>的那天，<br/>做成客人最想来的那天。</> : <>Turn your <em>{t.heroPink}</em> day into the day regulars wait for.</>}</h1>
            <p className="ls-hero-body">{t.heroBody}</p>
            <div className="ls-hero-actions">
              <a className="ls-button" href="#contact" data-event="cta_click">{t.heroCta}<ArrowRight size={18}/></a>
              <a className="ls-button-secondary" href="#process">{t.heroSecondary}<ArrowDown size={17}/></a>
            </div>
            <p className="ls-hero-trust"><Check size={15}/>{t.heroTrust}</p>
          </div>
          <div className="ls-hero-art ls-reveal">
            <div className="ls-hero-photo">
              <Image src="/activities/slow-day-0.webp" alt={language === "zh" ? "多伦多社区餐厅工作日晚间内景，几桌客人在温暖灯光下用餐" : "A Toronto neighborhood restaurant on a quiet weekday evening, with a few tables of diners under warm lights"} fill priority unoptimized />
              <span className="ls-photo-caption">{language === "zh" ? "餐厅示意图 · 非客户实拍" : "Illustrative restaurant photo · Not a client photo"}</span>
            </div>
            <div className="ls-message-float"><span className="ls-float-icon"><MessageSquareText size={19}/></span><div><b>{t.messageCard}</b><p>{t.messagePreview}</p></div></div>
            <div className="ls-event-float"><CalendarDays size={17}/>{t.activityBadge}</div>
          </div>
        </div>
      </section>

      <section className="ls-section ls-paper ls-pain" aria-labelledby="pain-title">
        <div className="ls-container">
          <SectionHeading id="pain-title" number="02" eyebrow={t.sections[0]} title={t.painTitle} variant="ls-pill-outline" />
          <div className="ls-pain-grid">
            {t.pains.map(([title, body], index) => {
              const icons = [<CircleDollarSign key="cost"/>, <UsersRound key="regulars"/>, <MapPin key="ads"/>];
              return <article className="ls-card ls-pain-card ls-reveal" key={title}><div className="ls-scene"><Image fill unoptimized alt="" src={`/activities/slow-day-${index+1}.webp`}/><span>{icons[index]}{(language==="zh"?["18:00 · 前厅","19:00 · 老客","20:00 · 推广"]:["18:00 · Tables","19:00 · Guests","20:00 · Ads"])[index]}</span></div><h3>{title}</h3><p>{body}</p></article>;
            })}
          </div>
          <p className="ls-pain-close ls-reveal">{t.painClose}</p>
        </div>
      </section>

      <section className="ls-section ls-tint" id="process" aria-labelledby="process-title">
        <div className="ls-container">
          <SectionHeading id="process-title" number="03" eyebrow={t.sections[1]} title={t.processTitle} variant="ls-pill-navy" />
          <div className="ls-process-grid">
            {t.process.map(([title, body], index) => {
              return <article className="ls-process-card ls-reveal" key={title}>
                <div className="ls-stage">
                  {index===0 && <div className="ls-calendar"><b>{t.activityBadge}</b><div>{t.weekdays.map((d,i)=><span key={d}>{d}<strong>{i+8}</strong></span>)}</div><small>{zh?"到店送一份小酥肉":"Free crispy pork side"}</small></div>}
                  {index===1 && <div className="ls-sign"><b>{t.qrText}</b><QrCode size={74}/><small>{t.qrSmall}</small></div>}
                  {index===2 && <div className="ls-alert"><BellRing size={22}/><b>{t.messageCard}</b><p>{zh?"明晚来吃火锅？凭短信送小酥肉一份。订位回 T，退订回 STOP":"Free crispy pork tomorrow. Reply T to book, STOP to opt out."}</p></div>}
                  {index===3 && <div className="ls-post"><b>Facebook · {t.adLabel}</b><div><Image fill unoptimized src="/activities/slow-day-4.webp" alt=""/></div>{t.adTitle}</div>}
                </div>
                <div className="ls-step"><strong>0{index+1}</strong>{(zh?["老板决定","店内桌牌","老客短信","同步投放"]:["Your choice","Table sign","Guest text","Nearby ad"])[index]}</div>
                <h3>{title}</h3><p>{body}</p>
              </article>;
            })}
          </div>
          <div className="ls-division-grid ls-reveal">
            <article className="ls-division-card"><h3><Store size={20}/>{t.youProvideTitle}</h3><p>{t.youProvide}</p></article>
            <article className="ls-division-card"><h3><ClipboardList size={20}/>{t.weDoTitle}</h3><p>{t.weDo}</p></article>
          </div>
        </div>
      </section>

      <section className="ls-section ls-paper" aria-labelledby="traffic-title">
        <div className="ls-container">
          <SectionHeading id="traffic-title" number="04" eyebrow={t.sections[2]} title={t.trafficTitle} variant="ls-pill-pink" />
          <div className="ls-traffic-layout ls-reveal">
            <div className="ls-traffic-chart-card">
              <div className="ls-chart-toggle" role="group" aria-label={language === "zh" ? "切换客流示意" : "Switch illustrative traffic chart"}>
                <button type="button" aria-pressed={!after} onClick={() => setAfter(false)}>{t.trafficNow}</button>
                <button type="button" aria-pressed={after} onClick={() => setAfter(true)}>{t.trafficAfter}</button>
              </div>
              <div className="ls-chart" role="img" aria-label={language === "zh" ? `${after ? t.trafficAfter : t.trafficNow}：周一到周日客流示意` : `${after ? t.trafficAfter : t.trafficNow}: illustrative traffic from Monday to Sunday`}>
                {(after ? chartAfter : chartNow).map((value, index) => <div className="ls-chart-day" key={t.weekdays[index]}>
                  <div className="ls-chart-bar-track"><span className={`ls-chart-bar ${index === 3 ? "ls-chart-event-day" : ""}`} style={{ height: `${value}%` }}><b>{value}</b></span></div>
                  <span className={index === 3 ? "ls-chart-day-label ls-chart-day-active" : "ls-chart-day-label"}>{t.weekdays[index]}</span>
                </div>)}
              </div>
              <p className="ls-chart-note">{t.trafficNote}</p>
            </div>
            <ul className="ls-traffic-points">{t.trafficBullets.map((item, index) => <li key={item}><span>0{index + 1}</span><p>{item}</p></li>)}</ul>
          </div>
          <BreakEven zh={zh}/>
        </div>
      </section>

      <section className="ls-section ls-warm" id="sms" aria-labelledby="sms-title">
        <div className="ls-container">
          <SectionHeading id="sms-title" number="05" eyebrow={t.sections[3]} title={t.smsTitle} variant="ls-pill-orange" />
          <div className="ls-sms-layout ls-reveal">
            <div className="ls-sms-copy">
              <div className="ls-scene"><Image fill unoptimized alt="" src="/activities/slow-day-5.webp"/><span>{zh?"换个店型，看短信怎么写":"Pick your restaurant type"}</span></div>
              <div className="ls-type-picker" role="group" aria-label={language === "zh" ? "选择店型" : "Choose restaurant type"}>
                {typeKeys.map((key, index) => <button type="button" key={key} aria-pressed={shopType === key} data-event="store_type_select" onClick={() => setShopType(key)}>{t.storeTypes[index]}</button>)}
              </div>
              <p className="ls-sms-promise"><Check size={18}/>{t.smsFoot}</p>
            </div>
            <div className="ls-phone-shell" aria-live="polite">
              <div className="ls-phone-top"><span/><b>{t.storeTypes[typeKeys.indexOf(shopType)]}</b><span/></div>
              <div className="ls-phone-screen"><div className="ls-phone-time">9:41</div><div className="ls-phone-contact"><span className="ls-contact-avatar">P</span><b>{shopType === "hotpot" ? t.messageCard : t.storeTypes[typeKeys.indexOf(shopType)]}</b></div><p className="ls-sms-bubble">{t.sms[shopType]}</p><small>{language === "zh" ? "短信 · 现在" : "Text message · Now"}</small></div>
              <div className="ls-phone-home"/>
            </div>
          </div>
          <div className="ls-compliance ls-reveal"><Check size={20}/><p>{t.compliance}</p></div>
        </div>
      </section>

      <section className="ls-section ls-paper" aria-labelledby="fit-title">
        <div className="ls-container">
          <SectionHeading id="fit-title" number="06" eyebrow={t.sections[4]} title={t.fitTitle} variant="ls-pill-outline" />
          <div className="ls-fit-grid">
            {[{ title: t.fitGood, list: t.fitGoodItems, good: true }, { title: t.fitBad, list: t.fitBadItems, good: false }].map((group) => <article className={`ls-fit-card ${group.good ? "ls-fit-good" : "ls-fit-not"} ls-reveal`} key={group.title}>
              <h3>{group.good ? <Check size={21}/> : <X size={21}/>} {group.title}</h3>
              <ul>{group.list.map((item,i) => <li key={item}>{group.good ? <label><input type="checkbox" checked={ready[i]} onChange={()=>setReady(prev=>prev.map((v,k)=>k===i?!v:v))}/>{item}</label> : <><X size={17}/><span>{item}</span></>}</li>)}</ul>
              {group.good && <div className="ls-check-result" aria-live="polite">
                <progress max={4} value={ready.filter(Boolean).length}/> {ready.filter(Boolean).length} / 4
                <p>{(zh?["先翻最近四周的账，找出反复空桌的那天。","先算一桌能留多少钱，再定赠品。","先确定客人在哪扫码，谁来提醒。","先想清楚，是否愿意持续维护老客名单。","可以选一天试跑，记录领券、核销和新增桌数。"]:["Compare the last four weeks to find a quiet day.","Check your margin before picking an offer.","Choose a place for the QR sign and who will mention it.","Decide who will keep the guest list up to date.","Try one day and track claims, redemptions and extra tables."])[ready.includes(false)?ready.indexOf(false):4]}</p>
              </div>}
            </article>)}
          </div>
        </div>
      </section>

      <section className="ls-section ls-tint" id="faq" aria-labelledby="faq-title">
        <div className="ls-container ls-faq-container">
          <SectionHeading id="faq-title" number="07" eyebrow={t.sections[5]} title={t.faqTitle} variant="ls-pill-navy" />
          <div className="ls-faq-list ls-reveal">
            {t.faqs.map(([question, answer], index) => <article className={`ls-faq-item ${openFaq === index ? "ls-faq-open" : ""}`} key={question}>
              <h3><button type="button" aria-expanded={openFaq === index} aria-controls={`ls-faq-answer-${index}`} onClick={() => setOpenFaq(openFaq === index ? -1 : index)}><span>{question}</span><ChevronDown size={20}/></button></h3>
              <div id={`ls-faq-answer-${index}`} className="ls-faq-answer" hidden={openFaq !== index}><p>{answer}</p></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="ls-contact" id="contact" aria-labelledby="contact-title">
        <div className="ls-container">
          <SectionHeading id="contact-title" number="08" eyebrow={t.sections[6]} title={t.contactTitle} variant="ls-pill-light" />
          <div className="ls-contact-layout ls-reveal">
            {submitted ? <div className="ls-success-card" role="status"><span><Check size={26}/></span><h3>{t.success}</h3><p>{t.mailNote}</p></div> : <form className="ls-form" onSubmit={submitForm} noValidate>
              <div className="ls-form-grid">
                <label><span>{t.storeLabel} <i>*</i></span><input name="store_name" autoComplete="organization" placeholder={t.storePlaceholder} required aria-invalid={Boolean(errors.store)} aria-describedby={errors.store ? "ls-error-store" : undefined}/>{errors.store && <small id="ls-error-store" className="ls-field-error">{errors.store}</small>}</label>
                <label><span>{t.typeLabel} <i>*</i></span><select name="store_type" defaultValue="" required aria-invalid={Boolean(errors.type)} aria-describedby={errors.type ? "ls-error-type" : undefined}><option value="" disabled>{t.typePlaceholder}</option>{typeFormKeys.map((key, index) => <option value={key} key={key}>{t.typeOptions[index]}</option>)}</select>{errors.type && <small id="ls-error-type" className="ls-field-error">{errors.type}</small>}</label>
                <label><span>{t.dayLabel} <i>*</i></span><select name="slowest_day" defaultValue="" required aria-invalid={Boolean(errors.day)} aria-describedby={errors.day ? "ls-error-day" : undefined}><option value="" disabled>{t.dayPlaceholder}</option>{dayKeys.map((key, index) => <option value={key} key={key}>{days[index]}</option>)}</select>{errors.day && <small id="ls-error-day" className="ls-field-error">{errors.day}</small>}</label>
                <label><span>{t.phoneLabel} <i>*</i></span><input name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder={t.phonePlaceholder} required aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "ls-error-phone" : undefined}/>{errors.phone && <small id="ls-error-phone" className="ls-field-error">{errors.phone}</small>}</label>
              </div>
              <label className="ls-consent"><input type="checkbox" name="consent" required aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? "ls-error-consent" : undefined}/><span>{t.consent} <i>*</i></span></label>
              {errors.consent && <small id="ls-error-consent" className="ls-field-error ls-consent-error">{errors.consent}</small>}
              <button className="ls-button ls-button-submit" type="submit" data-event="form_submit">{t.submit}<ArrowRight size={18}/></button>
            </form>}
            <aside><div className="ls-plan"><ClipboardList/><h3>{zh?"你会拿到一份试跑方案":"Your pilot plan"}</h3>{(zh?["哪天做，送什么，怎么核销","桌牌写什么，短信什么时候发","月底对照哪些数据，再决定是否继续"]:["Day, offer and redemption","Table sign and reminder schedule","Monthly review and next steps"]).map(x=><p key={x}><Check size={17}/>{x}</p>)}</div><p className="ls-email-alt">{t.altEmail} <a href={`mailto:eric@postory.ca?subject=${encodeURIComponent(language === "zh" ? "低峰日活动方案" : "Slow-day event plan")}`}>eric@postory.ca</a>{language === "zh" ? "，" : ". "}{t.emailHint}</p></aside>
          </div>
        </div>
      </section>
      </main>
      <footer className="ls-footer-region"><div className="ls-container"><div className="ls-footer"><a href="#top" className="ls-wordmark ls-wordmark-footer"><Image src="/brand/postory-website-logo-480.png" alt="PoStory" width={118} height={32}/></a><p>{t.footerBrand}</p><small>{t.footerNote}</small><span className="ls-copyright">© {new Date().getFullYear()} Postory</span></div></div></footer>
    </div>
  );
}

function BreakEven({zh}:{zh:boolean}) {
  const [cost,setCost]=useState("120");
  const [margin,setMargin]=useState("30");
  const valid=Number(margin)>0 && cost.trim()!=="" && Number(cost)>=0;
  return <div className="ls-math">
    <div><h3>{zh?"一晚多来几桌才回本？":"How many extra tables cover one night?"}</h3>
    <p>{zh?"填你自己的数。成本包括当晚广告、分摊服务费和原有客人的优惠成本。每桌贡献用实收减去食材、赠品和新增人工。":"Include ads, allocated fees and offers for existing guests. Subtract food, giveaways and extra labour from each new table’s revenue."}</p></div>
    <div className="ls-equation">
    <label>{zh?"当晚成本 CA$":"Costs CA$"}<input type="number" min="0" value={cost} onChange={e=>setCost(e.target.value)}/></label>÷
    <label>{zh?"每桌贡献 CA$":"Per table CA$"}<input type="number" min="0" value={margin} onChange={e=>setMargin(e.target.value)}/></label>=
    <output>{valid?Math.ceil(Number(cost)/Number(margin)):"—"}<small>{zh?"新增桌数":"Extra tables"}</small></output>
    </div><small>{zh?"示例试算，非报价或客流预测。月底用实际新增桌数对照，老客本来就会来的桌数要扣掉。":"Example only, not pricing or a forecast. Exclude tables that would have visited anyway."}</small>
  </div>;
}
