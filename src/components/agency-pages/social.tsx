import Image from "next/image";
import { CarFront, Plus, Route, Search, SlidersHorizontal, Sun } from "lucide-react";
import { Closing, email, Frame, Section } from "./shared";
import styles from "./pages.module.css";

const outputs = [
  ["图文帖", "项目、产品和活动的配图、标题与正文。", "social-delivery-post.png", "美容护理图文内容配图"],
  ["短视频", "竖屏视频、字幕和封面，静音也看得懂。", "social-delivery-video.png", "手机拍摄美容护理短视频"],
  ["选题表", "下月主题和发布时间，制作前先给你确认。", "social-delivery-topics.png", "月度社媒选题规划桌面"],
  ["月度小结", "发布表现、客人反馈和下月调整方向。", "social-delivery-report.png", "社媒月度表现数据复盘"],
];
const calendarPosts: Record<number, readonly { time: string; kind: "post" | "video"; title: string }[]> = {
  2: [{ time: "10:00 AM", kind: "post", title: "冬季护肤小贴士" }, { time: "03:00 PM", kind: "video", title: "本周预约提醒" }],
  5: [{ time: "11:35 AM", kind: "post", title: "认识这项护理" }],
  8: [{ time: "10:10 AM", kind: "video", title: "店里的一天" }, { time: "03:30 PM", kind: "post", title: "护理常见问题" }],
  12: [{ time: "10:40 AM", kind: "post", title: "客人最常问的事" }],
  15: [{ time: "03:40 PM", kind: "video", title: "护理流程短片" }],
  19: [{ time: "09:50 AM", kind: "post", title: "项目细节介绍" }, { time: "01:15 PM", kind: "video", title: "护理室的一角" }],
  22: [{ time: "01:10 PM", kind: "video", title: "护理前后对比" }],
  26: [{ time: "11:30 AM", kind: "post", title: "本月活动预告" }],
  29: [{ time: "09:00 AM", kind: "video", title: "幕后花絮" }],
};
const drafts = [
  ["冬季护肤小贴士", "图文 · Instagram", "social-draft-skin-tips.png", "冬季护肤内容草稿配图"],
  ["美容工作室的一天", "短视频 · TikTok", "social-draft-studio-day.png", "美容工作室日常内容草稿配图"],
  ["精华怎么选？", "图文 · Facebook", "social-draft-serum-guide.png", "护肤精华内容草稿配图"],
  ["护理前先了解这三点", "草稿 · Instagram", "social-draft-treatment-prep.png", "护理准备内容草稿配图"],
];
const workSamples = [
  ["Team Melon", "品牌招聘内容", "team-melon.png", "Team Melon 社媒招聘内容设计组合"],
  ["Maki Sushi", "日料 · 社媒推广", "sushi-promo.png", "寿司餐饮促销海报设计"],
  ["Maki Campaign", "餐饮 · 系列内容", "maki-campaign.png", "Maki Sushi 多款社媒广告内容"],
  ["Food Stories", "餐饮 · 菜品推广", "food-campaign.png", "餐饮品牌菜品推广设计"],
  ["Fitness Studio", "健身 · 训练内容", "fitness-campaign.png", "健身房社媒训练内容设计"],
  ["Home Essentials", "家电 · 产品营销", "appliance-campaign.png", "家电产品社媒营销设计"],
  ["Alpha Market", "数码 · 零售推广", "electronics-campaign.png", "数码零售社媒推广设计"],
  ["Nova Yoga", "瑜伽 · 课程推广", "yoga-campaign.png", "瑜伽课程社媒推广设计"],
];
const industryGroups = [
  ["01", "到店消费", "让附近客人认识你，愿意到店、预约和复购。", ["餐饮", "美容", "美甲", "理发", "按摩", "花店", "宠物美容", "汽车美容"]],
  ["02", "家居与移动服务", "把服务内容、服务区域和预约方式讲明白。", ["屋顶", "园艺", "水暖", "装修", "家装", "搬家", "物流", "扫雪", "换冬胎"]],
  ["03", "专业与健康", "用持续内容建立专业感，让客户知道你能帮什么。", ["会计", "健身", "瑜伽", "普拉提"]],
] as const;
const calendarCells = Array.from({ length: 35 }, (_, index) => index < 4 ? null : index - 3);
const socialCards = [
  ["instagram", "social-card-skincare.png", "护肤客人肖像", "Healthy Skin", "Happier You"],
  ["tiktok", "social-card-studio.png", "温暖明亮的美容工作室", "A little space", "to feel your best"],
  ["facebook", "social-card-product.png", "护肤精华与粉色鲜花", "Your skin", "deserves care"],
];
const quote = email("社媒代运营报价单 - 我的店");

