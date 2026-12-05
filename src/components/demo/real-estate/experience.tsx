"use client";

import { useState } from "react";
import {
  Activity, ArrowLeft, ArrowRight, BadgeCheck, CalendarDays, Camera, Check,
  ChevronDown, CircleAlert, ClipboardCheck, FileText, Globe2, House,
  Lightbulb, ListChecks, MessageSquareText, Radio, Search, ShieldCheck,
  Sparkles, Target, TrendingUp,
} from "lucide-react";
import Link from "next/link";
import styles from "./real-estate.module.css";

const stages = [
  { title: "市场与选题", caption: "本周内容方向", icon: Target },
  { title: "资料采集", caption: "来源与素材", icon: Search },
  { title: "双语内容制作", caption: "文案与创意", icon: Sparkles },
  { title: "事实核验", caption: "发布前把关", icon: ShieldCheck },
  { title: "平台适配", caption: "渠道与格式", icon: Globe2 },
  { title: "排期与推广", caption: "内容日历", icon: CalendarDays },
  { title: "表现复盘", caption: "数据与优化", icon: TrendingUp },
];

const facts = [
  ["房屋类型", "Freehold Townhouse"],
  ["卧室 / 卫生间", "3 bed · 3 bath"],
  ["室内面积", "1,650 sq ft"],
  ["标价", "$899,000 CAD"],
  ["地址与挂牌状态", "示例信息，待经纪人确认"],
];

