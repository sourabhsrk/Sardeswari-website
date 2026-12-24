import Image from "next/image";
import { sections } from "@/lib/menu";
import AddButton from "../Plate/AddButton";
import MenuTools from "./MenuTools";
import styles from "./Menu.module.css";

/** Every dish is in the page's HTML; MenuTools only hides and shows what is already there. */
export default function MenuList() {
  return (
    <div className={`wrap ${styles.layout}`}>
      <MenuTools
        sections={sections.map(({ key, heading, dishes }) => ({ key, heading, img: dishes[0].img }))}
      />
      <div id="menu-list">
        <p className={styles.note}><span className={styles.veg} aria-hidden="true" /> Note: All the Dishes are pure vegetarian.</p>
        {sections.map((section, s) => (
          <section key={section.key} id={section.key} className={styles.section} data-section aria-labelledby={`${section.key}-title`}>
            <h2 id={`${section.key}-title`}>{section.heading}</h2>
            <ul className={styles.dishes}>
              {section.dishes.map((dish, i) => (
                <li key={`${section.key}-${i}`} className={styles.dish} data-dish={`${dish.name} ${dish.section}`} data-price={dish.price}>
                  <div className={styles.info}>
                    <h3>{dish.name}</h3>
                    <p className={styles.price}>
                      ₹{dish.priceLabel}
                      {dish.quantity && <span>Qty: {dish.quantity}</span>}
                    </p>
                    <button type="button" className={styles.desc} data-desc aria-expanded="false">{dish.description}</button>
                  </div>
                  <div className={styles.side}>
                    <Image src={dish.img} alt={dish.alt} width={240} height={240} sizes="(max-width: 767px) 116px, 140px" priority={s === 0 && i < 3} />
                    <AddButton id={dish.id} name={dish.name} />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
