"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import type { Dish } from "@/lib/menu";
import { changePlate, usePlate } from "@/lib/plate";
import { CheckIcon } from "../Common/Icons";
import styles from "./TopPicks.module.css";

const THROW = 90; // px a card must travel to leave the deck
const VISIBLE = 3;

/** Top Picks as a deck of cards: swipe right to add the dish to the plate, left to pass. */
export default function TasteDeck({ dishes }: { dishes: Dish[] }) {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState<"left" | "right" | null>(null);
  const cardRef = useRef<HTMLElement>(null);
  const drag = useRef<{ id: number; x: number; y: number; dx: number } | null>(null);
  const plate = usePlate();
  const at = (offset: number) => dishes[(index + offset) % dishes.length];

  const pull = (dx: number) => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--dx", `${dx}px`);
    card.style.setProperty("--turn", `${dx / 16}deg`);
    card.style.setProperty("--yes", String(Math.min(1, Math.max(0, dx / THROW))));
    card.style.setProperty("--no", String(Math.min(1, Math.max(0, -dx / THROW))));
  };

  const send = (side: "left" | "right") => {
    if (leaving) return;
    if (side === "right") changePlate(at(0).id, 1);
    setLeaving(side);
    window.setTimeout(() => {
      setIndex((i) => (i + 1) % dishes.length);
      setLeaving(null);
    }, 280);
  };

  const end = (cancelled: boolean) => {
    const dx = drag.current?.dx ?? 0;
    drag.current = null;
    cardRef.current?.removeAttribute("data-dragging");
    if (!cancelled && Math.abs(dx) > THROW) send(dx > 0 ? "right" : "left");
    else pull(0);
  };

  return (
    <div className={`wrap ${styles.board}`}>
      <div>
        <div className={styles.deck}>
          {Array.from({ length: VISIBLE }, (_, depth) => {
            const dish = at(depth);
            const top = depth === 0;
            return (
              <article
                key={dish.id}
                ref={top ? cardRef : undefined}
                className={styles.card}
                data-depth={leaving ? depth - 1 : depth}
                data-leaving={top ? leaving ?? undefined : undefined}
                aria-hidden={!top}
                onPointerDown={top ? (e) => {
                  if (leaving || e.button !== 0) return;
                  drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0 };
                  e.currentTarget.setPointerCapture(e.pointerId);
                  e.currentTarget.dataset.dragging = "";
                } : undefined}
                onPointerMove={top ? (e) => {
                  if (drag.current?.id !== e.pointerId) return;
                  drag.current.dx = e.clientX - drag.current.x;
                  pull(drag.current.dx);
                } : undefined}
                onPointerUp={top ? () => drag.current && end(false) : undefined}
                onPointerCancel={top ? () => drag.current && end(true) : undefined}
              >
                <div className={styles.photo}>
                  <Image src={dish.img} alt={dish.alt} fill sizes="(max-width: 1023px) 90vw, 440px" draggable={false} />
                  <span className={styles.yes} aria-hidden="true">Add</span>
                  <span className={styles.no} aria-hidden="true">Pass</span>
                </div>
                <div className={styles.text}>
                  <h3>{dish.name}</h3>
                  <p className={styles.price}>₹{dish.priceLabel}</p>
                  <p>{dish.description}</p>
                </div>
              </article>
            );
          })}
        </div>
        <div className={styles.controls}>
          <button type="button" className="btn ghost" onClick={() => send("left")}>Pass</button>
          <button type="button" className="btn" onClick={() => send("right")} aria-label={`Add ${at(0).name} to my plate`}>Add to my plate</button>
        </div>
        <p className="srOnly" aria-live="polite">{at(0).name}</p>
      </div>

      <ol className={styles.list}>
        {dishes.map((dish, i) => (
          <li key={dish.id}>
            <button type="button" aria-current={i === index} onClick={() => !leaving && setIndex(i)}>
              <span>{dish.name}</span>
              {plate[dish.id] ? <CheckIcon className={styles.picked} /> : null}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