export default function RealEstateExperience() {
  const [stage, setStage] = useState(0);
  const [checked, setChecked] = useState<boolean[]>([false, false, false, false, false]);
  const [notice, setNotice] = useState("");
  const verified = checked.every(Boolean);
  const go = (next: number) => { setStage(Math.max(0, Math.min(stages.length - 1, next))); setNotice(""); };

  return (
    <main className={styles.shell}>
      <aside className={styles.sidebar}>
        <Link className={styles.brand} href="/demo"><span className={styles.brandMark}>P</span><span>POSTORY<small>REAL ESTATE STUDIO</small></span></Link>
        <div className={styles.workspace}><span className={styles.workspaceIcon}><House size={17}/></span><span>Success Team<small>地产内容工作区</small></span><ChevronDown size={15}/></div>
        <p className={styles.navLabel}>CONTENT WORKFLOW</p>
        <nav className={styles.stageList} aria-label="内容生产流程">
          {stages.map((item, index) => {
            const Icon = item.icon;
            return <button key={item.title} onClick={() => go(index)} className={`${styles.stageButton} ${stage === index ? styles.activeStage : ""} ${index < stage ? styles.completedStage : ""}`}>
              <span className={styles.stageIcon}>{index < stage ? <Check size={16}/> : <Icon size={16}/>}</span>
              <span className={styles.stageText}>{item.title}<small>{item.caption}</small></span>
              {index === 3 && <span className={styles.gateDot}/ >}
            </button>;
          })}
        </nav>
        <div className={styles.sidebarBottom}><div className={styles.userAvatar}>EC</div><div>Eric Chen<small>内容运营者</small></div><span className={styles.onlineDot}/></div>
      </aside>

      <section className={styles.main}>
        <header className={styles.topbar}><div className={styles.breadcrumb}>工作区 <span>/</span> 内容生产 <span>/</span> <b>{stages[stage].title}</b></div><div className={styles.topActions}><span className={styles.demoPill}><span/> INTERACTIVE DEMO</span><button className={styles.helpButton}>演示说明</button></div></header>
        <div className={styles.demoNotice}><CircleAlert size={16}/><span><b>交互演示 · 非真实客户项目</b>　房源资料、文案与表现数据均为虚构示意；不连接 MLS、AI 服务、社媒账号或发布接口，所有更改只保存在当前页面状态。</span></div>
        <div className={styles.content}>
          <div className={styles.pageHeading}><div><p className={styles.eyebrow}>REAL ESTATE CONTENT ENGINE　/　{String(stage + 1).padStart(2, "0")} OF 07</p><h1>{stages[stage].title}</h1><p className={styles.subheading}>{stage === 0 ? "围绕本地市场信号，规划兼顾买家教育与房源推广的内容组合。" : stage === 3 ? "所有具体房源信息都要回到经纪人确认的原始资料，才可进入排期。" : stage === 6 ? "示意指标用于展示复盘方式，不代表真实账号表现或业务成果。" : `把${stages[stage].caption}接入清晰、可复核的地产内容工作流。`}</p></div><button className={styles.dateButton}><CalendarDays size={15}/> 2026年12月第1周 <ChevronDown size={14}/></button></div>
          <div className={styles.progress}><span style={{ width: `${((stage + 1) / 7) * 100}%` }}/></div>
          {stage === 0 && <StagePlanning onStart={() => go(1)} />}
          {stage === 1 && <StageSources />}
          {stage === 2 && <StageContent />}
          {stage === 3 && <section className={styles.panel}><div className={styles.panelHead}><div><span className={styles.sectionKicker}>PRE-PUBLISH CONTROL</span><h2>逐项核对房源事实</h2><p>示例值仅用于展示核验交互。请勿复制发布；真实工作流应以经纪人提供并确认的 MLS/挂牌文件为准。</p></div><span className={verified ? styles.statusGood : styles.statusWait}>{verified ? <><BadgeCheck size={14}/> 全部已核对</> : <><ShieldCheck size={14}/> {checked.filter(Boolean).length}/5 项已核对</>}</span></div><div className={styles.factList}>{facts.map(([label, value], index) => <label className={styles.factRow} key={label}><span className={styles.factCheck}><input type="checkbox" checked={checked[index]} onChange={(e) => setChecked((old) => old.map((v, i) => i === index ? e.target.checked : v))}/><span>{checked[index] && <Check size={12}/>}</span></span><span className={styles.factLabel}>{label}</span><span className={styles.factValue}>{value}</span><span className={index === 4 ? styles.sourcePending : styles.sourceChip}>{index === 4 ? "待确认" : "示例资料"}</span></label>)}</div><div className={verified ? styles.approvedBanner : styles.warningBanner}>{verified ? <><BadgeCheck size={18}/><span><b>演示核验完成</b><small>只表示你完成了界面操作，不代表事实已由客户或经纪人确认。</small></span></> : <><CircleAlert size={18}/><span><b>核验未完成，不能进入发布排期</b><small>请逐项确认资料来源。真实服务中，任何未确认的价格、面积、状态或卖点都必须留空。</small></span></>}</div><div className={styles.panelFooter}><span>核验记录　{checked.filter(Boolean).length} 项已勾选 · 当前演示会话</span><button className={styles.primaryButton} onClick={() => verified ? (setNotice("演示状态：已通过界面核验，可继续查看平台适配。"), go(4)) : setNotice("还有事实项未核对，不能继续到排期步骤。")}>确认并继续 <ArrowRight size={16}/></button></div>{notice && <p className={styles.inlineNotice}>{notice}</p>}</section>}
          {stage === 4 && <StagePlatforms />}
          {stage === 5 && <StageCalendar verified={verified} />}
          {stage === 6 && <StageAnalytics />}
          <div className={styles.bottomNav}><button className={styles.secondaryButton} onClick={() => go(stage - 1)} disabled={stage === 0}><ArrowLeft size={15}/> 上一步</button><span>第 {stage + 1} 步，共 7 步</span><button className={styles.primaryButton} onClick={() => stage === 3 && !verified ? setNotice("先完成所有房源事实核对，再查看下一环节。") : go(stage + 1)} disabled={stage === 6}>{stage === 3 ? "核验后继续" : "下一环节"}<ArrowRight size={15}/></button></div>
          <footer className={styles.footer}><span>POSTORY REAL ESTATE CONTENT STUDIO</span><span>示意房源 · 不可发布 · 非官方合作演示</span></footer>
        </div>
      </section>
    </main>
  );
}

