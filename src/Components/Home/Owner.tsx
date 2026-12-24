import Image from "next/image";
import Link from "next/link";
import ScrubWords from "./ScrubWords";
import styles from "./Owner.module.css";

export default function Owner() {
  return (
    <section id="owner" className={styles.section}>
      <div className={`wrap ${styles.grid}`}>
        <figure className={styles.words}>
          <blockquote>
            <ScrubWords text="“We believe in creating an unmatched experience by maintaining the highest standard of quality, hygiene, service and customer satisfaction.”" />
          </blockquote>
          <figcaption>
            <strong>Mr. Virendra Dutt Ranakoti,</strong>
            <span>MahaMantri, VyaparSabha Badrinath</span>
          </figcaption>
          <Link href="/about" className={styles.more}>Read more</Link>
        </figure>
        <div className={styles.photo}>
          <Image src="/owner1.jpg" alt="Mr. Virendra Dutt Ranakoti, owner of Sardeswari Restaurant" fill sizes="(max-width: 1023px) 100vw, 480px" />
        </div>
      </div>
    </section>
  );
}
