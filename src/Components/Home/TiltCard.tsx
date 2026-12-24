"use client";
import { useEffect, useRef } from "react";
import { loadGsap, prefersReducedMotion } from "@/lib/motion";

/** Leans in 3D: with the scroll on phones, and towards the pointer on desktop. */
export default function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const card = ref.current!;
    let undo: (() => void) | undefined;
    let cancelled = false;
    loadGsap().then((gsap) => {
      if (cancelled) return;
      const media = gsap.matchMedia();
      media.add("(hover: none), (max-width: 1023px)", () => {
        gsap.fromTo(card, { rotateX: 16, scale: 0.92 }, {
          rotateX: 0, scale: 1, transformPerspective: 900, transformOrigin: "50% 100%", ease: "none",
          scrollTrigger: { trigger: card, start: "top 100%", end: "top 35%", scrub: 0.4 },
        });
      });
      media.add("(hover: hover) and (min-width: 1024px)", () => {
        gsap.set(card, { transformPerspective: 1100 });
        const x = gsap.quickTo(card, "rotateX", { duration: 0.6, ease: "power3" });
        const y = gsap.quickTo(card, "rotateY", { duration: 0.6, ease: "power3" });
        const move = (e: PointerEvent) => {
          const box = card.getBoundingClientRect();
          x(((e.clientY - box.top) / box.height - 0.5) * -9);
          y(((e.clientX - box.left) / box.width - 0.5) * 11);
        };
        const leave = () => { x(0); y(0); };
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
        return () => {
          card.removeEventListener("pointermove", move);
          card.removeEventListener("pointerleave", leave);
        };
      });
      undo = () => media.revert();
    }).catch(() => {});
    return () => { cancelled = true; undo?.(); };
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}
