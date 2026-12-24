import PageHeading from "@/Components/Common/PageHeading";
import { PhoneIcon, PinIcon } from "@/Components/Common/Icons";
import { directionsLink, phones, telLink } from "@/lib/site";
import styles from "../pages.module.css";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/contact",
  "Contact, Address and Directions | Sardeswari, Badrinath",
  "Call Sardeswari Restaurant to book a table, or get directions. We are near Devlok Chowk, across Nanda Devi, Badrinath, Uttarakhand 246422.",
);

export default function page() {
  return (
    <main>
      <PageHeading heading="Contact" src="/servicesbg.jpg" altTxt="Paneer bhurji served with roti" />
      <div className={`wrap ${styles.contact}`}>
        <div className={styles.details}>
          <section>
            <h2>Mobile Numbers</h2>
            <ul className={styles.phones}>
              {phones.map((p) => <li key={p}><a href={telLink(p)}><PhoneIcon /> {p}</a></li>)}
            </ul>
          </section>
          <section>
            <h2>Address</h2>
            <address>
              Near Devlok Chowk, Across Nanda Devi<br />
              Badrinath, Uttarakhand, PIN: 246422
            </address>
            <a className="btn" href={directionsLink} target="_blank" rel="noopener noreferrer"><PinIcon /> Get directions</a>
          </section>
        </div>
        <iframe
          className={styles.map}
          title="Sardeswari Restaurant on Google Maps"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3429.0675793047817!2d79.49118987537352!3d30.744603174578582!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a78c2011ab2aef%3A0x4fd2a17039ce40ca!2sSardeshwari%20Restaurant!5e0!3m2!1sen!2sin!4v1739090917410!5m2!1sen!2sin"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </main>
  );
}
