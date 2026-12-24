"use client";
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import type { socials } from "@/lib/site";
import { ChevronIcon, FacebookIcon, InstagramIcon } from "../Common/Icons";
import styles from "./Social.module.css";

type Sign = (typeof socials)[number];

/** Each board hangs from the one above it, so a push travels down the chain. */
function Board({ signs, depth = 0 }: { signs: readonly Sign[]; depth?: number }) {
  const [sign, ...below] = signs;
  const Icon = sign.kind === "instagram" ? InstagramIcon : FacebookIcon;
  return (
    <div className={styles.hang} data-hang>
      <a href={sign.href} target="_blank" rel="noopener noreferrer" className={styles.board} data-tone={depth}>
        <Icon className={styles.icon} />
        <span className={styles.words}>
          <span className={styles.kind}>{sign.kind === "instagram" ? "Instagram" : "Facebook"}</span>
          <span className={styles.name}>{sign.name}</span>
        </span>
        <ChevronIcon className={styles.arrow} />
      </a>
      {below.length > 0 && <Board signs={below} depth={depth + 1} />}
    </div>
  );
}

const STIFFNESS = 26;
const DAMPING = 1.7;
const MAX_ANGLE = 5; // degrees; keeps long names on a phone screen

/** Hand-painted signboards that sway with the scroll and when brushed or tapped. */
export default function SignChain({ signs }: { signs: readonly Sign[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const root = ref.current!;
    const links = Array.from(root.querySelectorAll<HTMLElement>("[data-hang]"), (el) => ({ el, angle: 0, speed: 0 }));
    let frame = 0, last = 0, lastScroll = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      const scrolled = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      const push = Math.max(-50, Math.min(50, scrolled)) * 3.2;
      const breeze = Math.sin(now / 1300) * 9;
      links.forEach((link, i) => {
        const pulled = i > 0 ? -links[i - 1].speed * 0.35 : 0; // a board lags behind the one it hangs from
        link.speed += (push + breeze + pulled - link.angle * STIFFNESS - link.speed * DAMPING) * dt;
        link.angle = Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, link.angle + link.speed * dt));
        link.el.style.transform = `rotate(${link.angle.toFixed(3)}deg)`;
      });
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      last = performance.now();
      lastScroll = window.scrollY;
      frame = requestAnimationFrame(tick);
    });
    observer.observe(root);

    const nudge = (e: PointerEvent) => {
      const board = (e.target as HTMLElement).closest("a");
      if (!board || board.contains(e.relatedTarget as Node | null)) return; // only on entering a board
      const el = board.parentElement;
      const link = links.find((l) => l.el === el);
      if (!link) return;
      const box = link.el.getBoundingClientRect();
      link.speed += e.clientX < box.left + box.width / 2 ? -13 : 13;
    };
    root.addEventListener("pointerover", nudge);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      root.removeEventListener("pointerover", nudge);
    };
  }, []);

  return (
    <div ref={ref} className={styles.chain}>
      <Board signs={signs} />
    </div>
  );
}
