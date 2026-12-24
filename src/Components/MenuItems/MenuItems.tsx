import "./MenuItemsStyles.css";
import MenuItemCard from "../Common/MenuItemCard";
import MenuCms from "../../../public/cms/MenuItems.model.json";
import { ExpandMoreIcon } from "../Common/Icons";
import { MenuItemType } from "@/types/commonTypes";

type MenuSection = { heading: string; value: Record<string, MenuItemType> };

// Native <details>/<summary> sections: expand and collapse with no JavaScript.
// Images inside a closed section are lazy, so they only load when it is opened.
export default function MenuItems() {
  return (
    <div className="menuPage">
      <p className="note">Note: All the Dishes are pure vegetarian.</p>
      {(Object.entries(MenuCms) as [string, MenuSection][]).map(([key, section], index) => (
        <details key={key} className="menuSection" open={index === 0}>
          <summary className="menuSectionSummary">
            <h2 className="menuSectionHeading">{section.heading}</h2>
            <ExpandMoreIcon className="menuSectionIcon" />
          </summary>
          <div className="menuSectionDetails">
            <div className="itemContainer">
              {Object.entries(section.value).map(([itemKey, item]) => (
                <MenuItemCard key={itemKey} item={item} />
              ))}
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
