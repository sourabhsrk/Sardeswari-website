"use client";
import TestimonialCard from "../Common/TestimonialCard";
import { A11y, Keyboard, Mousewheel, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "./TestimonialsStyles.css";
import reviewList from "../../../public/cms/UserReview.model.json";

export default function Testimonials() {
  return (
    <div className="tsection">
      <div className="tcontainer">
        <h2 className="theading">Testimonials</h2>
        <div className="tslider-container">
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
            {Object.entries(reviewList).map(([key, value]) => (
              <SwiperSlide key={key}>
                <TestimonialCard testimonial={value} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}
