import Image from "next/image";
import PageHeading from "@/Components/Common/PageHeading";
import styles from "../pages.module.css";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/about",
  "About Us: Serving Badrinath Since 1983 | Sardeswari Restaurant",
  "Sardeswari Restaurant was started in Badrinath in 1983 by the Ranakoti family. Read our story, and what we believe about food, hygiene and hospitality.",
);

export default function page() {
  return (
    <main>
      <PageHeading heading="About Us" src="/aboutbg.jpg" altTxt="A bowl of palak paneer" />
      <div className={`wrap ${styles.about}`}>
        <section className={styles.story}>
          <h2 className="title">Who we are</h2>
          <p className={styles.lead}>
            Sardeswari Restaurant was started in the year 1983 by Ranakoti Family. Named after owner&apos;s grandmother
            &apos;Sarda Devi&apos;, who is very fond of Mr.Virender Dutt Ranakoti (owner). Our ancestors and Indian Culture
            believe&apos;s in hospitality, following which we have started this business.
          </p>
        </section>
        <div className={styles.front}>
          <Image src="/GalleryImages/restaurant-front-night.jpg" alt="Sardeswari Restaurant front with lit signboard at night" fill sizes="(max-width: 1023px) 100vw, 600px" />
        </div>
        <div className={styles.body}>
          <p>
            Welcome to our pure vegetarian restaurant, where we celebrate the vibrant flavors of India with a touch of global
            flair. From the rich and hearty dishes of Punjab to the aromatic delicacies of South India, the authentic Marwari
            thalis, Gujrati thalis and the fusion delights of Indo-Chinese cuisine, we bring a wide variety to satisfy every palate.
          </p>
          <p>
            At the heart of our service is a commitment to cleanliness and hygiene, ensuring every meal is prepared with the
            utmost care. Our warm and inviting ambiance makes it the perfect place for family gatherings, casual dining, or
            celebrations. We believe in offering not just food but an experience filled with love and authenticity. Come, savor
            the taste of tradition and innovation at its finest!
          </p>
          <p>
            Badrinath cities architecture is changing, it can be a little difficult to find us but worry not if you ask anyone
            where is Sardeswari they will for sure tell you we are well known in badrinath. We have hordings also in different
            places. For exact location you can go to contact page.
          </p>
        </div>
      </div>
      <div className={styles.aims}>
        <div className="wrap">
          <section>
            <Image src="/vision.png" alt="" width={38} height={29} />
            <h2>Vision</h2>
            <p>To offer the very best in quality cuisine and create an un-matched experience in family dining, maintaining the highest standard of quality, hygiene, service and customer satisfaction.</p>
          </section>
          <section>
            <Image src="/mission.png" alt="" width={37} height={37} />
            <h2>Mission</h2>
            <p>Our mission is to create a community and open other branches of Sardeswari to serve good food to people of all over India. This is the most demanded thing from our Customer.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
