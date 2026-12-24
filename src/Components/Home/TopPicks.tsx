import Link from "next/link";
import { specials } from "@/lib/menu";
import TasteDeck from "./TasteDeck";
import styles from "./TopPicks.module.css";

export default function TopPicks() {
  return (
    <section id="popularItems" className={styles.section}>
      <div className={`wrap ${styles.head}`}>
        <h2 className="title">Top Picks</h2>
        <p>Make sure you try out the most loved menu items.</p>
        <Link href="/menu" className={styles.more}>See More Items</Link>
      </div>
      <TasteDeck dishes={specials} />
    </section>
  );
}
