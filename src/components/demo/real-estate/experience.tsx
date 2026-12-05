"use client";

import { useState, type Dispatch, type FormEvent, type SetStateAction } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Activity, ArrowLeft, ArrowRight, BadgeCheck, CalendarDays, Camera, Check,
  ChevronDown, CircleAlert, ClipboardCheck, FileText, Globe2, House,
  Lightbulb, Mail, MessageCircle, PhoneCall, Radio,
  Search, Send, ShieldCheck, Sparkles, Target, TrendingUp, Video,
} from "lucide-react";
import styles from "./real-estate.module.css";

const stages = [
  { title: "市场与选题", caption: "本月内容方向", icon: Target },
  { title: "资料采集", caption: "来源与素材", icon: Search },
  { title: "双语内容制作", caption: "文案与创意", icon: Sparkles },
  { title: "平台适配", caption: "渠道与格式", icon: Globe2 },
  { title: "排期与推广", caption: "月度内容日历", icon: CalendarDays },
  { title: "表现复盘", caption: "数据与优化", icon: TrendingUp },
];

type AuxiliaryView = "phone" | "sales" | null;

type Topic = { id: string; title: string; angle: string };
type ContentDirection = { id: string; title: string; purpose: string; frequency: number; active: boolean; topics: Topic[] };
type WebsiteSource = { id: string; url: string; scope: string; path: string; limit: number; focus: string[]; instructions: string };

const initialDirections: ContentDirection[] = [
  { id: "market", title: "市场观察", purpose: "用本地趋势解读建立专业信任", frequency: 4, active: true, topics: [
    { id: "m1", title: "GTA 西区月度市场观察", angle: "数据出处与统计周期需附原始报告" },
    { id: "m2", title: "利率变化对买家决策的影响", angle: "以已发布的央行与贷款资料为依据" },
    { id: "m3", title: "Oakville 社区置业问答", angle: "回答团队近期收到的常见问题" },
  ] },
  { id: "education", title: "买家与卖家教育", purpose: "把交易流程讲清楚，减少信息差", frequency: 8, active: true, topics: [
    { id: "e1", title: "首次买房，预批前先准备什么？", angle: "清单式讲解，不承诺贷款结果" },
    { id: "e2", title: "卖房前的房屋整理顺序", angle: "提供可执行建议，避免夸大售价效果" },
  ] },
  { id: "listing", title: "房源内容", purpose: "围绕经纪人提供的房源资料，展示真实卖点", frequency: 6, active: true, topics: [
    { id: "l1", title: "房源亮点：从户型看日常动线", angle: "以确认过的户型和房源资料为准" },
    { id: "l2", title: "邻里生活：周边配套怎么介绍", angle: "只描述可核验的公共配套信息" },
  ] },
  { id: "events", title: "团队活动推广", purpose: "让开放日、讲座和社区活动更容易被发现", frequency: 2, active: true, topics: [
    { id: "a1", title: "周末开放日邀请", angle: "日期、地址和报名方式来自团队活动资料" },
    { id: "a2", title: "首次置业讲座预告", angle: "讲者、主题与席位信息发布前确认" },
  ] },
];

