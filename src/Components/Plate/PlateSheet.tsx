"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Dish } from "@/lib/menu";
import { clearPlate, OPEN_PLATE, usePlate } from "@/lib/plate";
import { phones, telLink } from "@/lib/site";
import { CloseIcon, PhoneIcon } from "../Common/Icons";
import AddButton from "./AddButton";
import styles from "./Plate.module.css";

type FindDish = (id: string) => Dish | undefined;

export default function PlateSheet() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [findDish, setFindDish] = useState<FindDish | null>(null);
  const [notice, setNotice] = useState("");
  const plate = usePlate();

  useEffect(() => {
    const open = () => {
      setNotice("");
      if (!dialogRef.current?.open) dialogRef.current?.showModal();
      // The full menu is only needed here, so it loads the first time the plate is opened.
      import("@/lib/menu")
        .then((menu) => setFindDish(() => menu.findDish))
        .catch(() => setNotice("Couldn’t load your plate. Check your connection and open it again."));
    };
    window.addEventListener(OPEN_PLATE, open);
    return () => window.removeEventListener(OPEN_PLATE, open);
  }, []);

  const close = () => dialogRef.current?.close();
  const isEmpty = Object.keys(plate).length === 0;
  const rows = findDish
    ? Object.entries(plate).flatMap(([id, count]) => {
        const dish = findDish(id);
        return dish ? [{ dish, count }] : [];
      })
    : [];
  const total = rows.reduce((sum, { dish, count }) => sum + dish.price * count, 0);

  const share = async () => {
    const text = [
      "My plate at Sardeswari Restaurant",
      ...rows.map(({ dish, count }) => `${count} × ${dish.name} (${dish.section}), ₹${dish.priceLabel}`),
      `Total: ₹${total}`,
    ].join("\n");
    try {
      if (navigator.share) await navigator.share({ text });
      else {
        await navigator.clipboard.writeText(text);
        setNotice("List copied.");
      }
    } catch (error) {
      if ((error as Error).name !== "AbortError") setNotice("Couldn’t share the list. Show this screen instead.");
    }
  };

  return (
    <dialog ref={dialogRef} className={styles.sheet} aria-labelledby="plate-title" onClick={(e) => e.target === e.currentTarget && close()}>
      <div className={styles.inner}>
        <header className={styles.head}>
          <h2 id="plate-title">My plate</h2>
          <button type="button" className={styles.close} onClick={close} aria-label="Close my plate"><CloseIcon /></button>
        </header>

        {isEmpty ? (
          <div className={styles.empty}>
            <p>Nothing here yet. Add dishes as you browse, then call to order or show the list when you arrive.</p>
            <Link href="/menu" className="btn" onClick={close}>See the menu</Link>
          </div>
        ) : (
          <>
            <ul className={styles.rows}>
              {rows.map(({ dish, count }) => (
                <li key={dish.id}>
                  <Image src={dish.img} alt="" width={64} height={64} sizes="64px" />
                  <div>
                    <p className={styles.rowName}>{dish.name}</p>
                    <p className={styles.rowMeta}>{dish.section}, ₹{dish.priceLabel}</p>
                  </div>
                  <AddButton id={dish.id} name={dish.name} />
                  <span className="srOnly">{count} on plate</span>
                </li>
              ))}
            </ul>
            <footer className={styles.foot}>
              <p className={styles.total}><span>Total</span><strong>₹{total}</strong></p>
              <a className="btn" href={telLink(phones[0])}><PhoneIcon /> Call to order</a>
              <div className={styles.minor}>
                <button type="button" onClick={share} disabled={!rows.length}>Share list</button>
                <button type="button" onClick={clearPlate}>Clear plate</button>
              </div>
            </footer>
          </>
        )}
        <p role="status" className={styles.notice}>{notice}</p>
      </div>
    </dialog>
  );
}
