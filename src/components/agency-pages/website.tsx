import Image from "next/image";
import { Closing, email, Frame, Prices, Section } from "./shared";
import { WebsiteHeroCarousel } from "./website-hero-carousel";
import styles from "./pages.module.css";

const products = [
  { number: "01", group: "聚会限定", title: "免费建站", image: "website-free-build.png", alt: "宠物美容店免费建站示意：单页展示服务、价格、地址和联系入口", fit: "参加线下聚会的本地商家老板。", use: "会前搭好一页网站，聚会现场就能打开，让客人看到你的服务、位置和联系方式。" },
  { number: "02", group: "单页网站", title: "企业网站", image: "website-enterprise.png", alt: "按摩治疗工作室企业网站示意：服务、价格、治疗师介绍和预约入口", fit: "新开店、独立服务者，以及业务项目较集中的小企业。", use: "用一个页面讲清服务、价格、地址和联系方法，帮助新客快速判断并联系你。" },
  { number: "03", group: "多页官网", title: "品牌官网", image: "website-brand-site.png", alt: "牙科诊所多页品牌官网示意：服务项目、团队、评价、地点与联系信息", fit: "服务项目多、团队较完整、需要长期建立信任的诊所和本地企业。", use: "分页面介绍品牌、团队、服务、案例和地点，让客人逐步了解你的业务。" },
  { number: "04", group: "活动推广", title: "创意落地页", image: "website-landing-page.png", alt: "密室逃脱活动落地页示意：主题体验、价格、场次和预约按钮", fit: "推广新品、单项服务、开业活动或季节促销的商家。", use: "围绕一个主打项目组织画面和信息，引导客人预约、询价或购买。" },
  { number: "05", group: "在线预约", title: "预约站", image: "website-booking.png", alt: "美容工作室预约网站示意：服务选择、日期日历、可预约时间与预约摘要", fit: "美容美甲、按摩、牙科、顾问和课程等按时段提供服务的行业。", use: "让客人自己选择服务、日期和时间并提交预约，减少私信里来回确认。" },
  { number: "06", group: "在线销售", title: "电商站", image: "website-ecommerce.png", alt: "多伦多烘焙店电商网站示意：商品目录、价格、购物车和到店取货结账", fit: "零售、烘焙食品、美妆、礼品等有固定商品可售的商家。", use: "在线展示商品和价格，管理购物车、订单及线上付款或到店自取。" },
  { number: "07", group: "课程交付", title: "在线课程站", image: "website-course.png", alt: "普拉提在线课程平台示意：课程视频、学习进度、章节目录和资料下载", fit: "教练、培训师、顾问和希望把经验做成课程的工作室。", use: "学员付费登录后按章节学习视频、下载资料并查看课程进度。" },
  { number: "08", group: "咨询自动化", title: "AI 客服与 AI 自动评估", image: "website-ai-assessment.png", alt: "屋顶服务网站 AI 客服与项目评估示意：回答常见问题、收集维修需求并转交团队跟进", fit: "重复咨询较多、报价前需要先了解情况的屋顶、水暖、装修及服务类商家。", use: "AI 先回答常见问题并收集项目资料，再交给团队审核和联系客户。" },
];

const prices = [
  ["免费建站", "0元", "只给参加线下聚会的老板：报名后提交店资料，会前做好，现场可用。不参加聚会没有这一项。"],
  ["企业网站", "$199 起", "一个页面说清服务、价格、地址和联系方式。页面越多、功能越多，价格往上走，先报价再开工。"],
  ["品牌官网", "$1,499", "多页完整官网。包含页面搭建和手机版适配，内容素材由你提供，我们负责排版上线。"],
  ["创意落地页 / 预约站 / 电商站 / 在线课程站 / AI 客服与评估", "按范围报价", "这几样差别太大，不报假价。发邮件说清你的店和想做的事，我们回你一口价报价单，点头再开工。"],
] as const;

export function Website() {
  return <Frame>
    <section className={styles.websiteHero}>
      <div className={styles.websiteCopy}>
        <p className={styles.pill}>网站建设</p>
        <h1>客人点进来，<br />几秒看懂<em>你的店</em></h1>
        <p>你的客人大多在手机上看。网站要回答的就四件事：你做什么、在哪、多少钱、下一步怎么找你。下面先把能做的站和价格说清，你再决定。</p>
        <div className={styles.actions}><a className={styles.primary} href="#pricing">看价格表</a></div>
      </div>
      <WebsiteHeroCarousel />
    </section>
    <Section eyebrow="产品线" title="八种站，按你的店选">
      <p className={styles.websiteProductsIntro}>配图是不同网站类型的界面示意，实际内容和视觉会按你的行业与业务定制。</p>
      <div className={styles.websiteProducts}>{products.map((product) => <article className={styles.websiteProduct} key={product.title}>
        <div className={styles.websiteProductImage}>
          <Image src={`/assets/agency-home/${product.image}`} alt={product.alt} width={1536} height={1024} sizes="(max-width: 768px) 100vw, 50vw" />
          <span>{product.group}</span>
        </div>
        <div className={styles.websiteProductBody}>
          <div className={styles.websiteProductHeading}><span>{product.number}</span><h3>{product.title}</h3></div>
          <p><strong>适合谁</strong>{product.fit}</p>
          <p><strong>适合什么业务</strong>{product.use}</p>
        </div>
      </article>)}</div>
    </Section>
    <Section id="pricing" eyebrow="价格表" title="价格写在这里，不用问销售">
      <Prices rows={prices} note="以上为加币价格，HST 另计。域名和邮箱是你的资产，登记在你名下，我们不代持。" />
    </Section>
    <Closing title="说说你的店，拿到建站报价" copy="告诉我们你的行业、服务和网站需要的功能，我们会按页面与功能范围回复建站方案和报价。" primary={["咨询报价", email("咨询网站建设报价 - 我的店")]} />
  </Frame>;
}
