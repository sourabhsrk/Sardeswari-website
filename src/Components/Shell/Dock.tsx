"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { pages, phones, telLink } from "@/lib/site";
import { BookIcon, CloseIcon, HomeIcon, MenuIcon, PhoneIcon } from "../Common/Icons";
import PlateButton from "../Plate/PlateButton";
import styles from "./Shell.module.css";

/** Phone navigation, within thumb reach. Hidden on desktop, where the header has the links. */
export default function Dock() {
  const pathname = usePathname();
  const moreRef = useRef<HTMLDialogElement>(null);
  const close = () => moreRef.current?.close();
  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <>
      <nav className={styles.dock} aria-label="Quick links">
        <Link href="/" aria-current={current("/")}><HomeIcon /><span>Home</span></Link>
        <Link href="/menu" aria-current={current("/menu")}><BookIcon /><span>Menu</span></Link>
        <PlateButton className={styles.dockPlate} />
        <a href={telLink(phones[0])}><PhoneIcon /><span>Call</span></a>
        <button type="button" onClick={() => moreRef.current?.showModal()} aria-haspopup="dialog"><MenuIcon /><span>More</span></button>
      </nav>
      <dialog ref={moreRef} className={styles.more} aria-label="All pages" onClick={(e) => e.target === e.currentTarget && close()}>
        <div>
          <button type="button" className={styles.moreClose} onClick={close} aria-label="Close"><CloseIcon /></button>
          <ul>
            {pages.map(({ href, label }) => (
              <li key={href}><Link href={href} onClick={close} aria-current={current(href)}>{label}</Link></li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}