function StagePlanning({ onStart }: { onStart: () => void }) {
  return <div className={styles.dashboardGrid}><div className={styles.panel}><div className={styles.panelHead}><div><span className={styles.sectionKicker}>WEEKLY EDITORIAL PLAN</span><h2>本周内容支柱</h2><p>兼顾市场专业度、潜在客户教育与房源曝光。</p></div><button className={styles.iconButton}><ListChecks size={17}/></button></div><div className={styles.pillarList}><div><span className={`${styles.pillarIcon} ${styles.purple}`}><Lightbulb size={17}/></span><span><b>市场观察</b><small>用公开数据解释本地趋势</small></span><strong>2 条</strong></div><div><span className={`${styles.pillarIcon} ${styles.blue}`}><MessageSquareText size={17}/></span><span><b>买家教育</b><small>首次置业与购房流程问答</small></span><strong>2 条</strong></div><div><span className={`${styles.pillarIcon} ${styles.rose}`}><House size={17}/></span><span><b>房源故事</b><small>以已核验资料介绍示例房源</small></span><strong>2 条</strong></div><div><span className={`${styles.pillarIcon} ${styles.orange}`}><Radio size={17}/></span><span><b>活动推广</b><small>开放日 / 讲座信息须先确认</small></span><strong>1 条</strong></div></div><div className={styles.panelFooter}><span><span className={styles.miniDot}/> 7 个内容主题 · 示意计划</span><button className={styles.primaryButton} onClick={onStart}>查看内容来源 <ArrowRight size={15}/></button></div></div><aside className={styles.sideStack}><div className={styles.insightCard}><span className={styles.insightIcon}><Activity size={17}/></span><span className={styles.sectionKicker}>LOCAL SIGNAL</span><h3>Oakville 市场问答</h3><p>将团队常见客户问题整理成短内容。此处没有接入实时市场数据。</p><div className={styles.tagRow}><span>买家教育</span><span>本地内容</span></div></div><div className={styles.tipCard}><Lightbulb size={16}/><span><b>内容策略提示</b><small>先建立信任与专业度，再安排具体房源推广。市场数字发布前需核对来源与日期。</small></span></div></aside></div>;
}

function StageSources() {
  return <section className={styles.panel}><div className={styles.panelHead}><div><span className={styles.sectionKicker}>SOURCE DESK</span><h2>资料来源与素材清单</h2><p>每条对外内容关联来源、负责人和确认状态，方便回溯。</p></div><button className={styles.secondaryButton}><FileText size={15}/> 添加资料（演示）</button></div><div className={styles.sourceGrid}><div className={styles.sourceCard}><div className={styles.sourceType}>LISTING BRIEF</div><div className={styles.sourceTitle}>Oakville 示例联排住宅</div><div className={styles.sourceMeta}>演示资料 · 不是真实挂牌</div><div className={styles.sourceBottom}><span className={styles.statusWait}>待经纪人确认</span><span>5 个字段</span></div></div><div className={styles.sourceCard}><div className={styles.sourceType}>TEAM BRAND</div><div className={styles.sourceTitle}>双语品牌表达指南</div><div className={styles.sourceMeta}>示意配置 · 团队可编辑</div><div className={styles.sourceBottom}><span className={styles.sourceChip}>可用于文案风格</span><span>中 / 英</span></div></div><div className={styles.sourceCard}><div className={styles.sourceType}>EVENT BRIEF</div><div className={styles.sourceTitle}>周末开放日（示意）</div><div className={styles.sourceMeta}>日期、地址需由团队补充</div><div className={styles.sourceBottom}><span className={styles.sourcePending}>信息不完整</span><span>活动推广</span></div></div></div><div className={styles.noteStrip}><ClipboardCheck size={17}/><span><b>来源原则</b>　没有原始文件或明确负责人确认的数字、房源状态和活动信息，不进入可发布文案。</span></div></section>;
}

function StageContent() {
  return <div className={styles.contentGrid}><article className={styles.copyCard}><div className={styles.copyHeader}><span className={styles.platformIcon}>小</span><div><b>小红书图文</b><small>中文 · 买家教育 / 房源故事</small></div><span className={styles.draftTag}>草稿示例</span></div><h3>Oakville 联排住宅，适合怎样的生活节奏？</h3><p>从通勤、社区配套和居住空间出发，整理看房时值得关注的几个问题。文中房屋参数均为演示数据，发布前需以经纪人确认的挂牌资料为准。</p><div className={styles.hashtags}>#Oakville生活　#GTA地产　#看房笔记</div><div className={styles.copyMeta}><span><FileText size={14}/> 约 132 字</span><span>待事实核验</span></div></article><article className={styles.copyCard}><div className={styles.copyHeader}><span className={styles.platformIcon} style={{background:"#e8f0f7",color:"#326184"}}>EN</span><div><b>Instagram caption</b><small>English · Listing showcase</small></div><span className={styles.draftTag}>DRAFT</span></div><h3>A closer look at Oakville living</h3><p>Thoughtful spaces, everyday convenience, and a neighbourhood worth exploring. This sample caption uses fictional listing details for demonstration only. Verify all property facts with the listing agent before publishing.</p><div className={styles.hashtags}>#OakvilleRealEstate　#GTAHomes</div><div className={styles.copyMeta}><span><Camera size={14}/> Caption + visual brief</span><span>Fact check required</span></div></article><div className={styles.noteStrip}><ShieldCheck size={17}/><span><b>AI 辅助，人负责核验</b>　展示的是内容结构和事实来源工作方式；此演示未实际调用 AI，也不生成真实房源事实。</span></div></div>;
}

