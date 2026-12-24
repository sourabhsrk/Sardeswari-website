import Link from "next/link";
import { directionsLink, pages, phones, telLink } from "@/lib/site";
import styles from "./Shell.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.footGrid}`}>
        <div>
          <p className={styles.footName}>Sardeswari</p>
          <address>
            Near Devlok Chowk, Across Nanda Devi<br />
            Badrinath, Uttarakhand, PIN: 246422
          </address>
          <a href={directionsLink} target="_blank" rel="noopener noreferrer" className={styles.footLink}>Get directions</a>
        </div>
        <ul className={styles.footPhones} aria-label="Mobile numbers">
          {phones.map((p) => <li key={p}><a href={telLink(p)}>{p}</a></li>)}
        </ul>
        <ul className={styles.footPages} aria-label="Pages">
          {pages.map(({ href, label }) => <li key={href}><Link href={href}>{label}</Link></li>)}
        </ul>
      </div>
    </footer>
  );
}
