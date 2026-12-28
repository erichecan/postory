import Link from "next/link";
import { ArrowRight, Check, ChevronDown, Globe2, Mail } from "lucide-react";
import type { ReactNode } from "react";
import { PublicFrame } from "./public-pages";
import { Photo, SectionTitle } from "./primitives";
import { LeadTurnstile } from "./lead-turnstile";
import { LeadWizardFields } from "./lead-wizard-fields";
import { randomUUID } from "node:crypto";
import { Logo } from "@/components/brand/logo";
import { WebsiteCarousel } from "./website-carousel";

const samples = [
  { industry: "Nail studios", image: "work-beauty", items: ["Finished set", "Review graphic layout", "Seasonal offer", "Booking reminder"], images: ["/demo/fidelity/nails-template-0.webp", "review", "offer", "/demo/fidelity/nails-template-3.webp"] },
  { industry: "Restaurants", image: "work-restaurant", items: ["Featured dish", "Review graphic", "Special offer", "Reserve a table"] },
  { industry: "Home services", image: "work-contractor", items: ["Project reveal", "Review graphic", "Seasonal service", "Request a quote"] },
];

function Action({ href = "/apply?type=shop", children = "Apply for an experience" }: { href?: string; children?: ReactNode }) {
  return <Link className="ps-button" href={href}>{children}<ArrowRight size={16} /></Link>;
}

const businessLinks = {
  en: [
    ["Website Design", "/website"],
    ["SEO · GEO · SEM", "/seo"],
    ["Social Media", "/social-media"],
    ["Local Meetups", "/meetups"],
  ],
  zh: [
    ["网站建设", "/website"],
    ["SEO · GEO · SEM", "/seo"],
    ["社媒代运营", "/social"],
    ["线下聚会", "/meetup"],
  ],
};

export function BusinessHeader({ chinese = false, service, showLanguage = true }: { chinese?: boolean; service?: OfficialService; showLanguage?: boolean }) {
  const links = chinese ? businessLinks.zh : businessLinks.en;
  const serviceSlug = service === "social" ? "social-media" : service;
  const languageHref = serviceSlug ? (chinese ? `/${serviceSlug}` : `/zh/${serviceSlug}`) : (chinese ? "/" : "/zh");
  return <header className="po-home-nav"><div className="po-home-nav-inner"><Logo href={chinese ? "/zh" : "/"}/><nav aria-label={chinese ? "主导航" : "Main navigation"}>{links.map(([label, href])=><Link href={href} key={href}>{label}</Link>)}</nav><div className="po-home-nav-actions">{service && showLanguage && <Link className="po-language" href={languageHref}>{chinese ? "English" : "中文"}</Link>}</div></div></header>;
}

export function BusinessFooter({ chinese = false, showLanguage = true }: { chinese?: boolean; showLanguage?: boolean }) {
  const columns = chinese ? [
    { title: "关于 Postory", links: [["我们是谁", "/about"], ["适合哪些商家", "/who-we-help"], ["合作流程", "/how-it-works"], ["作品样品", "/#samples"], ["本地聚会", "/zh/meetups"]] },
    { title: "服务与价格", links: [["网站建设", "/website"], ["SEO · GEO · SEM", "/seo"], ["社媒代运营", "/social"], ["服务方案", "/plans"]] },
    { title: "实用指南", links: [["店主合作方式", "/zh/for-shops"], ["代理合作方式", "/for-partners"], ["网站建设", "/website"], ["本地搜索", "/zh/seo"], ["内容运营", "/zh/social-media"]] },
    { title: "免费体验", links: [["业务需求评估", "/assessment"], ["内容日历预览", "/calendar-preview"], ["商家演示", "/demo"], ["餐厅演示", "/demo/restaurant"], ["美甲店演示", "/demo/nails"]] },
    { title: "作品与行业", links: [["全部作品", "/our-work"], ["餐厅", "/our-work/restaurant"], ["美甲工作室", "/our-work/nails"], ["美容行业", "/our-work/beauty"], ["屋顶服务", "/our-work/roofer"], ["承包商", "/our-work/contractor"], ["电工", "/our-work/electrician"]] },
    { title: "联系与支持", links: [["联系 Eric", "mailto:eric@postory.ca"], ["提交业务需求", "/zh/apply"], ["店主申请", "/zh/apply?type=shop"], ["合作伙伴咨询", "/apply?type=partner"], ["隐私政策", "/privacy"], ["使用条款", "/terms"]] },
  ] : [
    { title: "About", links: [["About Postory", "/about"], ["Who we help", "/who-we-help"], ["How it works", "/how-it-works"], ["Selected work", "/#samples"], ["Local meetups", "/meetups"]] },
    { title: "Services & plans", links: [["Website design", "/website"], ["SEO · GEO · SEM", "/seo"], ["Social media", "/social-media"], ["Plans and pricing", "/plans"]] },
    { title: "Guides", links: [["For local shops", "/for-shops"], ["For agency partners", "/for-partners"], ["Website design", "/website"], ["Local search", "/seo"], ["Ongoing content", "/social-media"]] },
    { title: "Free tools", links: [["Business assessment", "/assessment"], ["Calendar preview", "/calendar-preview"], ["Business demo", "/demo"], ["Restaurant demo", "/demo/restaurant"], ["Nail studio demo", "/demo/nails"]] },
    { title: "Work by industry", links: [["All work", "/our-work"], ["Restaurants", "/our-work/restaurant"], ["Nail studios", "/our-work/nails"], ["Beauty", "/our-work/beauty"], ["Roofing", "/our-work/roofer"], ["Contractors", "/our-work/contractor"], ["Electricians", "/our-work/electrician"]] },
    { title: "Support", links: [["Contact Eric", "mailto:eric@postory.ca"], ["Tell us what you need", "/apply"], ["Shop owner inquiry", "/apply?type=shop"], ["Partner inquiry", "/apply?type=partner"], ["Privacy policy", "/privacy"], ["Terms of service", "/terms"]] },
  ];
  return <footer className="po-home-footer po-home-footer--shared">
    <div className="po-footer-main po-footer-main--condensed">
      <div className="po-footer-columns">
        {columns.map((column) => <section className="po-footer-column" key={column.title}>
          <h2>{column.title}</h2>
          <ul>{column.links.map(([label, href]) => <li key={`${label}-${href}`}><Link href={href}>{label}</Link></li>)}</ul>
        </section>)}
      </div>
    </div>
    <div className="po-footer-bottom"><div className="po-footer-bottom-inner">
      <Logo href={chinese ? "/zh" : "/"}/>
      <div className="po-footer-bottom-meta">
        {showLanguage && <Link className="po-footer-language" href={chinese ? "/" : "/zh"}><Globe2 size={17}/>{chinese ? "中文" : "English"}<ChevronDown size={16}/></Link>}
        <p>© {new Date().getFullYear()} PoStory. {chinese ? "保留所有权利。" : "All rights reserved."}</p>
        <div className="po-footer-legal"><Link href="/privacy">{chinese ? "隐私" : "Privacy"}</Link><span aria-hidden="true">·</span><Link href="/terms">{chinese ? "条款" : "Terms"}</Link><span aria-hidden="true">·</span><a href="mailto:eric@postory.ca">eric@postory.ca</a></div>
      </div>
    </div></div>
  </footer>;
}

