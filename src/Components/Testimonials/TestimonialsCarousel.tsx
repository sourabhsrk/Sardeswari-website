"use client";
import TestimonialCard from "../Common/TestimonialCard";
import { A11y, Keyboard, Mousewheel, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

type Review = { userName: string; source: string; userComment: string };

// Only the slider runs in the browser; the section around it is rendered on the server.
export default function TestimonialsCarousel({ reviews }: { reviews: [string, Review][] }) {
  return (
    <Swiper
      modules={[A11y, Keyboard, Mousewheel, Pagination]}
      keyboard={{ enabled: true, onlyInViewport: true }}
      mousewheel={{ forceToAxis: true, releaseOnEdges: true }}
      pagination={{ clickable: true }}
      aria-label="Customer testimonials"
      tabIndex={0}
      spaceBetween={20}
      slidesPerView={1}
      breakpoints={{
        520: { slidesPerView: 1.2 },
        650: { slidesPerView: 1.5 },
        800: { slidesPerView: 2 },
        1050: { slidesPerView: 2.5 },
        1250: { slidesPerView: 3 },
        1600: { slidesPerView: 4 },
      }}
    >
      {reviews.map(([key, value]) => (
        <SwiperSlide key={key}>
          <TestimonialCard testimonial={value} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