export default function RealEstateExperience() {
  const [stage, setStage] = useState(0);
  const [auxiliary, setAuxiliary] = useState<AuxiliaryView>(null);
  const [connected, setConnected] = useState<string[]>([]);
  const [directions, setDirections] = useState<ContentDirection[]>(initialDirections);
  const [websiteSources, setWebsiteSources] = useState<WebsiteSource[]>([]);
  const [notice, setNotice] = useState("");
  const heading = auxiliary === "phone" ? "AI 客服电话" : auxiliary === "sales" ? "AI 销售" : stages[stage].title;
  const go = (next: number) => { setAuxiliary(null); setStage(Math.max(0, Math.min(stages.length - 1, next))); setNotice(""); };
  const connect = (name: string) => {
    setConnected((old) => old.includes(name) ? old : [...old, name]);
    setNotice(`${name}连接流程演示：已切换为“模拟已连接”；没有请求授权，也没有连接真实账号。`);
  };

  return (
    <main className={styles.shell}>
      <aside className={styles.sidebar}>
        <Link className={styles.brand} href="/demo"><span className={styles.brandMark}>P</span><span>POSTORY<small>REAL ESTATE STUDIO</small></span></Link>
        <div className={styles.workspace}><span className={styles.workspaceIcon}><House size={18}/></span><span>Success Team<small>地产内容工作区</small></span><ChevronDown size={16}/></div>
        <p className={styles.navLabel}>CONTENT WORKFLOW</p>
        <nav className={styles.stageList} aria-label="内容生产流程">
          {stages.map((item, index) => {
            const Icon = item.icon;
            return <button key={item.title} onClick={() => { setAuxiliary(null); setStage(index); setNotice(""); }} className={`${styles.stageButton} ${!auxiliary && stage === index ? styles.activeStage : ""} ${!auxiliary && index < stage ? styles.completedStage : ""}`}>
              <span className={styles.stageIcon}>{!auxiliary && index < stage ? <Check size={17}/> : <Icon size={18}/>}</span>
              <span className={styles.stageText}>{item.title}<small>{item.caption}</small></span>
            </button>;
          })}
        </nav>
        <p className={styles.navLabel}>AI CONVERSATION</p>
        <nav className={styles.aiNav} aria-label="AI 客户沟通工具">
          <button className={`${styles.stageButton} ${auxiliary === "phone" ? styles.activeStage : ""}`} onClick={() => { setAuxiliary("phone"); setNotice(""); }}><span className={styles.stageIcon}><PhoneCall size={18}/></span><span className={styles.stageText}>AI 客服电话<small>来电接待 · 演示</small></span></button>
          <button className={`${styles.stageButton} ${auxiliary === "sales" ? styles.activeStage : ""}`} onClick={() => { setAuxiliary("sales"); setNotice(""); }}><span className={styles.stageIcon}><MessageCircle size={18}/></span><span className={styles.stageText}>AI 销售<small>线索跟进 · 演示</small></span></button>
        </nav>
        <div className={styles.sidebarBottom}><div className={styles.userAvatar}>EC</div><div>Eric Chen<small>内容运营者</small></div><span className={styles.onlineDot}/></div>
      </aside>

      <section className={styles.main}>
        <header className={styles.topbar}><div className={styles.breadcrumb}>工作区 <span>/</span> {auxiliary ? "AI 客户沟通" : "内容生产"} <span>/</span> <b>{heading}</b></div><div className={styles.topActions}><span className={styles.demoPill}><span/> INTERACTIVE DEMO</span><button className={styles.helpButton} onClick={() => setNotice("演示版：界面中的账号、房源、线索和数据均为示意。")}>演示说明</button></div></header>
        <div className={styles.demoNotice}><CircleAlert size={18}/><span><b>交互演示 · 非真实客户项目</b>　房源资料、文案与表现数据均为示意；不连接 MLS、AI 服务、社媒账号、电话或发布接口。页面中的连接与通话操作仅展示产品流程。</span></div>
        <div className={styles.content}>
          <div className={styles.pageHeading}><div><p className={styles.eyebrow}>REAL ESTATE CONTENT ENGINE　/　{auxiliary ? "AI" : `${String(stage + 1).padStart(2, "0")} OF 06`}</p><h1>{heading}</h1><p className={styles.subheading}>{auxiliary === "phone" ? "展示 AI 语音接待如何回应常见问题、记录意向并交接给团队。" : auxiliary === "sales" ? "展示从新线索识别需求、生成跟进建议到转交经纪人的销售辅助流程。" : stage === 0 ? "围绕 GTA 西区市场与团队业务，搭建清晰、有节奏的月度内容组合。" : stage === 2 ? "同一房源主题，分别写成适合小红书和 Instagram 的完整内容。" : stage === 4 ? "查看一整月的内容节奏、渠道安排和活动推广节点。" : stage === 5 ? "把真实发布表现转化成下一轮选题与内容优化。" : `把${stages[stage].caption}接入清晰、可复核的地产内容工作流。`}</p></div><button className={styles.dateButton}><CalendarDays size={17}/> 2026年12月 <ChevronDown size={16}/></button></div>
          {!auxiliary && <div className={styles.progress}><span style={{ width: `${((stage + 1) / stages.length) * 100}%` }}/></div>}
          {auxiliary === "phone" && <StagePhone />}
          {auxiliary === "sales" && <StageSales />}
          {!auxiliary && stage === 0 && <StagePlanning directions={directions} setDirections={setDirections} onStart={() => go(1)} />}
          {!auxiliary && stage === 1 && <StageSources sources={websiteSources} setSources={setWebsiteSources} onStart={() => go(2)} />}
          {!auxiliary && stage === 2 && <StageContent />}
          {!auxiliary && stage === 3 && <StagePlatforms connected={connected} connect={connect} />}
          {!auxiliary && stage === 4 && <StageCalendar />}
          {!auxiliary && stage === 5 && <StageAnalytics />}
          {notice && <div className={styles.inlineNotice}><CircleAlert size={17}/>{notice}</div>}
          <div className={styles.bottomNav}><button className={styles.secondaryButton} onClick={() => auxiliary ? setAuxiliary(null) : go(stage - 1)} disabled={!auxiliary && stage === 0}><ArrowLeft size={17}/> {auxiliary ? "回到内容流程" : "上一步"}</button><span>{auxiliary ? "工作流演示" : `第 ${stage + 1} 步，共 ${stages.length} 步`}</span><button className={styles.primaryButton} onClick={() => auxiliary ? setNotice("该功能目前为交互示意，不会拨打电话或联系真实客户。") : go(stage + 1)} disabled={!auxiliary && stage === stages.length - 1}>{auxiliary ? "体验演示" : "下一环节"}<ArrowRight size={17}/></button></div>
          <footer className={styles.footer}><span>POSTORY REAL ESTATE CONTENT STUDIO</span><span>示意房源 · 不可发布 · 非官方合作演示</span></footer>
        </div>
      </section>
    </main>
  );
}

