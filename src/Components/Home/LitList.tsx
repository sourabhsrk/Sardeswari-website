"use client";
import { useEffect, useRef } from "react";

/** Lights the line crossing the middle of the screen, so a plain list reads like a lit signboard. */
export default function LitList({ items, className }: { items: string[]; className?: string }) {
  const ref = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.toggleAttribute("data-lit", e.isIntersecting)),
      { rootMargin: "-49% 0px -49% 0px" },
    );
    for (const item of Array.from(ref.current!.children)) observer.observe(item);
    return () => observer.disconnect();
  }, []);
  return (
    <ul ref={ref} className={className}>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}