function StagePlatforms() {
  return <section className={styles.panel}><div className={styles.panelHead}><div><span className={styles.sectionKicker}>CHANNEL ADAPTATION</span><h2>按平台调整表达方式</h2><p>同一主题拆分为不同内容格式，而非原文复制多发。</p></div><span className={styles.sourceChip}>账号未连接 · 演示</span></div><div className={styles.channelTable}><div className={styles.tableHeader}><span>渠道</span><span>内容形式</span><span>本次产出</span><span>账号状态</span></div>{[["小红书", "图文 / 竖版封面", "中文笔记 + 话题", "手动发布"], ["微信视频号", "竖屏短视频", "中文口播脚本", "手动发布"], ["Instagram", "Reel / Carousel", "英文 Caption + 分镜", "未连接"], ["Facebook", "Feed / Event", "双语社区贴文", "未连接"], ["Email", "英文推广邮件", "主题行 + 正文", "草稿导出"]].map((row) => <div className={styles.tableRow} key={row[0]}>{row.map((cell, i) => <span key={cell} className={i === 3 ? styles.tableStatus : ""}>{cell}</span>)}</div>)}</div><div className={styles.noteStrip}><Globe2 size={17}/><span>所有账号连接状态均为示意。演示不读取或授权任何社媒账号；实际交付方式可按客户团队现有流程安排。</span></div></section>;
}

function StageCalendar({ verified }: { verified: boolean }) {
  return <section className={styles.panel}><div className={styles.panelHead}><div><span className={styles.sectionKicker}>CONTENT CALENDAR</span><h2>本周内容排期</h2><p>核验完成前，具体房源内容保持草稿，不会进入发布状态。</p></div><span className={verified ? styles.statusGood : styles.statusWait}>{verified ? "核验闸门：演示通过" : "核验闸门：未通过"}</span></div><div className={styles.calendarGrid}>{["周一", "周二", "周三", "周四", "周五"].map((day, index) => <div className={styles.dayColumn} key={day}><span>{day}<small>12/{7 + index}</small></span>{index % 2 === 0 ? <div className={`${styles.calendarItem} ${index === 2 && !verified ? styles.lockedItem : ""}`}><span>{index === 0 ? "市场观察" : index === 2 ? "示例房源" : "买家教育"}</span><small>{index === 2 && !verified ? "待事实核验" : "草稿 · 不会自动发布"}</small></div> : <div className={styles.emptySlot}>未安排内容</div>}</div>)}</div><div className={styles.noteStrip}><CalendarDays size={17}/><span>这是一张界面示意日历。当前演示不能创建真实排期、导出素材或发布内容。</span></div></section>;
}

function StageAnalytics() {
  return <><div className={styles.metricGrid}>{[["内容完成", "6 / 7", "+1 草稿", FileText], ["待审核", "3", "需团队确认", ClipboardCheck], ["已发布", "—", "此演示未发布", Radio], ["互动表现", "—", "无真实账号数据", Activity]].map(([label, value, note, Icon]: any) => <div className={styles.metricCard} key={label}><span>{label}</span><Icon size={17}/><b>{value}</b><small>{note}</small></div>)}</div><section className={styles.panel}><div className={styles.panelHead}><div><span className={styles.sectionKicker}>LEARNING LOOP</span><h2>复盘要回答的问题</h2><p>以团队可见的真实平台数据为依据，调整下一轮选题。</p></div><span className={styles.sourceChip}>分析模板示意</span></div><div className={styles.reviewList}><div><span className={styles.reviewNumber}>01</span><span><b>哪些主题带来有效咨询？</b><small>区分浏览互动与真实买家 / 卖家意向</small></span></div><div><span className={styles.reviewNumber}>02</span><span><b>中英文内容分别触达谁？</b><small>比较不同平台与受众的内容反馈</small></span></div><div><span className={styles.reviewNumber}>03</span><span><b>下一周如何优化内容组合？</b><small>保留有效主题，补充客户常问的问题</small></span></div></div><div className={styles.noteStrip}><TrendingUp size={17}/><span>未接入团队账号，因此没有展示或推断浏览量、线索量、转化率等业务结果。</span></div></section></>;
}
