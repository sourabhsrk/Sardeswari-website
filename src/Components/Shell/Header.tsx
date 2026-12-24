"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { pages, phones, telLink } from "@/lib/site";
import { PhoneIcon } from "../Common/Icons";
import PlateButton from "../Plate/PlateButton";
import styles from "./Shell.module.css";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={styles.header} data-scrolled={scrolled}>
      <div className={`wrap ${styles.bar}`}>
        <Link href="/" className={styles.logo}>
          <Image src="/Logo.png" alt="Sardeswari, since 1983" width={250} height={172} sizes="110px" priority />
        </Link>
        <nav className={styles.links} aria-label="Main">
          {pages.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
          ))}
        </nav>
        <a href={telLink(phones[0])} className={styles.call}><PhoneIcon /> Call</a>
        <PlateButton className={styles.desktopPlate} />
      </div>
    </header>
  );
}
