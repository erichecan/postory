"use client";

import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/logo";
import styles from "./agency-home.module.css";

export function HomeHeader({ links }: { links: { label: string; href: string }[] }) {
  const menu = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function updateScroll() {
      setScrolled(window.scrollY > 40);
    }

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    const mobile = window.matchMedia("(max-width: 768px)");
    function closeOnDesktop() {
      if (!mobile.matches) menu.current?.close();
    }
    mobile.addEventListener("change", closeOnDesktop);

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (!motion.matches && !target.contains(document.activeElement)) {
          target.animate(
            [{ opacity: 0, translate: "0 16px" }, { opacity: 1, translate: "0 0" }],
            { duration: 240, easing: "ease-out", delay: Number(getComputedStyle(target).getPropertyValue("--reveal-delay")), fill: "backwards" },
          );
        }
      }
    }, { threshold: 0.12 });

    document.querySelectorAll(`.${styles.home} main [data-reveal]`).forEach((element) => observer.observe(element));

    return () => {
      window.removeEventListener("scroll", updateScroll);
      mobile.removeEventListener("change", closeOnDesktop);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [open]);

  return (
    <header className={styles.header} data-scrolled={scrolled}>
      <div className={`${styles.container} ${styles.headerInner}`}>
        <Logo className={styles.brandLogo} href="/" />
        <nav className={styles.desktopNav} aria-label="主导航">
          {links.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
          <a className={`${styles.primary} ${styles.navCta}`} href="/samples">看样品</a>
        </nav>
        <button type="button" className={styles.menuToggle} aria-label="打开菜单" aria-expanded={open} aria-controls="agency-home-menu" onClick={() => {
          menu.current?.showModal();
          setOpen(true);
        }}>
          <span className={styles.hamburger} aria-hidden="true" />
        </button>
      </div>
      <dialog ref={menu} id="agency-home-menu" className={styles.menu} aria-label="主导航" onClose={() => setOpen(false)}>
        <div className={styles.menuTop}>
          <Logo className={styles.brandLogo} href="/" onClick={() => menu.current?.close()} />
          <button className={styles.menuToggle} type="button" aria-label="关闭菜单" onClick={() => menu.current?.close()}>×</button>
        </div>
        <nav aria-label="主导航">
          {links.map(({ label, href }) => <a key={href} href={href} onClick={() => menu.current?.close()}>{label}</a>)}
          <a className={`${styles.primary} ${styles.navCta}`} href="/samples" onClick={() => menu.current?.close()}>看样品</a>
        </nav>
      </dialog>
    </header>
  );
}
