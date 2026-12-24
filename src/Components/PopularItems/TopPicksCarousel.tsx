"use client";
import ItemCard from "../Common/ItemCard";
import { A11y, Keyboard, Mousewheel, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

type TopPick = { imgsrc: string; altTxt: string; name: string; description: string };

// Only the slider runs in the browser; it receives just the Top Picks, not the whole menu.
export default function TopPicksCarousel({ items }: { items: [string, TopPick][] }) {
  return (
    <Swiper
      modules={[A11y, Keyboard, Mousewheel, Pagination]}
      keyboard={{ enabled: true, onlyInViewport: true }}
      mousewheel={{ forceToAxis: true, releaseOnEdges: true }}
      pagination={{ clickable: true }}
      aria-label="Top picks"
      tabIndex={0}
      loop
      spaceBetween={20}
      slidesPerView={1}
      breakpoints={{
        471: { slidesPerView: 1.2 },
        531: { slidesPerView: 1.5 },
        739: { slidesPerView: 2.2 },
        981: { slidesPerView: 3 },
        1286: { slidesPerView: 4 },
        1601: { slidesPerView: 5 },
      }}
    >
      {items.map(([key, item]) => (
        <SwiperSlide key={key}>
          <ItemCard item={item} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
