import type { ReactNode } from "react";
import Image from "next/image";
import { BusinessFooter, BusinessHeader } from "@/components/visual/official-pages";
import styles from "./pages.module.css";

export const doorAlt = "INBLACK 密室逃脱创意落地页首屏：一扇门，门缝透光";

export function email(subject: string) {
  return `mailto:eric@postory.ca?subject=${encodeURIComponent(subject)}`;
}

export function Frame({ children }: { children: ReactNode }) {
  return <div className="ps ps-public ps-official po-home"><BusinessHeader chinese showLanguage={false} /><main className={styles.page}>{children}</main><BusinessFooter chinese showLanguage={false} /></div>;
}

export function Section({ eyebrow, title, children, id, className = "" }: { eyebrow?: string; title: string; children: ReactNode; id?: string; className?: string }) {
  return <section id={id} className={`${styles.section} ${className}`}><div className={styles.container}>
    {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
    <h2>{title}</h2>{children}
  </div></section>;
}

export function DoorImage({ hero = false }: { hero?: boolean }) {
  return <a className={hero ? styles.doorHero : styles.doorSample} href="https://postory.ca/inblack" target="_blank" rel="noreferrer">
    <Image src="/assets/agency-home/inblack-door.webp" alt={doorAlt} fill sizes={hero ? "(max-width: 768px) 100vw, 48vw" : "(max-width: 768px) 100vw, 55vw"} loading={hero ? "eager" : "lazy"} unoptimized />
    {hero && <span className={styles.doorLabel}>密室逃脱 · 创意落地页</span>}
  </a>;
}

export function Prices({ rows, note, children }: { rows: readonly (readonly [string, string, string])[]; note: string; children?: ReactNode }) {
  return <>
    <table className={styles.prices}>
      <thead><tr><th scope="col">项目</th><th scope="col">价格</th><th scope="col">说明</th></tr></thead>
      <tbody>{rows.map(([name, price, description]) => <tr key={name}><th scope="row">{name}</th><td className={price.startsWith("$") || price === "0元" ? styles.amount : undefined}>{price}</td><td>{description}</td></tr>)}</tbody>
    </table>
    {children}
    <p className={styles.note}>{note}</p>
  </>;
}

export function Steps({ items }: { items: readonly (readonly [string, string])[] }) {
  return <ol className={`${styles.steps} ${items.length === 3 ? styles.three : ""}`}>{items.map(([title, copy], index) => <li key={title}>
    <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{copy}</p>
  </li>)}</ol>;
}

export function Closing({ title, copy, primary, secondary }: {
  title: string; copy: string; primary: readonly [string, string]; secondary?: readonly [string, string];
}) {
  return <section className={styles.closing}><div className={styles.container}><h2>{title}</h2><p>{copy}</p>
    <div className={styles.actions}><a className={styles.primary} href={primary[1]}>{primary[0]}</a>{secondary && <a className={styles.secondary} href={secondary[1]}>{secondary[0]}</a>}</div>
  </div></section>;
}

export const sampleCards = [
  { slug: "inblack", image: "inblack-door.webp", title: "INBLACK Escape Room", industry: "密室逃脱 · 创意落地页", alt: doorAlt, description: "往下滚动，门打开、放大镜推进、锁眼打开，最后落到四家店。" },
  { slug: "emerald", image: "emerald-zh.webp", title: "Emerald Skin Lab", industry: "医美 · 社媒样品", alt: "Emerald Skin Lab 社媒样品页截图", description: "新开的店，专长一目了然，刷到的人几秒就看懂。" },
  { slug: "bellebeaute", image: "bellebeaute-zh.webp", title: "BelleBeauté MedSpa", industry: "医美 · 社媒样品", alt: "BelleBeauté MedSpa 社媒样品页截图", description: "搬了新址，先让老客人和附近的人都知道新地址。" },
  { slug: "sonia", image: "sonia-zh.webp", title: "Sonia Cosmetic Clinic", industry: "医美 · 社媒样品", alt: "Sonia Cosmetic Clinic 社媒样品页截图", description: "三十年经验加一个明码的入门项目，客人不用猜价。" },
  { slug: "midas", image: "midas-zh.webp", title: "Midas Touch Wellness Spa", industry: "医美 · 社媒样品", alt: "Midas Touch Wellness Spa 社媒样品页截图", description: "修眉、美发、美甲、激光一站式，一页讲清四件事。" },
  { slug: "beauty-medical", image: "beauty-medical-zh.webp", title: "Beauty Medical Clinic", industry: "医美 · 社媒样品", alt: "Beauty Medical Clinic 社媒样品页截图", description: "三十年经验、培训医生护士，资历就是最好的招牌。" },
];

export function SampleGrid({ featured = false }: { featured?: boolean }) {
  return <div className={`${styles.sampleGrid} ${featured ? styles.three : ""}`}>{(featured ? sampleCards.slice(1, 4) : sampleCards).map(({ slug, image, title, industry, alt, description }) =>
    <a className={styles.sampleCard} key={slug} href={`https://postory.ca/${slug}`} target="_blank" rel="noreferrer">
      <div className={styles.samplePhoto}>
        <Image src={`/assets/agency-home/${image}`} alt={alt} fill sizes="(max-width: 768px) 100vw, 50vw" unoptimized />
        {!featured && <span className={slug === "inblack" ? styles.doorLabel : styles.sampleLabel}>{industry}</span>}
      </div>
      <div className={styles.sampleTitle}><h3>{title}</h3><span>{featured ? "医美" : industry}</span></div>
      <p>{description}</p>
    </a>
  )}</div>;
}
