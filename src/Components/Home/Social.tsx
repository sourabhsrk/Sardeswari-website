import { socials } from "@/lib/site";
import Ridge from "../Common/Ridge";
import SignChain from "./SignChain";
import styles from "./Social.module.css";

export default function Social() {
  return (
    <section id="socialMedia" className={styles.section}>
      <div className={`wrap ${styles.grid}`}>
        <h2 className={styles.heading}>Follow us on Instagram</h2>
        <SignChain signs={socials} />
      </div>
      <Ridge color="var(--night)" far="var(--red-deep)" />
    </section>
  );
}