function StagePlanning({
  directions, setDirections, onStart,
}: {
  directions: ContentDirection[];
  setDirections: Dispatch<SetStateAction<ContentDirection[]>>;
  onStart: () => void;
}) {
  const [selectedId, setSelectedId] = useState(directions[0]?.id ?? "");
  const selected = directions.find((direction) => direction.id === selectedId) ?? directions[0];
  const updateSelected = (patch: Partial<ContentDirection>) => {
    if (!selected) return;
    setDirections((current) => current.map((direction) => direction.id === selected.id ? { ...direction, ...patch } : direction));
  };
  const updateTopic = (topicId: string, patch: Partial<Topic>) => {
    if (!selected) return;
    updateSelected({ topics: selected.topics.map((topic) => topic.id === topicId ? { ...topic, ...patch } : topic) });
  };
  const addTopic = () => updateSelected({ topics: [...(selected?.topics ?? []), { id: `topic-${Date.now()}`, title: "新选题", angle: "补充这个选题希望表达的重点" }] });
  const deleteTopic = (topicId: string) => updateSelected({ topics: selected?.topics.filter((topic) => topic.id !== topicId) ?? [] });
  const addDirection = () => {
    const direction = { id: `direction-${Date.now()}`, title: "新内容方向", purpose: "写下这个方向要服务的目标", frequency: 2, active: true, topics: [{ id: `topic-${Date.now()}`, title: "新选题", angle: "补充这个选题希望表达的重点" }] };
    setDirections((current) => [...current, direction]);
    setSelectedId(direction.id);
  };

  return <div className={styles.planningLayout}>
    <section className={styles.panel}>
      <div className={styles.panelHead}><div><span className={styles.sectionKicker}>MONTHLY EDITORIAL PLAN</span><h2>先定方向，再挑选题</h2><p>方向、目标、频次和选题都可以直接编辑；确定后进入资料准备与内容制作。</p></div><span className={styles.sourceChip}>{directions.filter((direction) => direction.active).length} 个方向启用</span></div>
      <div className={styles.directionEditorLayout}>
        <div className={styles.directionPicker}>
          {directions.map((direction) => <button key={direction.id} className={`${styles.directionChoice} ${selected?.id === direction.id ? styles.selectedDirection : ""}`} onClick={() => setSelectedId(direction.id)}>
            <span className={styles.directionChoiceTop}><b>{direction.title}</b><span>{direction.active ? "已启用" : "已暂停"}</span></span>
            <small>{direction.purpose}</small><span className={styles.directionCount}>{direction.topics.length} 个选题　·　每月约 {direction.frequency} 条</span>
          </button>)}
          <button className={styles.addDirectionButton} onClick={addDirection}><span>＋</span> 添加内容方向</button>
        </div>
        {selected ? <div className={styles.directionDetail}>
          <div className={styles.directionDetailHead}><div><span className={styles.sectionKicker}>EDIT CONTENT DIRECTION</span><h3>编辑方向卡</h3></div><label className={styles.activeToggle}><input type="checkbox" checked={selected.active} onChange={(event) => updateSelected({ active: event.target.checked })}/> 本月启用</label></div>
          <div className={styles.directionFields}><label>方向名称<input value={selected.title} onChange={(event) => updateSelected({ title: event.target.value })}/></label><label>内容目标<textarea rows={2} value={selected.purpose} onChange={(event) => updateSelected({ purpose: event.target.value })}/></label><label className={styles.frequencyField}>本月计划条数<input type="number" min={0} max={31} value={selected.frequency} onChange={(event) => updateSelected({ frequency: Number(event.target.value) })}/></label></div>
          <div className={styles.topicPoolHead}><div><h3>这个方向的选题</h3><p>改写选题和表达角度，也可以删除或新增。</p></div><button className={styles.secondaryButton} onClick={addTopic}>＋ 添加选题</button></div>
          <div className={styles.editableTopicList}>{selected.topics.map((topic, index) => <article className={styles.editableTopic} key={topic.id}><div className={styles.topicNumber}>{String(index + 1).padStart(2, "0")}</div><div className={styles.topicInputs}><label>选题<input value={topic.title} onChange={(event) => updateTopic(topic.id, { title: event.target.value })}/></label><label>表达角度<textarea rows={2} value={topic.angle} onChange={(event) => updateTopic(topic.id, { angle: event.target.value })}/></label></div><button className={styles.deleteTopicButton} onClick={() => deleteTopic(topic.id)} aria-label={`删除选题：${topic.title}`}>删除</button></article>)}{selected.topics.length === 0 && <div className={styles.emptyTopics}>这个方向还没有选题，点击“添加选题”开始整理。</div>}</div>
        </div> : <div className={styles.emptyTopics}>添加一个内容方向，开始规划本月选题。</div>}
      </div>
      <div className={styles.panelFooter}><span><span className={styles.miniDot}/> 方向和选题可直接调整</span><button className={styles.primaryButton} onClick={onStart}>确定方向，继续配置资料 <ArrowRight size={17}/></button></div>
    </section>
    <aside className={styles.sideStack}><div className={styles.insightCard}><span className={styles.insightIcon}><Activity size={18}/></span><span className={styles.sectionKicker}>EDITORIAL FOCUS</span><h3>把团队的本地专业变成选题</h3><p>先一起调整内容方向与选题，整理后进入资料设置与制作，流程保持简单直观。</p><div className={styles.tagRow}><span>可改方向</span><span>可删选题</span></div></div><div className={styles.tipCard}><Lightbulb size={18}/><span><b>每月内容节奏</b><small>频次是产量预期，具体日期在内容制作后排入月历。</small></span></div></aside>
  </div>;
}