export function OfficialHomePage({ chinese = false }: { chinese?: boolean }) {
  const copy = chinese ? {
    sampleCta: "现在咨询", eyebrow: "多伦多本地商家 · 服务 GTA",
    headline: <>让本地小店<br/>在线上被看见、被找到，<br/><em>也接得住客人。</em></>,
    intro: "网站建设、搜索推广与社交媒体内容。让店主少在不同供应商之间来回协调，把线上门面和获客工作放在一起规划。",
    email: "参加线下聚会", samplesTitle: "先看实际作品", samplesIntro: "九个不同场景的作品，涵盖社媒创意、网站和产品界面。",
    workLink: "查看大图", portfolioNote: "作品按项目画面所示的行业与设计类型呈现。",
    sampleSectionLabel: "01 · 作品样品", servicesSectionLabel: "02 · 我们能做什么",
    servicesEyebrow: "三项业务，按你的实际需要组合", servicesTitle: "从网站建设到搜索结果优化，再到持续的品牌宣传",
    webTitle: "网站建设", webBody: "为本地商家整理服务、地点、预约或联系入口，让客人更容易了解并找到你。", webMail: "了解网站建设",
    searchTitle: "SEO · GEO · SEM", searchBody: "围绕网站结构、生成式搜索可见度与搜索广告，按项目目标规划执行。", searchMail: "了解搜索服务",
    socialTitle: "社媒代运营", socialBody: "持续规划和制作社交平台内容，让店主不必独自承担每周的选题、设计与文案。", socialMail: "了解社媒代运营",
  } : {
    sampleCta: "View samples", eyebrow: "Toronto local business · Serving the GTA",
    headline: <>Help local shops get<br/>seen, found, and ready<br/><em>to welcome customers.</em></>,
    intro: "Websites, search and social content for owner-operated businesses. Bring the online storefront and customer discovery work into one conversation.",
    email: "Email Eric", samplesTitle: "Selected work, up front", samplesIntro: "Nine projects across social campaigns, websites and product interfaces.",
    workLink: "View image", portfolioNote: "Categories follow the industries and design types visible in each project.",
    sampleSectionLabel: "01 · Selected work", servicesSectionLabel: "02 · What we do",
    servicesEyebrow: "Three services, combined around your needs", servicesTitle: "Website, search and ongoing content",
    webTitle: "Website Design", webBody: "Organize your services, location and booking or contact paths so people can understand your shop and reach you.", webMail: "Explore website design",
    searchTitle: "SEO · GEO · SEM", searchBody: "Plan site structure, generative search visibility and search ads around your business goals.", searchMail: "Explore search services",
    socialTitle: "Social Media", socialBody: "Plan and produce regular social content, so you are not carrying every topic, design and caption alone.", socialMail: "Explore social media",
  };
  const portfolio = chinese ? [
    ["oddly-beauty.png", "社媒创意", "ODDLY BEAUTY · 指甲油系列活动视觉", "ODDLY BEAUTY 指甲油系列社交媒体活动视觉"],
    ["bianca-castro.png", "社媒内容", "Espaço Bianca Castro · 美甲内容", "Espaço Bianca Castro 美甲社交媒体内容拼图"],
    ["power-a.png", "网站设计", "Power A · 网球训练网站", "Power A 网球训练网站首页设计"],
    ["carvia.png", "产品界面", "Carvia · 汽车租赁后台", "Carvia 汽车租赁后台界面"],
    ["heft.png", "产品界面", "Heft · 购物规划应用", "Heft 购物规划移动应用界面"],
    ["rep-cult.png", "网站设计", "REP CULT · 健身网站", "REP CULT 健身俱乐部网站首页设计"],
    ["medical-appointments.png", "产品界面", "预约管理 · 医疗日历", "医疗预约日历管理界面"],
    ["pwt-location.png", "产品界面", "PWT Location · 预约管理", "PWT Location 预约管理后台界面"],
    ["starbucks-app.png", "产品界面", "Starbucks · 会员与优惠体验", "Starbucks 会员奖励和优惠移动应用界面"],
  ] : [
    ["oddly-beauty.png", "Social campaign", "ODDLY BEAUTY · Nail polish launch", "ODDLY BEAUTY nail polish social campaign visual"],
    ["bianca-castro.png", "Social content", "Espaço Bianca Castro · Nail studio", "Espaço Bianca Castro nail studio social content collage"],
    ["power-a.png", "Website design", "Power A · Tennis training", "Power A tennis training website design"],
    ["carvia.png", "Product interface", "Carvia · Car rental dashboard", "Carvia car rental dashboard interface"],
    ["heft.png", "Product interface", "Heft · Shopping planner app", "Heft shopping planner mobile app interface"],
    ["rep-cult.png", "Website design", "REP CULT · Fitness club", "REP CULT fitness club website design"],
    ["medical-appointments.png", "Product interface", "Appointment management · Medical calendar", "Medical appointment calendar management interface"],
    ["pwt-location.png", "Product interface", "PWT Location · Appointment management", "PWT Location appointment management dashboard"],
    ["starbucks-app.png", "Product interface", "Starbucks · Loyalty and offers", "Starbucks loyalty and offers mobile app interface"],
  ];
  return <main className="ps ps-public ps-official po-home">
    <BusinessHeader chinese={chinese}/>
    <section className="po-home-hero"><div className="po-home-hero-copy"><span className="po-home-eyebrow"><i/>{copy.eyebrow}</span><h1>{copy.headline}</h1><p>{copy.intro}</p><div className="po-home-actions"><a className="po-home-button" href={chinese ? "mailto:eric@postory.ca?subject=%E5%92%A8%E8%AF%A2%E6%9C%8D%E5%8A%A1" : "#samples"}>{copy.sampleCta}<ArrowRight size={16}/></a><a className="po-home-mail" href={chinese ? "/meetup" : "mailto:eric@postory.ca"}>{copy.email}<ArrowRight size={14}/></a></div></div><WebsiteCarousel /></section>
    <section className="po-home-samples" id="samples"><div className="po-home-section-heading"><div><span className="po-home-eyebrow">{copy.sampleSectionLabel}</span><h2>{copy.samplesTitle}</h2></div><p>{copy.samplesIntro}</p></div><div className="po-home-work-grid">{portfolio.map(([image, kind, title, alt], index)=><a className="po-home-work" href={`/portfolio/${image}`} target="_blank" rel="noreferrer" key={image}><div className={`po-home-work-image po-home-work-image-${index + 1}`}><Photo src={`/portfolio/${image}`} alt={alt}/><span>{copy.workLink}<ArrowRight size={15}/></span></div><div className="po-home-work-copy"><span>{kind}</span><h3>{title}</h3></div></a>)}</div><p className="po-home-sample-note">{copy.portfolioNote}</p></section>
    <section className="po-home-services" id="services">
      <div className="po-home-section-heading">
        <div>
          <span className="po-home-eyebrow">{copy.servicesSectionLabel}</span>
          <h2>{copy.servicesTitle}</h2>
        </div>
        <p>{copy.servicesEyebrow}</p>
      </div>
      <div className="po-home-service-grid">
        <Link
          className="po-home-service po-home-service-web"
          href="/website"
        >
          <span>01</span>
          <div>
            <h3>{copy.webTitle}</h3>
            <p>{copy.webBody}</p>
          </div>
          <b>
            {copy.webMail}
            <ArrowRight size={16} />
          </b>
        </Link>
        <Link
          className="po-home-service po-home-service-search"
          href="/seo"
        >
          <span>02</span>
          <div>
            <h3>{copy.searchTitle}</h3>
            <p>{copy.searchBody}</p>
          </div>
          <b>
            {copy.searchMail}
            <ArrowRight size={16} />
          </b>
        </Link>
        <Link
          className="po-home-service po-home-service-social"
          href="/social"
        >
          <span>03</span>
          <div>
            <h3>{copy.socialTitle}</h3>
            <p>{copy.socialBody}</p>
          </div>
          <b>
            {copy.socialMail}
            <ArrowRight size={16} />
          </b>
        </Link>
      </div>
    </section>
    <BusinessFooter chinese={chinese} showLanguage={false}/>
  </main>;
}

