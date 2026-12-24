import PageHeading from "@/Components/Common/PageHeading";
import MenuList from "@/Components/Menu/MenuList";

export default function page() {
  return (
    <main>
      <PageHeading heading="Our Menu" src="/menubg.jpg" altTxt="Palak paneer in a pan with naan" />
      <MenuList />
    </main>
  );
}
