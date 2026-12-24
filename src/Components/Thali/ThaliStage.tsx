"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Dish } from "@/lib/menu";
import { prefersReducedMotion } from "@/lib/motion";
import AddButton from "../Plate/AddButton";
import { ChevronIcon } from "../Common/Icons";
import type { ThaliScene } from "./scene";
import styles from "./ThaliStage.module.css";

type Props = { dishes: Pick<Dish, "id" | "name" | "priceLabel">[] };

/** The spinning thali and the dial that names the dish in front. */
export default function ThaliStage({ dishes }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<ThaliScene | null>(null);
  const [current, setCurrent] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    const canvas = canvasRef.current!;
    let cancelled = false;
    let onScreen = true;
    const sync = () => sceneRef.current?.setRunning(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    const onScroll = () => sceneRef.current?.setScroll(Math.min(1, window.scrollY / window.innerHeight));

    // The 3D code is fetched after the page is readable, so text and buttons never wait for it.
    const start = () =>
      import("./scene")
        .then(({ createThali }) => {
          if (cancelled) return;
          sceneRef.current = createThali(canvas, { reduced: prefersReducedMotion(), onSelect: setCurrent });
          onScroll();
          sync();
          setStatus("ready");
        })
        .catch(() => !cancelled && setStatus("failed"));
    const timer = window.setTimeout(start, 60);

    observer.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelled = true;
      clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("scroll", onScroll);
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, []);

  const go = (step: number) => {
    const next = (current + step + dishes.length) % dishes.length;
    setCurrent(next);
    sceneRef.current?.focus(next);
  };
  const dish = dishes[current];

  return (
    <div className={styles.stage}>
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" data-status={status} />
      {status === "failed" && (
        <div className={styles.fallback}>
          <Image src="/gallerybg.jpg" alt="A thali with curries, rice and naan" fill sizes="(max-width: 1023px) 90vw, 50vw" />
        </div>
      )}
      <div className={styles.dial} role="group" aria-label="Dishes on the thali">
        <button type="button" onClick={() => go(-1)} aria-label="Previous dish" className={styles.step}>
          <ChevronIcon className={styles.back} />
        </button>
        <p className={styles.dish} aria-live="polite">
          <span key={dish.id}>{dish.name}</span>
          <strong>₹{dish.priceLabel}</strong>
        </p>
        <AddButton id={dish.id} name={dish.name} compact />
        <button type="button" onClick={() => go(1)} aria-label="Next dish" className={styles.step}>
          <ChevronIcon />
        </button>
      </div>
    </div>
  );
}
