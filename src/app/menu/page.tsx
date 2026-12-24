import PageHeading from "@/Components/Common/PageHeading";
import MenuList from "@/Components/Menu/MenuList";
import JsonLd from "@/Components/Common/JsonLd";
import { menuData, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/menu",
  "Menu with Prices: Thali, Dosa, Paneer | Sardeswari, Badrinath",
  "See the full pure veg menu and prices of Sardeswari Restaurant, Badrinath: thalis, paneer, dal, dosa, parathas, Chinese, tea and snacks.",
);

export default function page() {
  return (
    <main>
      <PageHeading heading="Our Menu" src="/menubg.jpg" altTxt="Palak paneer in a pan with naan" />
      <MenuList />
      <JsonLd data={menuData} />
    </main>
  );
}