type OfficialService = "website" | "seo" | "sem" | "social" | "meetups";

export function OfficialServicePage({ service, chinese = false }: { service: OfficialService; chinese?: boolean }) {
  if (service === "seo") return <SearchServicesPage chinese={chinese}/>;
  const content = {
    website: {
      zh: { eyebrow: "网站建设 · 多伦多与 GTA", title: "让客人更容易看懂你的店，也更容易联系你。", body: "为本地小商家整理网站内容、服务信息与联系路径，让线上门面清楚反映店里的实际业务。", priceTitle: "网站建设价格", priceRows: [["一页站", "$199 起", "适合先清楚介绍一项业务或一个本地门店。"], ["品牌官网", "$1,499", "为品牌与多项业务建立完整网站。"]], points: ["先讲清楚服务与地点", "让预约或联系入口容易找到", "按实际业务范围确认页面内容"], cta: "邮件聊网站建设", crossLabel: "也在考虑搜索获客？", crossLink: "查看 SEO 与 GEO", crossHref: "/zh/seo" },
      en: { eyebrow: "Website design · Toronto & GTA", title: "Help customers understand your shop and reach you.", body: "Organize your website content, services and contact paths so your online storefront reflects the business you run in person.", priceTitle: "Website pricing", priceRows: [["One-page site", "From $199", "A clear introduction to one service or local shop."], ["Brand website", "$1,499", "A complete website for your brand and services."]], points: ["Explain your services and location clearly", "Make booking or contact paths easy to find", "Set page content around the agreed scope"], cta: "Email about website design", crossLabel: "Also thinking about search?", crossLink: "Explore SEO and GEO", crossHref: "/seo" },
    },
    seo: {
      zh: { eyebrow: "SEO · GEO · 本地搜索", title: "让本地顾客在需要时，更容易找到你的业务。", body: "从网站内容、页面结构和本地搜索信息入手；GEO 项目则整理适合生成式搜索理解与引用的业务资料。", priceTitle: "搜索服务范围", priceRows: [["SEO", "按月服务", "持续优化网站与本地搜索呈现。"], ["GEO 项目", "一次性项目", "整理业务资料与生成式搜索呈现所需内容。"]], points: ["SEO 持续优化网站和本地搜索信息", "GEO 按项目整理业务资料", "SEM 广告投放另有独立服务页"], cta: "邮件聊 SEO 或 GEO", crossLabel: "需要搜索广告？", crossLink: "查看 SEM 服务", crossHref: "/zh/sem" },
      en: { eyebrow: "SEO · GEO · Local search", title: "Help nearby customers find your business when they need it.", body: "Start with website content, page structure and local search information. GEO projects organize business details for generative search systems to understand and reference.", priceTitle: "Search service scope", priceRows: [["SEO", "Monthly service", "Ongoing work on your website and local search presence."], ["GEO project", "One-time project", "Organize business information for generative search visibility."]], points: ["Ongoing website and local search improvements", "GEO organizes business details as a project", "SEM advertising has its own service page"], cta: "Email about SEO or GEO", crossLabel: "Looking at search ads?", crossLink: "Explore SEM", crossHref: "/sem" },
    },
    sem: {
      zh: { eyebrow: "SEM · 搜索广告", title: "把搜索广告计划，和店里的实际目标对齐。", body: "先明确希望顾客采取什么行动、服务哪些区域、落地页如何承接，再讨论广告结构、预算口径与优化节奏。", priceTitle: "投放范围先说清楚", priceRows: [["业务目标", "先确认", "例如预约、来电或了解服务。"], ["地区与预算", "按实际情况", "明确服务区域和广告预算口径。"], ["落地页", "一起检查", "确保广告点击后有清楚的下一步。"]], points: ["围绕广告目标规划投放", "根据投放范围确认服务内容与费用", "让广告点击后的下一步清楚明确"], cta: "邮件聊 SEM 需求", crossLabel: "还需要自然搜索基础？", crossLink: "查看 SEO 与 GEO", crossHref: "/zh/seo" },
      en: { eyebrow: "SEM · Search advertising", title: "Align search advertising with the goal of your shop.", body: "Clarify the action you want customers to take, the areas you serve and how the landing page will help before discussing campaign structure, budget and review cadence.", priceTitle: "Define the scope first", priceRows: [["Business goal", "Confirm first", "For example, bookings, calls or service enquiries."], ["Area and budget", "Based on scope", "Set the service area and advertising budget approach."], ["Landing page", "Review together", "Make sure the next step after a click is clear."]], points: ["Plan around the campaign goal", "Confirm service scope and fees for the campaign", "Make the next step after an ad click clear"], cta: "Email about SEM", crossLabel: "Need an organic search foundation?", crossLink: "Explore SEO and GEO", crossHref: "/seo" },
    },
    social: {
      zh: { eyebrow: "社媒代运营 · 多伦多与 GTA", title: "把持续发内容这件事，从老板的待办里接过来。", body: "按月规划并制作社交平台内容，包含设计与文案；确认服务范围和发布方式后开始执行。", priceTitle: "月度内容服务", priceRows: [["每月内容规划", "约 30 条", "按确认的平台、内容范围与交付方式安排。"], ["设计与文案", "包含在规划中", "发布前由商家审核内容。"]], points: ["内容方向按店铺业务整理", "发布与审核方式提前确认", "平台与交付范围逐项确认"], cta: "邮件聊社媒代运营", crossLabel: "还需要网站承接顾客？", crossLink: "查看网站建设", crossHref: "/zh/website" },
      en: { eyebrow: "Social media · Toronto & GTA", title: "Take ongoing social content off the owner’s to-do list.", body: "Plan and prepare monthly social content, including design and copy. Confirm the service scope and publishing handoff before work begins.", priceTitle: "Monthly content service", priceRows: [["Monthly content plan", "Around 30 posts", "Planned around the agreed platforms, scope and handoff."], ["Design and copy", "Included in planning", "Your shop reviews content before publishing."]], points: ["Shape topics around the shop’s real services", "Agree on review and publishing methods in advance", "Confirm platforms and delivery scope"], cta: "Email about social media", crossLabel: "Need a website to receive customers?", crossLink: "Explore website design", crossHref: "/website" },
    },
    meetups: {
      zh: { eyebrow: "线下聚会 · 多伦多与 GTA", title: "给本地商家一个在线下交流的地方。", body: "围绕本地经营、网站、搜索和社交内容交流实际问题。想了解聚会安排或参与方式，可以发邮件联系 Eric。", priceTitle: "聚会信息", priceRows: [["活动主题", "本地经营与线上获客", "围绕小商家日常会遇到的问题交流。"], ["时间与地点", "邮件了解", "通过邮件确认近期安排与参与方式。"]], points: ["面向多伦多与 GTA 本地商家", "交流本地经营与线上获客问题", "邮件了解近期时间与参与方式"], cta: "邮件问线下聚会", crossLabel: "先看看我们做过什么？", crossLink: "查看作品样品", crossHref: "/zh#samples" },
      en: { eyebrow: "Local meetups · Toronto & GTA", title: "A place for local business owners to meet in person.", body: "Talk through practical questions about local business, websites, search and social content. Email Eric to ask about meetup details or how to take part.", priceTitle: "Meetup information", priceRows: [["Topics", "Local business and online discovery", "Conversations about questions small shops face."], ["Time and location", "Ask by email", "Email to confirm current arrangements and participation details."]], points: ["For local businesses in Toronto and the GTA", "Talk through local business and online discovery", "Ask by email for current dates and participation details"], cta: "Email about local meetups", crossLabel: "Want to see the work first?", crossLink: "View sample work", crossHref: "/#samples" },
    },
  } satisfies Record<OfficialService, Record<"zh" | "en", { eyebrow: string; title: string; body: string; priceTitle: string; priceRows: string[][]; points: string[]; cta: string; crossLabel: string; crossLink: string; crossHref: string }>>;
  const copy = content[service][chinese ? "zh" : "en"];
  const hasPublishedPrice = service === "website";
  const websiteWork = chinese ? [
    ["power-a.png", "Power A · 网球训练网站", "Power A 网球训练网站设计作品"],
    ["rep-cult.png", "REP CULT · 健身俱乐部网站", "REP CULT 健身俱乐部网站设计作品"],
  ] : [
    ["power-a.png", "Power A · Tennis training", "Power A tennis training website design sample"],
    ["rep-cult.png", "REP CULT · Fitness club", "REP CULT fitness club website design sample"],
  ];
  return <main className="ps ps-public ps-official po-home po-service-page">
    <BusinessHeader chinese={chinese} service={service}/>
    <section className="po-service-hero">
      <div className="po-service-copy">
        <span className="po-home-eyebrow"><i/>{copy.eyebrow}</span>
        <h1>{copy.title}</h1>
        <p>{copy.body}</p>
        <div className="po-home-actions">
          <a className="po-home-button" href={`mailto:eric@postory.ca?subject=${encodeURIComponent(copy.cta)}`}>{copy.cta}<ArrowRight size={16}/></a>
          <Link className="po-home-mail" href={copy.crossHref}>{copy.crossLabel}<ArrowRight size={14}/></Link>
        </div>
      </div>
      <aside className="po-service-aside">
        <span>{chinese ? "服务范围" : "SERVICE SCOPE"}</span>
        {copy.points.map((point, index)=><div key={point}><b>0{index + 1}</b><p>{point}</p></div>)}
      </aside>
    </section>
    {service === "website" && <section className="po-home-samples po-service-work">
      <div className="po-home-section-heading">
        <div>
          <span className="po-home-eyebrow">{chinese ? "网站设计作品" : "WEBSITE DESIGN SAMPLES"}</span>
          <h2>{chinese ? "先看看网站作品。" : "See website work up front."}</h2>
        </div>
        <p>{chinese ? "两个网站设计样例，展示不同业务如何组织首页内容与服务信息。" : "Two website design samples showing how different businesses can present their services and first steps."}</p>
      </div>
      <div className="po-home-work-grid">
        {websiteWork.map(([image, title, alt])=><a className="po-home-work" href={`/portfolio/${image}`} target="_blank" rel="noreferrer" key={image}>
          <div className="po-home-work-image"><Photo src={`/portfolio/${image}`} alt={alt}/><span>{chinese ? "查看大图" : "View image"}<ArrowRight size={15}/></span></div>
          <div className="po-home-work-copy"><span>{chinese ? "网站设计" : "Website design"}</span><h3>{title}</h3></div>
        </a>)}
      </div>
    </section>}
    <section className="po-service-pricing">
      <div><span className="po-home-eyebrow">{chinese ? (hasPublishedPrice ? "清楚的范围与价格" : "服务信息") : (hasPublishedPrice ? "CLEAR SCOPE AND PRICING" : "SERVICE INFORMATION")}</span><h2>{copy.priceTitle}</h2></div>
      <div className="po-service-price-grid">{copy.priceRows.map(([label, price, detail])=><article key={label}><span>{label}</span><strong>{price}</strong><p>{detail}</p></article>)}</div>
    </section>
    <section className="po-service-next"><p>{copy.crossLabel}</p><Link href={copy.crossHref}>{copy.crossLink}<ArrowRight size={16}/></Link></section>
    <BusinessFooter chinese={chinese}/>
  </main>;
}

