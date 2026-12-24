import SloganTypewriter from "./SloganTypewriter";
import Link from "next/link";
import landingStyles from "./Landing.module.css";
import { StarIcon, StarHalfIcon } from "../Common/Icons";

export default function Landing() {
  return (
    <div className={landingStyles.container}>
      <h2 className={landingStyles.slogan}>&quot; Savoring</h2>
      <h2 className={landingStyles.slogan}>
        <SloganTypewriter />
      </h2>
      <h1 className={landingStyles.restaurantName}> Sardeswari</h1>
      <p className={landingStyles.ratingContainer}>
        <span>379+</span>
        <span className={landingStyles.starContainer}>
          {Array.from({ length: 5 }).map((_, index) => {
            if (index === 4) {
              return <StarHalfIcon key={index} />;
            }
            return <StarIcon key={index} />;
          })}
        </span>
        <span>
          4.5 reviews 
          <a href="https://g.co/kgs/v9UhLeQ" target="_blank" className={landingStyles.googleReviewLink}>on google</a>
        </span>
      </p>
      <div className={landingStyles.addressContainer}>
        <p className={landingStyles.addressStyles}>Near Devlok Chowk, Across Nanda Devi</p>
        <p className={landingStyles.addressStyles}>Badrinath, Uttarakhand, PIN: 246422</p>
      </div>
      <Link href="/contact" className={landingStyles.bookNowBtn}>Book a table now</Link>
      
    </div>
  );
}
