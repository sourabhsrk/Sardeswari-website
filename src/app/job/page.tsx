import PageHeading from "@/Components/Common/PageHeading";
import styles from "../pages.module.css";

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