function StageSources({
  sources, setSources, onStart,
}: {
  sources: WebsiteSource[];
  setSources: Dispatch<SetStateAction<WebsiteSource[]>>;
  onStart: () => void;
}) {
  const [url, setUrl] = useState("");
  const [scope, setScope] = useState("page");
  const [path, setPath] = useState("/about");
  const [limit, setLimit] = useState(12);
  const [focus, setFocus] = useState<string[]>(["团队与品牌介绍", "房源与服务信息"]);
  const [instructions, setInstructions] = useState("");
  const [error, setError] = useState("");
  const topics = ["团队与品牌介绍", "房源与服务信息", "社区与周边配套", "文章与市场观点", "联系方式与行动入口"];

  const addWebsiteSource = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") throw new Error("只支持 http 或 https 网站地址。");
      if (!focus.length) { setError("请选择至少一种希望采集的内容。"); return; }
      setSources((current) => [...current, { id: `source-${Date.now()}`, url: parsed.toString(), scope, path, limit: scope === "page" ? 1 : limit, focus, instructions }]);
      setUrl(""); setError(""); setInstructions("");
    } catch {
      setError("请输入有效的网站地址，例如 https://example.com/team。");
    }
  };

  return <div className={styles.sourceWorkspace}>
    <section className={styles.panel}>
      <div className={styles.panelHead}><div><span className={styles.sectionKicker}>SOURCE DESK</span><h2>配置网站资料来源</h2><p>填写网址，明确允许查看的页面范围和要提取的信息，避免整站无边界采集。</p></div><span className={styles.sourceChip}>范围可控</span></div>
      <form className={styles.sourceForm} onSubmit={addWebsiteSource}>
        <label className={styles.fullField}>网站地址<input type="url" required value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https://example.com/team 或具体房源页面"/><small>可填官网、房源详情、团队介绍或活动页面。</small></label>
        <fieldset className={styles.scopeField}><legend>采集范围</legend><div className={styles.scopeOptions}><label><input type="radio" name="source-scope" checked={scope === "page"} onChange={() => setScope("page")}/><span><b>只看这个页面</b><small>适合单个房源或活动资料</small></span></label><label><input type="radio" name="source-scope" checked={scope === "path"} onChange={() => setScope("path")}/><span><b>指定目录</b><small>例如官网 /team/ 下的页面</small></span></label><label><input type="radio" name="source-scope" checked={scope === "domain"} onChange={() => setScope("domain")}/><span><b>整个网站</b><small>限定最多采集页面数</small></span></label></div></fieldset>
        {scope === "path" && <label className={styles.fullField}>目录路径<input value={path} onChange={(event) => setPath(event.target.value)} placeholder="/team/"/></label>}
        {scope !== "page" && <label className={styles.limitField}>最多检查页面数<input type="number" min={1} max={50} value={limit} onChange={(event) => setLimit(Number(event.target.value))}/></label>}
        <fieldset className={styles.focusField}><legend>希望提取的内容（可多选）</legend><div className={styles.focusOptions}>{topics.map((topic) => <label key={topic}><input type="checkbox" checked={focus.includes(topic)} onChange={(event) => setFocus((current) => event.target.checked ? [...current, topic] : current.filter((item) => item !== topic))}/>{topic}</label>)}</div></fieldset>
        <label className={styles.fullField}>补充采集要求（选填）<textarea rows={3} value={instructions} onChange={(event) => setInstructions(event.target.value)} placeholder="例如：优先整理团队介绍和 Oakville 服务区域；忽略招聘和隐私政策页面。"/></label>
        {error && <p className={styles.formError}><CircleAlert size={16}/>{error}</p>}
        <div className={styles.formActions}><span>添加后可继续补充其他网址</span><button className={styles.primaryButton} type="submit"><FileText size={16}/> 添加网站来源</button></div>
      </form>
    </section>
    <section className={styles.panel}><div className={styles.panelHead}><div><span className={styles.sectionKicker}>SOURCE LIST</span><h2>已配置来源 <span className={styles.sourceCount}>{sources.length}</span></h2><p>来源和采集范围可以随时调整；下一步开始整理内容。</p></div></div>
      <div className={styles.sourceList}>
        <article className={styles.savedSource}><span className={styles.savedSourceIcon}><House size={18}/></span><div><b>Oakville 示例联排住宅资料</b><small>演示资料 · 非真实挂牌 · 可用作文案视觉示例</small></div><span className={styles.sourceChip}>资料卡</span></article>
        <article className={styles.savedSource}><span className={styles.savedSourceIcon}><MessageCircle size={18}/></span><div><b>Success Team 双语表达参考</b><small>品牌语气与常用表达 · 演示配置</small></div><span className={styles.sourceChip}>品牌参考</span></article>
        {sources.map((source) => <article className={styles.savedSource} key={source.id}><span className={styles.savedSourceIcon}><Globe2 size={18}/></span><div className={styles.savedSourceText}><b>{new URL(source.url).hostname}</b><small>{source.url}</small><small>{source.scope === "page" ? "当前页面" : source.scope === "path" ? `目录 ${source.path} · 最多 ${source.limit} 页` : `整个网站 · 最多 ${source.limit} 页`}</small><small>内容：{source.focus.join("、")}{source.instructions ? ` · 要求：${source.instructions}` : ""}</small></div><button type="button" className={styles.deleteTopicButton} onClick={() => setSources((current) => current.filter((item) => item.id !== source.id))} aria-label={`移除网站来源 ${source.url}`}>移除</button></article>)}
        {sources.length === 0 && <div className={styles.emptySources}>还没有添加网站地址。你也可以先用已有的演示资料继续。</div>}
      </div>
      <div className={styles.noteStrip}><ShieldCheck size={18}/><span><b>演示边界</b>　当前只保存网址、范围和内容要求；不会访问网站、下载页面或自动生成真实资料。</span></div>
      <div className={styles.sourceStart}><span>方向和选题已整理好，资料来源也可以继续补充。</span><button className={styles.primaryButton} onClick={onStart}>完成设置，开始制作 <ArrowRight size={17}/></button></div>
    </section>
  </div>;
}

