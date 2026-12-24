"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { SearchIcon } from "../Common/Icons";
import styles from "./Menu.module.css";

type Props = { sections: { key: string; heading: string; img: string }[] };

const budgets = [
  { label: "Any price", max: Infinity },
  { label: "Under ₹100", max: 100 },
  { label: "Under ₹200", max: 200 },
];

const plain = (text: string) => text.toLowerCase().replace(/[^a-z0-9 ]/g, "");
const all = (selector: string) => Array.from(document.querySelectorAll<HTMLElement>(`#menu-list ${selector}`));

export default function MenuTools({ sections }: Props) {
  const [query, setQuery] = useState("");
  const [max, setMax] = useState(Infinity);
  const [active, setActive] = useState(sections[0].key);
  const [found, setFound] = useState<number | null>(null);
  const railRef = useRef<HTMLUListElement>(null);

  // Search and budget
  useEffect(() => {
    const words = plain(query).split(" ").filter(Boolean);
    let count = 0;
    for (const section of all("[data-section]")) {
      let any = false;
      section.querySelectorAll<HTMLElement>("[data-dish]").forEach((dish) => {
        const text = plain(dish.dataset.dish!);
        const show = words.every((w) => text.includes(w)) && Number(dish.dataset.price) < max;
        dish.hidden = !show;
        if (show) { any = true; count++; }
      });
      section.hidden = !any;
    }
    const filtering = words.length > 0 || max !== Infinity;
    setFound(filtering ? count : null);

    // The list just got shorter: bring a guest who was far down the page back to the results.
    const layout = document.getElementById("menu-list")!.parentElement!;
    if (filtering && layout.getBoundingClientRect().top < 0) layout.scrollIntoView({ behavior: "auto" });
  }, [query, max]);

  // Which category is on screen, and tap a description to read all of it
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -65% 0px" },
    );
    all("[data-section]").forEach((s) => observer.observe(s));
    const list = document.getElementById("menu-list")!;
    const toggle = (e: MouseEvent) => {
      const desc = (e.target as HTMLElement).closest<HTMLElement>("[data-desc]");
      if (desc) desc.setAttribute("aria-expanded", String(desc.getAttribute("aria-expanded") !== "true"));
    };
    list.addEventListener("click", toggle);
    return () => {
      observer.disconnect();
      list.removeEventListener("click", toggle);
    };
  }, []);

  // Keep the active category visible in the sideways rail
  useEffect(() => {
    const rail = railRef.current!;
    const link = rail.querySelector<HTMLElement>(`[href="#${active}"]`);
    if (link && rail.scrollWidth > rail.clientWidth) {
      rail.scrollTo({ left: link.offsetLeft - (rail.clientWidth - link.offsetWidth) / 2, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
  }, [active]);

  const surprise = () => {
    const choices = all("[data-dish]:not([hidden])").filter((d) => !d.closest("[hidden]"));
    const pick = choices[Math.floor(Math.random() * choices.length)];
    if (!pick) return;
    pick.scrollIntoView({ block: "center", behavior: "auto" });
    pick.classList.remove(styles.chosen);
    void pick.offsetWidth; // restart the flip if the same dish comes up twice
    pick.classList.add(styles.chosen);
    navigator.vibrate?.([10, 40, 20]);
  };

  const reset = () => { setQuery(""); setMax(Infinity); };

  return (
    <div className={styles.tools}>
      <div className={styles.search}>
        <SearchIcon />
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search dishes" aria-label="Search dishes" enterKeyHint="search" />
        <button type="button" onClick={surprise}>Surprise me</button>
      </div>
      <ul ref={railRef} className={styles.rail} aria-label="Menu categories">
        {sections.map(({ key, heading, img }) => (
          <li key={key}>
            <a href={`#${key}`} aria-current={active === key ? "true" : undefined} onClick={reset}>
              <Image src={img} alt="" width={44} height={44} sizes="44px" />
              {heading}
            </a>
          </li>
        ))}
      </ul>
      <div className={styles.budget} role="group" aria-label="Budget">
        {budgets.map((b) => (
          <button key={b.label} type="button" aria-pressed={max === b.max} onClick={() => setMax(b.max)}>{b.label}</button>
        ))}
      </div>
      <p role="status" className={styles.found}>
        {found === null ? "" : found === 0 ? "No dishes match. " : `${found} ${found === 1 ? "dish" : "dishes"}. `}
        {found !== null && <button type="button" onClick={reset}>Show all</button>}
      </p>
    </div>
  );
}
