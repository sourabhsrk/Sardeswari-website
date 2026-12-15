'use client';
import ItemCard from "../Common/ItemCard";
import PopItemStyles from "./PopularItems.module.css";
import menuItems from "../../../public/cms/MenuItems.model.json";
import { A11y, Keyboard, Mousewheel, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

export default function PopularItems() {
  return (
    <div className={PopItemStyles.popItemSection}>
      <div className={PopItemStyles.popItemContainer}>
        <div className={PopItemStyles.heading}>
          <div className={PopItemStyles.shortLine}></div>
          <div className={PopItemStyles.banner}>
            <div>
              <h3>Top Picks</h3>
              <p>Make sure you try out the most loved menu items.</p>
            </div>
            <div className={PopItemStyles.MoreItemBtn}>
              <button className={PopItemStyles['button-28']} onClick={()=>window.location.href="/menu"}>See More Items</button>
            </div>
          </div>
        </div>
        <div className={PopItemStyles.carousel}>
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
            {Object.entries(menuItems["PopItems"].value).map(([key, item]) => (
              <SwiperSlide key={key}>
                <ItemCard item={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  )
}