export function Social() {
  return <Frame>
    <section className={styles.hero}><div className={`${styles.container} ${styles.heroGrid}`}>
      <div className={`${styles.heroCopy} ${styles.socialTitle}`}>
        <p className={styles.pill}>社媒代运营</p>
        <h1>每个月有人替你发，<br /><em>管选题，出内容</em></h1>
        <p>你知道要发小红书、发 Instagram，但忙起来就断更，断更就没人记得你。我们按月把图文和短视频排好、发好，你只管把店开好。</p>
        <div className={styles.actions}><a className={styles.primary} href="/samples">先看样品</a></div>
      </div>
      <figure className={styles.socialHeroArt}>
        <div className={styles.socialCardStage}>
          {socialCards.map(([platform, file, alt, lineOne, lineTwo]) => <article className={styles.socialPost} key={platform} tabIndex={0} aria-label={`${lineOne} ${lineTwo}，悬停或聚焦查看大图`}>
            <div className={styles.socialPostPhoto}><Image src={`/assets/agency-home/${file}`} alt={alt} fill sizes="(max-width: 768px) 42vw, 220px" priority /></div>
            <div className={styles.socialPostMeta}>
              <div className={styles.socialPostActions} aria-hidden="true"><span>♥</span><span>♡</span><span>➤</span><Image src={`/brand/social-platforms/${platform}.svg`} alt="" width={28} height={28} /></div>
              <strong>{lineOne}<br />{lineTwo}</strong>
            </div>
          </article>)}
        </div>
      </figure>
    </div></section>
    <Section eyebrow="交付物" title="每月交到你手上的，是这些">
      <div className={styles.calendarDelivery}>
        <div className={styles.calendarBoard} aria-label="2027年1月社媒内容日历预览">
          <div className={styles.calendarTop}><div><strong>内容日历</strong><span>安排、预览并跟进每条社媒内容</span></div></div>
          <div className={styles.calendarWorkspace}>
            <div className={styles.calendarMain}>
              <div className={styles.calendarToolbar}><div className={styles.calendarMonth}><span>‹</span><b>2027年1月</b><span>›</span></div><div className={styles.calendarControls}><span>月视图⌄</span><i><SlidersHorizontal size={12} /></i><b><Plus size={12} /> 新建</b></div></div>
              <div className={styles.calendarGrid}>
                {["周一", "周二", "周三", "周四", "周五", "周六", "周日"].map((day) => <span className={styles.calendarWeekday} key={day}>{day}</span>)}
                {calendarCells.map((day, index) => {
                  const posts = day ? calendarPosts[day] : undefined;
                  return <div className={`${styles.calendarDay} ${posts ? styles.calendarDayPlanned : ""}`} key={index}>
                    {day && <><span className={styles.calendarDate}>{String(day).padStart(2, "0")}</span>{posts?.map((post) => <div className={post.kind === "post" ? styles.calendarPostImage : styles.calendarPostVideo} key={`${post.time}-${post.title}`}><small>{post.time}</small><span><i />{post.title}</span></div>)}</>}
                  </div>;
                })}
              </div>
              <div className={styles.calendarLegend}><span><i className={styles.legendImage} />图文</span><span><i className={styles.legendVideo} />短视频</span></div>
            </div>
            <aside className={styles.calendarDrafts} aria-label="草稿与灵感">
              <div className={styles.draftsHead}><div><strong>草稿与灵感</strong><span>待安排的内容</span></div><span><Search size={13} /></span></div>
              <div className={styles.draftsTabs}><b>内容 <i>15</i></b><span>草稿 <i>8</i></span></div>
              {drafts.map(([title, detail, image, alt], index) => <article className={styles.draftCard} key={title}>
                <div className={styles.draftCardMeta}><span><i /> {index === 3 ? "草稿" : "待排期"}</span><small>刚刚更新</small></div>
                <div className={styles.draftCardBody}><Image src={`/assets/agency-home/${image}`} alt={alt} width={52} height={44} /><div><b>{title}</b><span>{detail}</span></div></div>
              </article>)}
            </aside>
          </div>
          <div className={styles.calendarFoot}><span>示意排期 · 发布前由你确认</span><span>● 已保存</span></div>
        </div>
        <aside className={styles.deliveryPanel} aria-label="每月交付内容">
          <div className={styles.deliveryPanelHead}><div><strong>每月交付</strong><span>内容做好，按计划给你</span></div><b>4 项</b></div>
          {outputs.map(([title, copy, image, alt], index) => <article className={styles.deliveryItem} key={title}>
            <Image src={`/assets/agency-home/${image}`} alt={alt} width={72} height={72} />
            <div><small>{String(index + 1).padStart(2, "0")}</small><h3>{title}</h3><p>{copy}</p></div>
          </article>)}
        </aside>
      </div>
    </Section>
    <section className={styles.section}><div className={styles.container}>
      <div className={styles.modelIntro}><p className={styles.eyebrow}>内容方法</p><h2>车·路·日模型：先想去哪，再决定怎么发</h2></div>
      <div className={styles.methodLayout}>
      <div className={styles.methodLayers}>
        <article className={`${styles.methodLayer} ${styles.modelDay}`}>
          <header><span><Sun size={23} strokeWidth={1.8} /></span><div><small>01 · 终点</small><h3>日，是终点</h3></div></header>
          <p>老板先想清楚要去哪：让新客人认识你、让老客人回来、还是推一个具体活动。目的不同，做法完全不同。很多店一上来就发内容，等于没定终点就踩油门。</p>
          <div className={styles.modelExamples}><span>新客认识</span><span>老客回店</span><span>推广活动</span></div>
        </article>
        <article className={`${styles.methodLayer} ${styles.modelRoute}`}>
          <header><span><Route size={23} strokeWidth={1.8} /></span><div><small>02 · 路线</small><h3>路，是路线</h3></div></header>
          <p>终点定了，再选走哪条路：走高速还是走 local。高速是广告和搜索，花钱买速度，客人今天搜今天到；local 是社媒和口碑，慢，但一路有人看见你、记住你。两条路都通，区别是快慢和成本，要按店的情况选，不是哪条时髦走哪条。</p>
          <div className={styles.modelExamples}><span>高速 · 广告和搜索</span><span>Local · 社媒和口碑</span></div>
        </article>
        <article className={`${styles.methodLayer} ${styles.modelCar}`}>
          <header><span><CarFront size={23} strokeWidth={1.8} /></span><div><small>03 · 内容形式</small><h3>车，是内容形式</h3></div></header>
          <p>最后才选开什么车：图文、短视频、样品页、落地页。车是工具，为路线服务的。先选车再想去哪，就是买了跑车不知道往哪开——这也是大多数代运营的毛病，上来就问你要发几条视频，从没问过你要去哪。</p>
          <div className={styles.modelExamples}><span>图文</span><span>短视频</span><span>样品页</span><span>落地页</span></div>
        </article>
      </div>
      <figure className={styles.methodArtwork}>
        <Image src="/assets/agency-home/social-car-road-day-portrait.png" alt="一辆车沿着蜿蜒公路驶向山间日出的车路日模型插画" width={1024} height={1536} sizes="(max-width: 768px) 100vw, 48vw" />
        <figcaption><strong>车 · 路 · 日</strong><span>先有方向，再选路径，最后出发</span></figcaption>
      </figure>
      </div>
      <div className={styles.modelSummary}><span>一句话</span><strong>先定日 <i>→</i> 再选路 <i>→</i> 最后配车。</strong><b>顺序反了，钱就白花。</b></div>
    </div></section>
    <section className={styles.section}><div className={styles.container}>
      <div className={styles.portfolioHead}>
        <div><p className={styles.eyebrow}>同行样品</p><h2>从内容创意到品牌表达</h2><p>不同行业、不同目标，内容的样子也可以完全不同。</p></div>
        <a className={styles.secondary} href="/samples">看全部样品</a>
      </div>
      <div className={styles.workCarousel} aria-label="自动循环展示社媒内容作品">
        <div className={styles.workTrack}>
          {[0, 1].map((setIndex) => <div className={styles.workSet} key={setIndex} aria-hidden={setIndex === 1}>
            {workSamples.map(([title, industry, image, alt]) => <article className={styles.workCard} key={`${setIndex}-${title}`} tabIndex={setIndex === 0 ? 0 : -1} aria-label={`${title}，${industry}`}>
              <div className={styles.workCover}><Image src={`/assets/agency-home/work-samples/${image}`} alt={alt} fill sizes="(max-width: 768px) 72vw, 240px" /></div>
              <div className={styles.workCaption}><div><small>{industry}</small><h3>{title}</h3></div><span aria-hidden="true">↗</span></div>
            </article>)}
          </div>)}
        </div>
      </div>
      <div className={styles.workTrackHint}><span>作品自动循环 · 悬停可放大</span><i /></div>
      <div className={styles.industryHead}><div><p className={styles.eyebrow}>适合行业</p><h2>本地生意，都可以有自己的内容路线</h2></div><p>不在名单里也没关系。只要客人来自附近、业务靠口碑和复购，都可以聊。</p></div>
      <div className={styles.industryGroups}>
        {industryGroups.map(([number, title, copy, items]) => <article className={styles.industryGroup} key={number}>
          <div className={styles.industryGroupHead}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></div>
          <div className={styles.industryItems}>{items.map((item) => <span key={item}>{item}</span>)}</div>
        </article>)}
      </div>
      <p className={styles.industryFoot}>发邮件说说你的行业和区域，我们会直接告诉你这套方法适不适合。</p>
    </div></section>
    <Closing title="让你的店每个月都有内容持续出现" copy="我们按月替你选题、做图文和短视频、安排发布，再根据客人反馈和内容表现调整下月方向。告诉我们你的行业、区域和目标，我们会推荐适合的服务安排并给你清楚报价。" primary={["咨询报价", quote]} />
  </Frame>;
}
