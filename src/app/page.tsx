import Hero from "@/Components/Home/Hero";
import Kitchen from "@/Components/Home/Kitchen";
import Owner from "@/Components/Home/Owner";
import Services from "@/Components/Home/Services";
import Social from "@/Components/Home/Social";
import Testimonials from "@/Components/Home/Testimonials";
import TopPicks from "@/Components/Home/TopPicks";
import Upcoming from "@/Components/Home/Upcoming";

export default function Home() {
  return (
    <main>
      <Hero />
      <Upcoming />
      <TopPicks />
      <Kitchen />
      <Owner />
      <Services />
      <Testimonials />
      <Social />
    </main>
  );
}