function StageContent() {
  return <div className={styles.socialPreviewGrid}>
    <article className={styles.phonePreview}><div className={styles.phoneShell}><div className={styles.phoneNotch}/><div className={styles.socialTop}><span>9:41</span><b>小红书</b><span>•••</span></div><div className={styles.socialAccount}><span className={styles.accountAvatar}>SL</span><span><b>Success Team · GTA 西区</b><small>Oakville · 房产与生活</small></span><button>关注</button></div><div className={styles.socialImage}><Image src="/demo/real-estate/oakville-living-sample.png" alt="虚构 Oakville 联排住宅室内示意图" fill sizes="(max-width: 700px) 70vw, 300px"/><span>虚构房源示意</span></div><div className={styles.socialCopy}><h3>在 Oakville，看见一种更从容的日常</h3><p>好的家，不只是一张户型图。它也关乎早晨出门是否顺手、家人能不能各有空间，以及周末回家后，终于可以慢下来。</p><p>这套 Oakville 联排住宅的内容示例，想从生活体验出发，带你看看挑选家庭住宅时，除了面积，还可以留意哪些细节。</p><p>正在考虑 GTA 西区？欢迎私信聊聊你的时间安排与置业计划。</p><div className={styles.socialTags}>#Oakville生活 #GTA买房 #家庭住宅 #看房笔记</div></div><div className={styles.socialActions}><span>♡　喜欢</span><span>☆　收藏</span><span>◯　评论</span></div><div className={styles.phoneHome}/></div><div className={styles.previewCaption}><span className={styles.platformIcon}>小</span><span><b>小红书图文</b><small>中文种草笔记 · 封面 + 正文 + 话题</small></span></div></article>
    <article className={styles.phonePreview}><div className={`${styles.phoneShell} ${styles.igPhone}`}><div className={styles.phoneNotch}/><div className={styles.socialTop}><span>9:41</span><b>Instagram</b><span>•••</span></div><div className={styles.socialAccount}><span className={`${styles.accountAvatar} ${styles.igAvatar}`}>SL</span><span><b>successteam.gta</b><small>Oakville, Ontario</small></span><span>•••</span></div><div className={styles.socialImage}><Image src="/demo/real-estate/oakville-living-sample.png" alt="Fictional Oakville home interior sample" fill sizes="(max-width: 700px) 70vw, 300px"/><span>FICTIONAL LISTING SAMPLE</span></div><div className={styles.igActionRow}><span>♡　◯　➤</span><span>▢</span></div><div className={styles.igCopy}><b>successteam.gta</b> A home is more than a floor plan. It’s the calm start to a weekday, room for everyone’s routines, and a place to slow down when the weekend arrives.<br/><br/>Our fictional Oakville listing is a reminder to look beyond square footage and think about how a home can support the life you want to build.<br/><br/><span>#OakvilleRealEstate #GTALiving #HomeSearch</span></div><div className={styles.igMeta}>View comments<br/>2 days ago</div><div className={styles.phoneHome}/></div><div className={styles.previewCaption}><span className={`${styles.platformIcon} ${styles.igPlatform}`}><Camera size={17}/></span><span><b>Instagram Feed</b><small>English caption · Lifestyle-led listing story</small></span></div></article>
    <div className={styles.noteStrip}><ShieldCheck size={18}/><span><b>双语原创，不是逐句翻译</b>　中文侧重生活场景与实用价值；英文侧重叙事氛围与品牌语气。图片为生成的虚构示意素材，不对应真实房源。</span></div>
  </div>;
}

