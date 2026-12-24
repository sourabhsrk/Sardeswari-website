import Image from "next/image";
import Link from "next/link";
import TiltCard from "./TiltCard";
import styles from "./Upcoming.module.css";

export default function Upcoming() {
  return (
    <section id="upcomingDishes" className={styles.section}>
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.tag}>Upcoming new dishes</p>
          <h2 className="title">Pahadi Thali &amp; <span className={styles.keep}>Chur Chur Naan</span></h2>
          <p className={styles.lead}>Authentic mountain flavors, irresistibly flaky classics.</p>
          <p>Coming soon to our menu. Taste the soul of Uttarakhand.</p>
        </div>
        <TiltCard className={styles.tilt}>
          <Link href="/menu" className={styles.photo} aria-label="See our menu">
            <Image
              src="/UpcomingDishes1.jpg"
              alt="Pahadi Thali beside Chur Chur Naan, served on brass plates"
              fill
              sizes="(max-width: 1023px) 190vw, 1200px"
            />
          </Link>
        </TiltCard>
      </div>
    </section>
  );
}
