"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Photo } from "./primitives";

const examples = [
  { title: "搜索获客", type: "SEO · SEM · 让客人搜到你", image: "/visual/home-search-acquisition.png", alt: "本地商家通过 Google 搜索结果、地图与广告被附近客人找到", href: "/seo" },
  { title: "社媒内容", type: "选题 · 制作 · 持续发布", image: "/visual/home-social-content.png", alt: "社交媒体内容日历、品牌帖子和短视频发布规划工作台", href: "/social" },
  { title: "AI 客服", type: "自动答疑 · 收集客户需求", image: "/visual/home-ai-customer-service.png", alt: "本地商家使用 AI 客服回复顾客问题、收集预约需求并安排人工跟进", href: "/website" },
];

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(callback: () => void) {
  const motion = window.matchMedia(motionQuery);
  motion.addEventListener("change", callback);
  return () => motion.removeEventListener("change", callback);
}

export function WebsiteCarousel() {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reducedMotion = useSyncExternalStore(subscribeToMotion, () => window.matchMedia(motionQuery).matches, () => false);
  const rotating = !reducedMotion && !hovered && !focused;
  const slide = examples[index];

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setTimeout(() => setIndex((index + 1) % examples.length), 5200);
    return () => window.clearTimeout(timer);
  }, [index, rotating]);

  return (
    <section
      className="po-home-carousel"
      aria-label="网站样品轮播"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="po-home-carousel-frame">
        <LinkToCurrentSlide slide={slide} />
        <div className="po-home-carousel-arrows" aria-label="轮播翻页">
          <button type="button" aria-label="上一张" onClick={() => setIndex((current) => (current - 1 + examples.length) % examples.length)}>
            <ArrowLeft size={19} />
          </button>
          <button type="button" aria-label="下一张" onClick={() => setIndex((current) => (current + 1) % examples.length)}>
            <ArrowRight size={19} />
          </button>
        </div>
      </div>
      <div className="po-home-carousel-meta">
        <div className="po-home-carousel-labels">
          <strong>{slide.title}</strong>
          <span>{String(index + 1).padStart(2, "0")} / {String(examples.length).padStart(2, "0")} · {slide.type}</span>
        </div>
        <div className="po-home-carousel-dots" aria-label="选择轮播图片">
          {examples.map((example, dotIndex) => (
            <button
              key={example.title}
              type="button"
              aria-label={`查看第 ${dotIndex + 1} 张：${example.title}`}
              aria-current={dotIndex === index ? "true" : undefined}
              onClick={() => setIndex(dotIndex)}
            />
          ))}
        </div>
      </div>
      <span className="sr-only" aria-live={rotating ? "off" : "polite"}>{slide.title}，第 {index + 1} 张，共 {examples.length} 张</span>
    </section>
  );
}

function LinkToCurrentSlide({ slide }: { slide: typeof examples[number] }) {
  return (
    <a className="po-home-feature" href={slide.href} target="_blank" rel="noopener noreferrer">
      <Photo src={slide.image} alt={slide.alt} />
    </a>
  );
}
