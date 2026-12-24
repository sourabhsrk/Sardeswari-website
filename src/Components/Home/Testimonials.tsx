import reviews from "../../../public/cms/UserReview.model.json";
import styles from "./Testimonials.module.css";

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.section}>
      <div className="wrap"><h2 className="title">Testimonials</h2></div>
      <ul className={styles.track} tabIndex={0} aria-label="Customer testimonials, scroll sideways">
        {Object.entries(reviews).map(([key, review]) => (
          <li key={key}>
            <figure>
              <blockquote>{review.userComment}</blockquote>
              <figcaption><strong>{review.userName}</strong><span>{review.source}</span></figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
