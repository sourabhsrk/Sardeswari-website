import menuJson from "../../public/cms/MenuItems.model.json";
import type { MenuItemType } from "@/types/commonTypes";

// Single place that turns the CMS file into what the pages need.
export type Dish = {
  id: string;
  name: string;
  section: string;
  img: string;
  alt: string;
  description: string;
  quantity?: string;
  /** Price exactly as the menu states it, without trailing ".00". */
  priceLabel: string;
  /** Number used for totals and budget filters. */
  price: number;
};

export type MenuSection = { key: string; heading: string; dishes: Dish[] };

type RawSection = { heading: string; value: Record<string, MenuItemType> };
const raw = menuJson as unknown as Record<string, RawSection>;

const normalise = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

const toDish = (sectionKey: string, heading: string, itemKey: string, item: MenuItemType): Dish => ({
  id: `${sectionKey}/${itemKey}`,
  name: item.name,
  section: heading,
  img: item.imgsrc,
  alt: item.altTxt,
  description: item.description,
  quantity: item.quantity || undefined,
  priceLabel: item.price.replace(/\.00/g, "").replace("/", " / "),
  price: parseFloat(item.price) || 0,
});

const SPECIALS = "PopItems";

export const sections: MenuSection[] = Object.entries(raw).map(([key, section]) => ({
  key,
  heading: section.heading,
  dishes: Object.entries(section.value).map(([itemKey, item]) => toDish(key, section.heading, itemKey, item)),
}));

// Specials are listed twice on the menu (once in their own category). Give both entries
// the same id, so adding "Dal Makhni" from either place counts as one dish.
const regular = sections.filter((s) => s.key !== SPECIALS).flatMap((s) => s.dishes);
for (const dish of sections.find((s) => s.key === SPECIALS)?.dishes ?? []) {
  const twin = regular.find((d) => normalise(d.name) === normalise(dish.name) && d.price === dish.price);
  if (twin) dish.id = twin.id;
}

export const specials: Dish[] = sections.find((s) => s.key === SPECIALS)?.dishes ?? [];

const allDishes = [...regular, ...specials];
export const findDish = (id: string) => allDishes.find((d) => d.id === id);
export const findDishByName = (name: string) => allDishes.find((d) => normalise(d.name) === normalise(name));