function StagePlatforms({ connected, connect }: { connected: string[]; connect: (name: string) => void }) {
  const platforms = [
    { name: "小红书", detail: "图文笔记 / 竖版封面", output: "原创笔记 · 自动发布路线", icon: <span className={styles.platformLetter}>小</span>, type: "auto" },
    { name: "微信视频号", detail: "竖屏视频 / 口播脚本", output: "视频素材与文案", icon: <Video size={21}/>, type: "manual" },
    { name: "Instagram", detail: "Reels / Carousel / Feed", output: "英文文案 · 视觉素材", icon: <Camera size={21}/>, type: "connect" },
    { name: "Facebook", detail: "Feed / Event / 社区贴文", output: "双语贴文 · 活动推广", icon: <span className={styles.platformLetter}>f</span>, type: "connect" },
    { name: "Email", detail: "英文邮件 / 客户简报", output: "邮件主题 · 正文 · CTA", icon: <Mail size={21}/>, type: "connect" },
  ];
  return <section className={styles.panel}><div className={styles.panelHead}><div><span className={styles.sectionKicker}>CHANNEL ADAPTATION & DELIVERY</span><h2>每个平台有自己的内容与发布路径</h2><p>不是复制粘贴：平台格式、内容语气和交付方式各自适配。</p></div></div><div className={styles.platformCards}>{platforms.map((platform) => { const isConnected = connected.includes(platform.name); return <div className={styles.platformCard} key={platform.name}><span className={styles.platformCardIcon}>{platform.icon}</span><span className={styles.platformInfo}><b>{platform.name}</b><small>{platform.detail}</small><small className={styles.platformOutput}>{platform.output}</small></span>{platform.type === "connect" ? <button className={isConnected ? styles.connectedButton : styles.connectButton} onClick={() => { if (!isConnected) { connect(platform.name); } }}>{isConnected ? <><BadgeCheck size={16}/> 已连接（模拟）</> : <>连接{platform.name}<ArrowRight size={15}/></>}</button> : <span className={platform.type === "auto" ? styles.autoStatus : styles.manualStatus}>{platform.type === "auto" ? <><Sparkles size={15}/> 自动发布</> : <><Send size={15}/> 手动发布</>}</span>}</div>; })}</div><div className={styles.noteStrip}><Globe2 size={18}/><span>小红书：自动发布路线　·　微信视频号：手动发布　·　Instagram、Facebook、Email：连接后进入对应交付流程。此演示不实际授权或发布。</span></div></section>;
}

