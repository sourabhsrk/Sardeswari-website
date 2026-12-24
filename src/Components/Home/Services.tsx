import Image from "next/image";
import services from "../../../public/cms/Services.model.json";
import LitList from "./LitList";
import styles from "./Services.module.css";

export default function Services() {
  return (
    <section id="services" className={styles.section}>
      <div className={styles.photo}>
        <Image src="/contactbg.jpg" alt="Indian dishes and spices on a table" fill sizes="(max-width: 1023px) 250vw, 100vw" quality={60} />
      </div>
      <div className={`wrap ${styles.inner}`}>
        <h2 className={styles.heading}>What We Offer</h2>
        <LitList items={Object.values(services).map(({ title }) => title)} className={styles.list} />
      </div>
    </section>
  );
}
