import PageHeading from "@/Components/Common/PageHeading";
import styles from "../pages.module.css";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/job",
  "Restaurant Jobs in Badrinath | Sardeswari Restaurant",
  "Job openings at Sardeswari Restaurant, Badrinath. Check here for current vacancies.",
);

export default function page() {
  return (
    <main>
      <PageHeading heading="Job" src="/jobbg.jpg" altTxt="An empty plate with cutlery on a wooden table" />
      <div className={`wrap ${styles.job}`}>
        <p>Note: There are no job openings at the moment. However, we will keep you informed if any opportunities arise.</p>
      </div>
    </main>
  );
}
