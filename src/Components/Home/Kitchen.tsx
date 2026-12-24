"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { loadGsap, prefersReducedMotion } from "@/lib/motion";
import styles from "./Kitchen.module.css";

/** The kitchen film opens from a window to full width as it scrolls in. It downloads only when it is near. */
export default function Kitchen() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current!;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (prefersReducedMotion() || saveData) return; // the poster photo stays

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!video.src) video.src = window.innerWidth < 768 ? "/kitchen-mobile.mp4" : "/kitchen-desktop.mp4";
        video.play().catch(() => {}); // low-power mode: poster stays
      } else video.pause();
    }, { rootMargin: "200px" });
    observer.observe(video);

    let undo: (() => void) | undefined;
    let cancelled = false;
    loadGsap().then((gsap) => {
      if (cancelled) return;
      const tween = gsap.fromTo(frameRef.current, { clipPath: "inset(14% 12% 14% 12% round 28px)" }, {
        clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top 85%", end: "top 5%", scrub: true },
      });
      undo = () => { tween.scrollTrigger?.kill(); tween.kill(); };
    }).catch(() => {});
    return () => { cancelled = true; observer.disconnect(); undo?.(); };
  }, []);

  return (
    <section ref={sectionRef} className={styles.section}>
      <div ref={frameRef} className={styles.frame}>
        <Image src="/kitchen-poster.jpg" alt="Vegetables tossed in a hot wok over the flame" fill sizes="100vw" />
        <video ref={videoRef} className={styles.video} loop muted playsInline preload="none" disablePictureInPicture aria-hidden="true" onPlaying={(e) => { e.currentTarget.dataset.on = ""; }} />
        <p className={styles.line}>Savoring Tradition, one Bite at a Time.</p>
      </div>
    </section>
  );
}
