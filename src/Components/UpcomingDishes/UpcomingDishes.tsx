import Image from "next/image";
import Link from "next/link";
import styles from "./UpcomingDishes.module.css";

export default function UpcomingDishes() {
  return (
    <Link href="/menu" className={styles.upcomingBanner} aria-label="Upcoming new dishes: Pahadi Thali and Chur Chur Naan. View menu.">
      <Image
        src="/UpcomingDishes1.png"
        alt="Upcoming new dishes: Pahadi Thali and Chur Chur Naan, coming soon to our menu"
        width={1344}
        height={756}
        sizes="100vw"
        className={styles.bannerImage}
      />
    </Link>
  );
}