function StageCalendar() {
  const weeks = [
    [null, null, 1, 2, 3, 4, 5], [6, 7, 8, 9, 10, 11, 12], [13, 14, 15, 16, 17, 18, 19], [20, 21, 22, 23, 24, 25, 26], [27, 28, 29, 30, 31, null, null],
  ];
  const posts: Record<number, { label: string; kind: string }[]> = {
    2: [{ label: "GTA 西区市场观察", kind: "market" }],
    4: [{ label: "小红书 · 买房问答", kind: "social" }],
    7: [{ label: "Oakville 示例房源", kind: "listing" }],
    9: [{ label: "IG · Home story", kind: "social" }],
    11: [{ label: "周末开放日推广", kind: "event" }],
    14: [{ label: "视频号 · 看房清单", kind: "video" }],
    16: [{ label: "卖家准备指南", kind: "market" }],
    18: [{ label: "Facebook · 社区贴文", kind: "social" }],
    21: [{ label: "Oakville 示例房源", kind: "listing" }],
    23: [{ label: "Email · 月度市场简报", kind: "email" }],
    25: [{ label: "节日问候内容", kind: "social" }],
    28: [{ label: "年末市场回顾", kind: "market" }],
    30: [{ label: "一月选题预告", kind: "market" }],
  };
  return <section className={styles.panel}><div className={styles.panelHead}><div><span className={styles.sectionKicker}>MONTHLY CONTENT CALENDAR</span><h2>2026 年 12 月内容排期</h2><p>全月内容一览 · 主题与渠道交错安排 · 房源及活动节点按实际资料更新</p></div><div className={styles.calendarControls}><button aria-label="上个月">‹</button><b>2026年12月</b><button aria-label="下个月">›</button></div></div><div className={styles.calendarLegend}><span><i className={styles.legendSocial}/>社媒内容</span><span><i className={styles.legendListing}/>房源推广</span><span><i className={styles.legendEvent}/>活动推广</span><span><i className={styles.legendMarket}/>市场教育</span></div><div className={styles.monthGrid}><div className={styles.weekdays}>{["周日", "周一", "周二", "周三", "周四", "周五", "周六"].map((day) => <span key={day}>{day}</span>)}</div>{weeks.map((week, wi) => <div className={styles.monthWeek} key={wi}>{week.map((day, di) => <div className={`${styles.monthDay} ${day ? "" : styles.outsideDay}`} key={`${wi}-${di}`}><span className={styles.monthDate}>{day ?? (wi === 0 ? 29 + di : di - 4)}</span>{day && posts[day]?.map((post) => <div className={`${styles.monthEvent} ${styles[post.kind]}`} key={post.label}>{post.label}</div>)}</div>)}</div>)}</div><div className={styles.calendarSummary}><span><b>13</b> 条内容主题</span><span><b>4</b> 个平台 / 渠道</span><span><b>1</b> 个活动推广主题</span><span className={styles.demoOnly}>示意月历 · 不会自动发布</span></div><div className={styles.noteStrip}><CalendarDays size={18}/><span>开放日和房源推广内容会跟随团队确认的真实日期与挂牌状态调整；当前日历仅展示月度编排方式。</span></div></section>;
}

function StageAnalytics() {
  const metrics: Array<[string, string, string, typeof FileText]> = [
    ["内容完成", "13", "本月计划主题", FileText],
    ["待团队审核", "3", "需要确认资料", ClipboardCheck],
    ["已发布", "—", "演示未发布", Radio],
    ["互动表现", "—", "无真实账号数据", Activity],
  ];
  return <><div className={styles.metricGrid}>{metrics.map(([label, value, note, Icon]) => <div className={styles.metricCard} key={label}><span>{label}</span><Icon size={18}/><b>{value}</b><small>{note}</small></div>)}</div><section className={styles.panel}><div className={styles.panelHead}><div><span className={styles.sectionKicker}>LEARNING LOOP</span><h2>用真实反馈优化下一月</h2><p>把团队收到的问题和渠道表现带回选题会，形成持续改进的内容循环。</p></div><span className={styles.sourceChip}>分析模板示意</span></div><div className={styles.reviewList}><div><span className={styles.reviewNumber}>01</span><span><b>哪些主题带来有效咨询？</b><small>区分内容互动与买家 / 卖家真实意向</small></span></div><div><span className={styles.reviewNumber}>02</span><span><b>不同语言与渠道的受众关注什么？</b><small>比较双语内容对话题、收藏和咨询的影响</small></span></div><div><span className={styles.reviewNumber}>03</span><span><b>下个月哪些问题值得优先回答？</b><small>把客户常见问题变成持续更新的实用内容</small></span></div></div><div className={styles.noteStrip}><TrendingUp size={18}/><span>演示未连接任何账号，不展示虚构的浏览量、线索量或转化成果。</span></div></section></>;
}

