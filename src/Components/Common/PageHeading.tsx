import Image from "next/image";
import Ridge from "./Ridge";
import styles from "./PageHeading.module.css";

type Props = { heading: string; src: string; altTxt: string; ground?: string };

export default function PageHeading({ heading, src, altTxt, ground = "var(--rice)" }: Props) {
  return (
    <div className={styles.heading}>
      <Image src={src} alt={altTxt} fill priority sizes="100vw" quality={55} className={styles.photo} />
      <div className={`wrap ${styles.inner}`}><h1>{heading}</h1></div>
      <Ridge color={ground} />
    </div>
  );
}
