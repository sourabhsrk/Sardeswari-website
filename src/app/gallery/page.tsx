import PageHeading from "@/Components/Common/PageHeading";
import Gallery from "@/Components/Gallery/Gallery";

export default function page() {
  return (
    <main>
      <PageHeading heading="Gallery" src="/gallerybg.jpg" altTxt="A thali with curries, rice and naan" ground="var(--night)" />
      <Gallery />
    </main>
  );
}