function StagePhone() {
  return <div className={styles.auxGrid}><div className={styles.panel}><span className={styles.sectionKicker}>AI PHONE ASSISTANT · DEMO</span><h2>来电接待示意</h2><p className={styles.auxLead}>AI 可先了解来电者需求，回答团队提供的常见问题，并把需要经纪人跟进的事项整理成摘要。</p><div className={styles.callCard}><div className={styles.callAvatar}><PhoneCall size={23}/></div><div><b>Oakville 买家来电 · 示例对话</b><small>00:42 · 虚构内容</small></div><span className={styles.callState}><i/> 通话示意</span></div><div className={styles.transcript}><div><span className={styles.aiSpeaker}>AI 助手</span><p>您好，感谢致电 Success Team。我可以帮您了解购房流程，或为您记录看房需求。请问您目前主要关注哪个区域？</p></div><div><span className={styles.callerSpeaker}>来电者</span><p>我想在 Oakville 看三房的房子，想了解下一步怎么安排。</p></div><div><span className={styles.aiSpeaker}>AI 助手</span><p>我可以先为您记录区域和房型偏好，再请团队成员与您确认时间和具体房源。方便留下您的称呼与联系时间吗？</p></div></div></div><aside className={styles.panel}><span className={styles.sectionKicker}>CALL SUMMARY</span><h2>通话重点摘要</h2><ul className={styles.summaryList}><li><Check size={17}/>意向区域：Oakville（来电者提供）</li><li><Check size={17}/>房型偏好：三房（来电者提供）</li><li><CircleAlert size={17}/>预算与时间：尚未确认</li><li><ArrowRight size={17}/>下一步：经纪人联系并确认看房需求</li></ul><div className={styles.noteStrip}><ShieldCheck size={18}/><span>AI 仅依据团队批准的知识库回答；价格、房源状态和专业建议须交给经纪人确认。</span></div></aside></div>;
}

function StageSales() {
  return <div className={styles.auxGrid}><div className={styles.panel}><span className={styles.sectionKicker}>AI SALES ASSISTANT · DEMO</span><h2>线索跟进工作台</h2><p className={styles.auxLead}>整理客户需求、推荐下一步跟进动作，并起草个性化沟通内容，由团队成员审核后发送。</p><div className={styles.leadProfile}><span className={styles.leadAvatar}>JM</span><span><b>Jordan M. · 示例买家线索</b><small>来源：开放日咨询 · 仅供界面演示</small></span><span className={styles.statusWait}>需人工确认</span></div><div className={styles.leadIntent}><b>客户需求摘要</b><p>“计划未来 3–6 个月在 Oakville 置业，想了解首次购房流程，偏好有户外空间的家庭住宅。”</p><span>这些意向信息均为虚构样例</span></div><div className={styles.draftReply}><div><Sparkles size={17}/> AI 跟进草稿 <span>待审核</span></div><p>Hi Jordan, it was great meeting you at the open house. I’d be happy to walk you through the first-time home buying process in Oakville and learn more about what outdoor space means for you. Would a short introductory call next week work?</p><button className={styles.secondaryButton}><FileText size={16}/> 编辑跟进草稿</button></div></div><aside className={styles.panel}><span className={styles.sectionKicker}>SUGGESTED NEXT STEPS</span><h2>建议跟进动作</h2><div className={styles.nextStepList}><div><span>1</span><span><b>确认客户联系偏好</b><small>电话 / Email · 由团队补充</small></span></div><div><span>2</span><span><b>发送首次置业指南</b><small>使用团队审核过的资料</small></span></div><div><span>3</span><span><b>安排经纪人初次沟通</b><small>AI 提供草稿，不自动发送</small></span></div></div><div className={styles.noteStrip}><ShieldCheck size={18}/><span>演示不连接 CRM、不发送邮件，也不会联系任何客户。</span></div></aside></div>;
}
