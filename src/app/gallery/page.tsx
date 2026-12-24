import PageHeading from "@/Components/Common/PageHeading";
import Gallery from "@/Components/Gallery/Gallery";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/gallery",
  "Photos of Our Food and Dining Hall | Sardeswari, Badrinath",
  "Photos and videos from Sardeswari Restaurant in Badrinath: our thalis and parathas, the dining hall, the storefront and our guests.",
);

export default function page() {
  return (
    <main>
      <PageHeading heading="Gallery" src="/gallerybg.jpg" altTxt="A thali with curries, rice and naan" ground="var(--night)" />
      <Gallery />
    </main>
  );
}
