import Image from 'next/image';
import styles from './ItemCard.module.css';

type ItemCardProps = {
  item: {
    imgsrc: string;
    altTxt: string;
    name: string;
    description: string;
  }
}

export default function ItemCard({ item }: ItemCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageBox}>
        <Image
          src={item.imgsrc}
          alt={item.altTxt}
          fill
          sizes="300px"
          className={styles.image}
        />
      </div>
      <div className={styles.content}>
        <h3 className={styles.name}>{item.name}</h3>
        <p className={styles.description}>{item.description}</p>
      </div>
    </article>
  );
}
