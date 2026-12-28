"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./pages.module.css";

const slides = [
  { title: "ODDLY BEAUTY · 指甲油系列活动视觉", kind: "社媒创意", image: "oddly-beauty.png", alt: "ODDLY BEAUTY 指甲油系列社交媒体活动视觉" },
  { title: "Espaço Bianca Castro · 美甲内容", kind: "社媒内容", image: "bianca-castro.png", alt: "Espaço Bianca Castro 美甲社交媒体内容拼图" },
  { title: "Power A · 网球训练网站", kind: "网站设计", image: "power-a.png", alt: "Power A 网球训练网站首页设计" },
  { title: "Carvia · 汽车租赁后台", kind: "产品界面", image: "carvia.png", alt: "Carvia 汽车租赁后台界面" },
  { title: "Heft · 购物规划应用", kind: "产品界面", image: "heft.png", alt: "Heft 购物规划移动应用界面" },
  { title: "REP CULT · 健身网站", kind: "网站设计", image: "rep-cult.png", alt: "REP CULT 健身俱乐部网站首页设计" },
  { title: "预约管理 · 医疗日历", kind: "产品界面", image: "medical-appointments.png", alt: "医疗预约日历管理界面" },
  { title: "PWT Location · 预约管理", kind: "产品界面", image: "pwt-location.png", alt: "PWT Location 预约管理后台界面" },
  { title: "Starbucks · 会员与优惠体验", kind: "产品界面", image: "starbucks-app.png", alt: "Starbucks 会员奖励和优惠移动应用界面" },
] as const;

export function WebsiteHeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % slides.length), 4800);
    return () => window.clearInterval(timer);
  }, [paused]);

  const slide = slides[active];
  const show = (direction: number) => setActive((index) => (index + direction + slides.length) % slides.length);

  return <figure
    className={styles.websiteCarousel}
    aria-label="网站样品轮播"
    aria-roledescription="轮播"
    onMouseEnter={() => setPaused(true)}
    onMouseLeave={() => setPaused(false)}
    onFocusCapture={() => setPaused(true)}
    onBlurCapture={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
    }}
  >
    <div className={styles.websiteCarouselFrame}>
      <a href={`/portfolio/${slide.image}`} target="_blank" rel="noopener noreferrer" aria-label={`查看 ${slide.title} 作品大图`}>
        <Image src={`/portfolio/${slide.image}`} alt={slide.alt} fill sizes="(max-width: 768px) 100vw, 56vw" unoptimized priority={active === 0} />
        <span className={styles.websiteCarouselBadge}>首页作品 · {slide.kind}</span>
      </a>
      <button className={`${styles.websiteCarouselArrow} ${styles.websiteCarouselPrev}`} type="button" onClick={() => show(-1)} aria-label="上一张样品">‹</button>
      <button className={`${styles.websiteCarouselArrow} ${styles.websiteCarouselNext}`} type="button" onClick={() => show(1)} aria-label="下一张样品">›</button>
    </div>
    <figcaption>
      <span><strong>{slide.title}</strong><small>{String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")} · {slide.kind}</small></span>
      <span className={styles.websiteCarouselDots} aria-label={`第 ${active + 1} 张，共 ${slides.length} 张`}>
        {slides.map((item, index) => <button key={item.image} type="button" className={index === active ? styles.websiteCarouselDotActive : undefined} onClick={() => setActive(index)} aria-label={`查看第 ${index + 1} 张：${item.title}`} aria-current={index === active ? "true" : undefined} />)}
      </span>
    </figcaption>
  </figure>;
}
