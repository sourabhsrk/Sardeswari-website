import Link from "next/link";
import { findDishByName } from "@/lib/menu";
import { reviewsLink } from "@/lib/site";
import { StarHalfIcon, StarIcon } from "../Common/Icons";
import Ridge from "../Common/Ridge";
import ThaliStage from "../Thali/ThaliStage";
import styles from "./Hero.module.css";

// Same order as THALI_SLOTS in Thali/scene.ts.
const onThali = [
  "Paneer Butter Masala", "Dal Makhni", "Sarsoo Ka Saag", "Kadai Paneer",
  "Mutter Mushroom", "Haldiram Rasgulla", "Garlic Naan", "Plain Rice",
].map((name) => {
  const dish = findDishByName(name);
  if (!dish) throw new Error(`"${name}" is on the 3D thali but not in MenuItems.model.json`);
  return { id: dish.id, name: dish.name, priceLabel: dish.priceLabel };
});

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.intro}>
          <h1>Sardeswari</h1>
          <p className={styles.slogan}>Savoring the Diversity of Indian Cuisine.</p>
          <a href={reviewsLink} target="_blank" rel="noopener noreferrer" className={styles.rating}>
            <span className={styles.stars} aria-hidden="true">
              <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarHalfIcon />
            </span>
            <span>4.5, 379+ reviews on Google</span>
          </a>
        </div>
        <div className={styles.thali}><ThaliStage dishes={onThali} /></div>
        <div className={styles.actions}>
          <div className={styles.buttons}>
            <Link href="/contact" className="btn">Book a table now</Link>
            <Link href="/menu" className="btn ghost">Our Menu</Link>
          </div>
          <address>Near Devlok Chowk, Across Nanda Devi<br />Badrinath, Uttarakhand, PIN: 246422</address>
        </div>
      </div>
      <Ridge color="var(--night)" far="var(--red-deep)" />
    </section>
  );
}
