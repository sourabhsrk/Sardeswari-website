import Link from "next/link";
import TopPicksCarousel from "./TopPicksCarousel";
import PopItemStyles from "./PopularItems.module.css";
import menuItems from "../../../public/cms/MenuItems.model.json";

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
              <Link href="/menu" className={PopItemStyles['button-28']}>See More Items</Link>
            </div>
          </div>
        </div>
        <div className={PopItemStyles.carousel}>
          <TopPicksCarousel items={Object.entries(menuItems["PopItems"].value)} />
        </div>
      </div>
    </div>
  )
}
