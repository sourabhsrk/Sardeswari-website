"use client";
import { useEffect, useRef } from "react";
import { loadGsap, prefersReducedMotion } from "@/lib/motion";

/** Inks in a sentence word by word as it is scrolled through. Plain, fully visible text without JavaScript. */
export default function ScrubWords({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let undo: (() => void) | undefined;
    let cancelled = false;
    loadGsap().then((gsap) => {
      if (cancelled || !ref.current) return;
      const tween = gsap.fromTo(ref.current.children, { opacity: 0.28 }, {
        opacity: 1, stagger: 0.1, ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top 82%", end: "bottom 55%", scrub: true },
      });
      undo = () => { tween.scrollTrigger?.kill(); tween.revert(); };
    }).catch(() => {});
    return () => { cancelled = true; undo?.(); };
  }, []);

  return <p ref={ref}>{text.split(" ").map((word, i) => <span key={i}>{word} </span>)}</p>;
}