function SearchServicesPage({ chinese = false }: { chinese?: boolean }) {
  const copy = chinese ? {
    eyebrow: "搜索获客 · 多伦多与 GTA",
    headline: <>让顾客在搜索里<br/><em>找到你，也联系你。</em></>,
    intro: "把 SEO、GEO 和 SEM 放在同一张业务地图里：先弄清顾客怎么找，再安排自然搜索、AI 搜索与付费广告各自的工作。",
    primary: "聊聊搜索获客", secondary: "先看服务范围", trust: "三个搜索渠道，一套清楚的业务计划",
    channels: ["自然搜索 · SEO", "生成式搜索 · GEO", "付费搜索 · SEM"],
    featureEyebrow: "搜索服务",
    featureTitle: "从被发现，到下一步清楚可走。",
    featureIntro: "每项服务各有目标，也可以按阶段组合。范围和交付方式会先确认。",
    services: [
      { code: "01", name: "SEO", full: "搜索引擎优化", price: "按月服务", body: "梳理网站结构、服务页面与本地搜索信息，让顾客更容易理解并找到你的业务。", items: ["网站与页面内容优化", "本地搜索信息整理", "按月持续改进"] },
      { code: "02", name: "GEO", full: "生成式搜索优化", price: "$1,899 一次性项目", body: "整理清晰、可信的业务资料，让生成式搜索系统更容易理解你的服务、地点与专业范围。", items: ["业务事实与服务范围整理", "适合机器理解的内容结构", "不承诺特定平台展示位置"] },
      { code: "03", name: "SEM", full: "搜索广告", price: "按项目范围报价", body: "围绕目标、服务区域、关键词和落地页制定广告计划，先说清楚投放范围再开始。", items: ["广告目标与地区确认", "关键词与落地页规划", "预算和执行范围逐项确认"] },
    ],
    processEyebrow: "执行步骤", processTitle: "先把问题说清楚，再决定怎么投。",
    process: ["了解你卖什么、服务哪里", "检查网站和现有搜索入口", "确定 SEO、GEO、SEM 的优先顺序", "确认范围后开始执行与回顾"],
    contentEyebrow: "让搜索结果接得住顾客", contentTitle: "点击之后，顾客应该马上看懂。",
    contentBody: "服务、地点、价格线索和联系入口要彼此一致。我们会把搜索内容与网站页面一起检查，让顾客从搜索到咨询少绕弯。",
    mockTitle: "本地服务页面检查", mockLabel: "页面信息清晰度", mockRows: [["服务", "具体说明你提供什么"], ["地点", "明确服务区域"], ["下一步", "电话、预约或联系入口"]],
    combineEyebrow: "放在一起规划", combineTitle: "自然搜索、AI 搜索和广告，各做该做的事。",
    combine: [
      ["SEO 建立基础", "让网站页面围绕真实服务与本地需求组织起来。"],
      ["GEO 补充机器可读的业务信息", "让服务、地点与专业内容更清楚、更一致。"],
      ["SEM 覆盖明确的搜索意图", "用确认过的广告目标，把合适的访客带到对应页面。"],
    ],
    ctaTitle: "想知道哪种搜索服务适合现在的业务？", ctaBody: "告诉我们你的服务、地点和目标，我们一起确认第一步。", cta: "邮件联系 Eric",
    faqTitle: "常见问题", faqIntro: "关于 SEO、GEO 和 SEM，先回答几个实际问题。",
    faq: [
      ["SEO、GEO 和 SEM 有什么不同？", "SEO 关注网站在传统搜索中的自然呈现；GEO 关注业务信息能否被生成式搜索清楚理解；SEM 是围绕搜索意图投放付费广告。"],
      ["SEO 月费包含 SEM 广告费吗？", "SEO 与 SEM 是不同的服务范围。SEM 会根据目标、地区和执行工作单独确认；广告预算也会在开始前说明。"],
      ["GEO 能保证出现在 AI 搜索答案里吗？", "不能保证特定平台会引用或展示某个商家。GEO 项目会把已确认的业务信息整理得更清楚，便于系统理解。"],
      ["本地小商家适合做这些服务吗？", "适合先从顾客实际会搜索的服务和地点开始。我们会看你的网站、服务范围和当前目标，再建议优先项。"],
      ["开始前需要准备什么？", "准备现有网站、服务清单、服务区域，以及你希望顾客采取的下一步，例如来电、预约或询价。"],
      ["可以只做其中一项吗？", "可以。SEO、GEO 和 SEM 可以单独开始，也可以按业务阶段组合；开始前会写清范围和交付方式。"],
    ],
  } : {
    eyebrow: "Search services · Toronto & GTA",
    headline: <>Help customers find you<br/><em>and take the next step.</em></>,
    intro: "Bring SEO, GEO and SEM into one business plan. Understand how customers search, then give organic search, AI search and paid ads clear roles.",
    primary: "Talk about search", secondary: "Explore the services", trust: "Three search channels. One clear business plan.",
    channels: ["Organic search · SEO", "Generative search · GEO", "Paid search · SEM"],
    featureEyebrow: "Search services",
    featureTitle: "From getting discovered to a clear next step.",
    featureIntro: "Each service has a different job. Start with one or combine them in stages, with scope agreed up front.",
    services: [
      { code: "01", name: "SEO", full: "Search engine optimization", price: "Monthly service", body: "Improve your site structure, service pages and local search information so customers can understand and find your business.", items: ["Website and page content", "Local search information", "Ongoing monthly improvements"] },
      { code: "02", name: "GEO", full: "Generative search optimization", price: "$1,899 one-time project", body: "Organize clear, reliable business information so generative search systems can better understand your services, location and expertise.", items: ["Verified business and service facts", "Content structure for machine understanding", "No promise of a specific placement"] },
      { code: "03", name: "SEM", full: "Search advertising", price: "Quoted to scope", body: "Build a search ad plan around your goals, service area, keywords and landing page. Confirm the scope before launch.", items: ["Agree on goals and service areas", "Plan keywords and landing pages", "Confirm budget and delivery scope"] },
    ],
    processEyebrow: "How it works", processTitle: "Get clear on the goal before choosing the mix.",
    process: ["Understand your services and location", "Review your website and search paths", "Set SEO, GEO and SEM priorities", "Confirm scope, then deliver and review"],
    contentEyebrow: "Make the click useful", contentTitle: "After a search, customers should know what to do.",
    contentBody: "Services, location, useful price context and contact paths need to agree. We review search content alongside your website so a customer can move from discovery to inquiry without guesswork.",
    mockTitle: "Local service page review", mockLabel: "Page clarity", mockRows: [["Service", "Explain what you offer"], ["Location", "Name your service area"], ["Next step", "Call, book or get in touch"]],
    combineEyebrow: "One connected plan", combineTitle: "Let organic search, AI search and ads do their jobs.",
    combine: [
      ["SEO builds the foundation", "Organize website pages around real services and local needs."],
      ["GEO clarifies business information", "Keep your services, location and expertise clear and consistent."],
      ["SEM reaches active search intent", "Use agreed ad goals to bring relevant visitors to the right page."],
    ],
    ctaTitle: "Which search service fits your business right now?", ctaBody: "Tell us what you do, where you work and what you want customers to do next.", cta: "Email Eric",
    faqTitle: "Frequently asked questions", faqIntro: "A few practical answers about SEO, GEO and SEM.",
    faq: [
      ["How are SEO, GEO and SEM different?", "SEO supports your organic presence in traditional search. GEO organizes business information for generative search systems to understand. SEM uses paid ads around search intent."],
      ["Does the SEO monthly fee include SEM ad spend?", "SEO and SEM have separate scopes. SEM is quoted around your goals, location and delivery needs; the ad budget is discussed before work starts."],
      ["Can GEO guarantee that AI search will mention my business?", "No one can guarantee a specific platform will cite or show a business. A GEO project makes confirmed business information clearer and easier for systems to understand."],
      ["Are these services a fit for local small businesses?", "We can start with the services and locations your customers actually search for, then review your website and goals to set priorities."],
      ["What should I prepare before getting started?", "Bring your current website, service list, service area and the next action you want customers to take, such as calling, booking or requesting a quote."],
      ["Can I start with just one service?", "Yes. SEO, GEO and SEM can each start on their own or be combined in stages. We confirm the scope and delivery before work begins."],
    ],
  };
  return <main className="ps ps-public ps-official po-home po-search-page">
    <BusinessHeader chinese={chinese} service="seo"/>
    <section className="po-search-hero">
      <div className="po-search-hero-copy">
        <span className="po-home-eyebrow"><i/>{copy.eyebrow}</span>
        <h1>{copy.headline}</h1>
        <p>{copy.intro}</p>
        <div className="po-search-actions"><a className="po-home-button" href={`mailto:eric@postory.ca?subject=${encodeURIComponent(copy.cta)}`}>{copy.primary}<ArrowRight size={16}/></a><a className="po-search-secondary" href="#search-services">{copy.secondary}<ArrowRight size={15}/></a></div>
      </div>
      <div className="po-search-visual" aria-label={copy.trust}>
        <div className="po-search-visual-top"><span>POSTORY / SEARCH</span><span>01 — 03</span></div>
        {copy.channels.map((channel, index)=><div className={`po-search-channel po-search-channel-${index + 1}`} key={channel}><b>0{index + 1}</b><span>{channel}</span><i aria-hidden="true"><ArrowRight size={17}/></i></div>)}
        <div className="po-search-visual-foot"><span>{chinese ? "搜索 · 发现 · 联系" : "SEARCH · DISCOVERY · CONTACT"}</span><Logo href={chinese ? "/zh" : "/"}/></div>
      </div>
    </section>
    <section className="po-search-band"><span>{copy.trust}</span><div>{copy.channels.map((channel, index)=><b key={channel}><i>0{index + 1}</i>{channel}</b>)}</div></section>
    <section className="po-search-services" id="search-services">
      <div className="po-search-section-head"><div><span className="po-home-eyebrow">{copy.featureEyebrow}</span><h2>{copy.featureTitle}</h2></div><p>{copy.featureIntro}</p></div>
      <div className="po-search-service-grid">{copy.services.map((item)=><article className={`po-search-service-card po-search-service-${item.name.toLowerCase()}`} key={item.name}>
        <div className="po-search-card-top"><span>{item.code} / {item.name}</span><ArrowRight size={18}/></div>
        <h3>{item.full}</h3><p>{item.body}</p><strong>{item.price}</strong>
        <ul>{item.items.map((line)=><li key={line}><i aria-hidden="true"/>{line}</li>)}</ul>
      </article>)}</div>
    </section>
    <section className="po-search-process">
      <div className="po-search-section-head"><div><span className="po-home-eyebrow">{copy.processEyebrow}</span><h2>{copy.processTitle}</h2></div></div>
      <ol>{copy.process.map((step, index)=><li key={step}><span>0{index + 1}</span><p>{step}</p></li>)}</ol>
    </section>
    <section className="po-search-content">
      <div className="po-search-content-copy"><span className="po-home-eyebrow">{copy.contentEyebrow}</span><h2>{copy.contentTitle}</h2><p>{copy.contentBody}</p><Link href="/website">{chinese ? "网站建设服务" : "Website design service"}<ArrowRight size={16}/></Link></div>
      <div className="po-search-page-demo"><div className="po-search-demo-top"><span/><span/><span/><b>{copy.mockTitle}</b></div><div className="po-search-demo-body"><small>{copy.mockLabel}</small>{copy.mockRows.map(([label, description], index)=><div key={label}><span>0{index + 1}</span><p><b>{label}</b>{description}</p><i aria-hidden="true"><Check size={16}/></i></div>)}</div><div className="po-search-demo-bottom"><span>POSTORY · GTA</span><ArrowRight size={18}/></div></div>
    </section>
    <section className="po-search-combine"><div className="po-search-section-head"><div><span className="po-home-eyebrow">{copy.combineEyebrow}</span><h2>{copy.combineTitle}</h2></div></div><div className="po-search-combine-grid">{copy.combine.map(([title, body], index)=><article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>
    <section className="po-search-cta"><div><span className="po-home-eyebrow">{chinese ? "GTA 本地商家" : "FOR GTA LOCAL BUSINESSES"}</span><h2>{copy.ctaTitle}</h2><p>{copy.ctaBody}</p></div><a href={`mailto:eric@postory.ca?subject=${encodeURIComponent(copy.cta)}`}>{copy.cta}<ArrowRight size={16}/></a></section>
    <section className="po-search-faq"><div className="po-search-faq-head"><span className="po-home-eyebrow">FAQ</span><h2>{copy.faqTitle}</h2><p>{copy.faqIntro}</p></div><div className="po-search-faq-list">{copy.faq.map(([question, answer])=><details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></section>
    <BusinessFooter chinese={chinese}/>
  </main>;
}

export function SamplesGrid({ compact = false }: { compact?: boolean }) {
  return <section className={`po-samples ${compact ? "po-samples-compact" : ""}`}>
    {!compact && <SectionTitle tag="SAMPLE WORK" title="Design samples for local shops" body="These are design samples, not client case studies. Each set shows how different post types can work together across a month."/>}
    <div className="po-sample-grid">{samples.map((s, i)=><article key={s.industry}><div className="po-sample-heading"><div><span>DESIGN SAMPLE</span><h2>{s.industry}</h2></div><span>SET {i+1}</span></div><div className="po-sample-images">{s.items.map((label, j)=>{ const image = s.images?.[j]; return <figure key={label}>{image === "review" ? <div className="po-sample-card po-review-card"><span>REVIEW POST FORMAT</span><b>Place an approved<br/>customer review here</b><small>Only published with permission</small></div> : image === "offer" ? <div className="po-sample-card po-offer-card"><span>SEASONAL OFFER</span><b>A fresh set<br/>for a new season</b><small>Message the studio to book</small></div> : <Photo src={image?.startsWith("/") ? image : undefined} name={image?.startsWith("/") ? undefined : `${s.image}-${j+1}`} alt={`${s.industry} ${label.toLowerCase()} design sample`}/>}<figcaption>{label}</figcaption></figure>})}</div><p>Illustrative industry work. No client name or performance claim is implied.</p></article>)}</div>
  </section>;
}

export function SamplesPage() { return <PublicFrame className="ps-official"><section className="po-page-head"><span className="ps-kicker">THE WORK, UP FRONT</span><h1>Design samples made<br/>for local businesses.</h1><p>Browse complete sets by industry: post designs, review graphics, offers and booking prompts. These are design samples, not client case studies.</p></section><SamplesGrid/><section className="po-end-cta"><h2>Want to see what this could look like for your shop?</h2><Action/></section></PublicFrame>; }

export function ShopPage({ chinese = false }: { chinese?: boolean }) {
  return <PublicFrame className="ps-official"><section className="po-page-head"><span className="ps-kicker">{chinese ? "给 GTA 实体店主" : "FOR LOCAL SHOP OWNERS · GTA"}</span><h1>{chinese ? <>把每天发帖<br/>从你身上拿走。</> : <>Your shop keeps showing up.<br/><em>You get your time back.</em></>}</h1><p>{chinese ? "正式月度服务按 30 条内容规划。设计、文案和发布安排会在确认服务范围及交付方式后进行。" : "Monthly service is planned around 30 social posts. Design, copy and publishing arrangements are confirmed with you before work begins."}</p><Action href={chinese?"/zh/apply?type=shop":"/apply?type=shop"}>{chinese ? "申请体验" : "Apply for an experience"}</Action></section>
    <section className="po-two-col"><div><span className="ps-kicker">WHAT WE HANDLE</span><h2>One steady content service.</h2><p>We plan and prepare recurring content for your shop. The publishing method and approval handoff are confirmed with you before monthly service begins.</p></div><ul>{["30 social posts planned each month", "Branded designs and captions", "Content reviewed before publication", "Publishing method agreed in advance", "No ad buying or on-site photo shoots"].map(x=><li key={x}><Check/>{x}</li>)}</ul></section>
    <section className="po-two-col po-tint"><div><span className="ps-kicker">GETTING STARTED</span><h2>A clear first step, then a personal quote.</h2><p>Apply with your shop details. We’ll prepare a sample in your style, arrange a short call to confirm the direction, then send a tailored quote directly to you.</p><Action href={chinese?"/zh/apply?type=shop":"/apply?type=shop"}/></div><Photo name="beauty-hero" alt="Beauty studio design inspiration"/></section>
    <SamplesGrid compact/><section className="po-note"><h2>What we need from you</h2><p>Basic details about your shop and any existing photos or social pages you have. The industry guide does not upload or retain photos; after applying, Eric will confirm a secure way to share approved materials.</p><Link href="/how-it-works">See the monthly workflow <ArrowRight size={15}/></Link></section>
  </PublicFrame>;
}

export function PartnerPage() {
  return <PublicFrame className="ps-official"><section className="po-page-head"><span className="ps-kicker">WHITE-LABEL DELIVERY</span><h1>You own the client relationship.<br/><em>We make the content.</em></h1><p>For independent marketers and agencies serving local businesses. You sell and manage the relationship; PoStory handles recurring content production under your brand.</p><Action href="/apply?type=partner">Book a partner introduction</Action></section><section className="po-two-col"><div><span className="ps-kicker">HOW PARTNER DELIVERY WORKS</span><h2>Your brand in front. Our production behind it.</h2><p>You set your offer and pricing. We prepare the content and support your delivery. Your client remains yours; we don’t contact them directly.</p></div><ul>{["Monthly set of 30 finished posts per shop", "Industry-specific design samples", "White-label production", "Sales and quote materials available"].map(x=><li key={x}><Check/>{x}</li>)}</ul></section><SamplesGrid compact/><section className="po-end-cta"><h2>Let’s see if the delivery model fits your clients.</h2><Action href="/apply?type=partner">Book a partner introduction</Action></section></PublicFrame>;
}

export function ApplyPage({ type = "", submitted = false, deliveryFailed = false, chinese = false, leadSource = "website", briefId = "", wizardBrief = "" }: { type?: string; submitted?: boolean; deliveryFailed?: boolean; chinese?: boolean; leadSource?: string; briefId?: string; wizardBrief?: string }) {
  const selected = type === "partner" ? "partner" : type === "shop" ? "shop" : "";
  return <PublicFrame className="ps-official"><section className="po-page-head"><span className="ps-kicker">{chinese ? "联系 Postory" : "GET IN TOUCH"}</span><h1>{submitted ? (chinese ? "收到申请了，谢谢。" : "Thanks. We’ve received your note.") : (chinese ? "告诉我们你需要什么。" : "Tell us what you’re looking for.")}</h1><p>{submitted ? (deliveryFailed ? (chinese ? "申请已保存，但确认邮件暂时未送达。Eric 会在一个工作日内联系你；你也可以通过下方邮箱联系。" : "Your application is saved, but one or more emails could not be delivered. Please email Eric directly to make sure he sees your request.") : (chinese ? "确认邮件已发送，Eric 会在一个工作日内联系你，确认下一步。" : "A confirmation email is on its way. Eric will reply within one business day.")) : (chinese ? "请选择适合你的申请方式。店主申请与代理咨询分别处理。" : "Choose the form that matches you. Shop applications and partner inquiries are handled separately.")}</p></section>{!selected ? <div className="po-paths"><Link href={chinese?"/zh/apply?type=shop":"/apply?type=shop"}><span>{chinese?"店主":"FOR SHOP OWNERS"}</span><h2>{chinese?"申请店主体验":"Apply for a shop experience"}</h2><p>{chinese?"适用于本地实体店主。":"For owners of local businesses."}</p></Link><Link href="/apply?type=partner"><span>FOR AGENCIES & RESELLERS</span><h2>Book a partner introduction</h2><p>For people who serve local business clients.</p></Link></div> : submitted ? <div className="po-apply-success"><Check/><h2>{selected === "shop" ? (chinese?"下一步：我们会按你店铺的风格准备设计样例。":"Next: Eric will reply within one business day to confirm the next step.") : "Next: Eric will reply within one business day to arrange an introduction."}</h2><p>Questions in the meantime? <a href="mailto:eric@postory.ca">eric@postory.ca</a></p></div> : <div className="po-apply-grid"><ApplyForm kind={selected} chinese={chinese} leadSource={leadSource} briefId={briefId} wizardBrief={wizardBrief}/></div>}<section className="po-local"><Mail/><a href="mailto:eric@postory.ca">eric@postory.ca</a><span>Eric · Postory, Toronto</span></section></PublicFrame>;
}

function ApplyForm({ kind, chinese = false, leadSource = "website", briefId = "", wizardBrief = "" }: { kind: "shop" | "partner"; chinese?: boolean; leadSource?: string; briefId?: string; wizardBrief?: string }) {
  const partner = kind === "partner";
  const zhShop = chinese && !partner;
  const labels = zhShop ? {
    kicker: "店主体验申请", title: "本地实体店主", business: "店名", name: "老板姓名", industry: "行业", choose: "请选择",
    email: "邮箱", phone: "电话 / WhatsApp", location: "城市 / GTA 区域", social: "Instagram 账号（选填）", review: "Google 评价页链接（选填）", reviewExcerpt: "一段真实评价原文（选填；请确认有权分享）",
    platforms: "想发布的平台", notes: "补充说明（选填）", consent: "我了解：体验为 7 天、共 7 条内容，含一次风格确认；后续报价会一对一发送，不绑约，不合适可以停止。",
    submit: "提交体验申请", foot: "我们会亲自回复。此表单不会收取款项。",
  } : {
    kicker: partner ? "PARTNER INTRODUCTION" : "SHOP EXPERIENCE", title: partner ? "Agency or reseller" : "Local shop owner",
    business: partner ? "Company or name" : "Shop name", name: "Your name", industry: "Industry", choose: "Choose one",
    email: "Email", phone: "Phone or WhatsApp", location: partner ? "City and country" : "City / GTA area",
    social: partner ? "Number of local-business clients" : "Instagram account (optional)", review: "Google review page (optional)", reviewExcerpt: "Exact review text (optional; confirm you have permission to share it)",
    platforms: "Platforms you want to use", notes: "Anything else?", consent: "I understand the experience is 7 days and includes 7 posts and one style review. A tailored quote is shared one-to-one; there is no obligation to continue.",
    submit: partner ? "Request a conversation" : "Apply for an experience", foot: "We’ll reply personally. No payment is collected on this form.",
  };
  const industries = zhShop ? ["美甲", "美容美发", "餐饮", "健身", "会计财税", "屋顶", "园艺", "水暖", "装修", "搬家", "其他本地服务"] : ["Nail studio", "Beauty & hair", "Restaurant", "Fitness", "Accounting", "Roofing", "Landscaping", "Plumbing", "Renovation", "Moving", "Other local service"];
  const platforms = ["Instagram", "Facebook", "TikTok", "小红书"];
  return <form className="po-apply-card" action="/api/leads" method="post">
    <input type="hidden" name="type" value={kind}/><input type="hidden" name="locale" value={chinese ? "zh" : "en"}/><span className="ps-kicker">{labels.kicker}</span><h2>{labels.title}</h2>
    <input type="hidden" name="submissionKey" value={randomUUID()}/><LeadWizardFields initialBrief={wizardBrief} briefId={briefId}/><input type="hidden" name="leadSource" value={leadSource}/>
    <label>{labels.business}<input name="business" maxLength={160} required/></label>
    <label>{labels.name}<input name="contact" maxLength={128} required/></label>
    {!partner && <label>{labels.industry}<select name="industry" required><option value="">{labels.choose}</option>{industries.map((item)=><option key={item}>{item}</option>)}</select></label>}
    <label>{labels.email}<input name="email" type="email" maxLength={254} required/></label>
    <label>{labels.phone}<input name="phone" maxLength={40} required/></label>
    <label>{labels.location}<input name="location" maxLength={255} required/></label>
    {partner ? <><label>{labels.social}<select name="clientCount" required><option value="">{labels.choose}</option>{["No clients yet", "1–5", "6–20", "20+"].map((item)=><option key={item}>{item}</option>)}</select></label><label>Client industries (optional)<input name="clientIndustries" maxLength={255}/></label></> : <><label>{labels.social}<input name="social" maxLength={255}/></label><label>{labels.review}<input name="googleReviewUrl" type="url" maxLength={500}/></label><label>{labels.reviewExcerpt}<textarea name="googleReviewExcerpt" maxLength={1000} rows={3}/></label><label>{labels.platforms}<select name="platforms" multiple required size={4}>{platforms.map((item)=><option key={item}>{item}</option>)}</select></label><label className="po-consent"><input type="checkbox" name="consent" value="yes" required/>{labels.consent}</label></>}
    <label>{labels.notes}<textarea name="notes" rows={3} maxLength={2000}/></label>
    <label className="po-honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off"/></label>
    <LeadTurnstile />
    <button className="ps-button" type="submit">{labels.submit}<ArrowRight size={15}/></button><small>{labels.foot}</small>
  </form>;
}

export function HowItWorksPage() {
  return <PublicFrame className="ps-official"><section className="po-page-head"><span className="ps-kicker">A CLEAR MONTHLY ROUTINE</span><h1>Know who to contact,<br/>what you’ll review, and when.</h1><p>We confirm the handoff and publishing method with you before monthly work begins.</p></section><div className="po-steps">{[["01","Get in touch","Apply or email Eric at eric@postory.ca. We learn about your shop and prepare a style sample."],["02","Confirm the direction","We review the sample together on a short call, then share your tailored quote directly."],["03","Share approved materials","After applying, Eric will confirm a secure way to share shop, service, product or team photos you have permission to use."],["04","Review your content","Drafts are reviewed against the information you confirmed. We share them with you for approval before publication."],["05","Agree on publishing","Before monthly service starts, we confirm account connection or another agreed handoff method. Publishing and reporting depend on the agreed setup."]].map(([n,t,b])=><article key={n}><b>{n}</b><div><h2>{t}</h2><p>{b}</p></div></article>)}</div><section className="po-two-col po-tint"><div><span className="ps-kicker">EXAMPLE REPORT PREVIEW</span><h2>A simple record of the work.</h2><p>This illustrative layout shows how delivered content could be summarized. The reporting format and publishing method are confirmed directly with each client.</p></div><div className="po-report-card"><div><span>MONTHLY CONTENT SUMMARY</span><b>30 posts</b><small>Prepared for review</small></div><div className="po-report-row"><span>Published</span><b>24</b></div><div className="po-report-row"><span>Awaiting approval</span><b>6</b></div><div className="po-report-link">Post previews and links <ArrowRight size={14}/></div><small>Illustrative report layout</small></div></section><section className="po-end-cta"><h2>Want to see if the workflow fits your shop?</h2><Action/></section></PublicFrame>;
}

export function AboutPostoryPage() {
  return <PublicFrame className="ps-official"><section className="po-page-head"><span className="ps-kicker">ABOUT POSTORY</span><h1>A small Toronto team<br/>for local businesses.</h1><p>We help local shops plan, design and write recurring social content. Publishing arrangements are confirmed with each client before monthly work begins.</p><p className="po-signature">Eric · Postory, Toronto</p><a className="ps-text-link" href="mailto:eric@postory.ca">eric@postory.ca <ArrowRight size={15}/></a></section><section className="po-two-col"><div><span className="ps-kicker">HOW WE WORK</span><h2>Clear service. Human review.</h2><p>Our production system helps prepare drafts. A person reviews and finalizes every post before it is scheduled. We focus on consistent delivery and clear communication.</p></div><ul><li><Check/>Serving businesses across the GTA</li><li><Check/>Shop owners can review content before publication</li><li><Check/>Approval and delivery methods are confirmed directly</li></ul></section></PublicFrame>;
}
