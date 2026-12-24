"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronIcon, CloseRoundedIcon, PlayIcon } from "../Common/Icons";
import styles from "./Gallery.module.css";

type Layout = "" | "wide" | "tall" | "big";
type GalleryItem = { src: string; alt: string; layout: Layout };

// Shown in this order. Tile size follows each photo's shape:
// "big" = 2x2, "wide" = landscape (2 columns), "tall" = portrait (2 rows), "" = 1x1.
// Keep the total cell count a multiple of 4 (big = 4, wide/tall = 2, normal = 1)
// so the last row ends without gaps on 4 columns (desktop/tablet) and 2 (mobile).
const galleryItems: GalleryItem[] = [
  // Newest photos
  { src: "GalleryImages/restaurant-front-night.jpg", alt: "Sardeswari Restaurant front with lit signboard at night", layout: "big" },
  { src: "GalleryImages/guests-enjoying-thali.jpg", alt: "Guests enjoying thali meals at Sardeswari Restaurant", layout: "wide" },
  { src: "GalleryImages/restaurant-entrance-night.jpg", alt: "Sardeswari Restaurant entrance and dining hall at night", layout: "" },
  { src: "GalleryImages/restaurant-front-evening.jpg", alt: "Sardeswari Restaurant storefront in the evening", layout: "" },
  { src: "GalleryImages/guests-dining-hall.jpg", alt: "Guests dining in the Sardeswari Restaurant hall", layout: "wide" },
  // Older photos and videos
  { src: "SocialMediaImages/media1.jpg", alt: "Dining hall of Sardeswari Restaurant with guests at the tables", layout: "wide" },
  { src: "SocialMediaImages/media2.jpg", alt: "Guests eating together in the dining hall", layout: "wide" },
  { src: "SocialMediaImages/media8.jpg", alt: "Raita topped with fresh coriander", layout: "tall" },
  { src: "SocialMediaImages/media9.jpg", alt: "Sarson ka saag with makki ki roti", layout: "" },
  { src: "SocialMediaImages/media3.jpg", alt: "Chole bhature with onion and cucumber", layout: "wide" },
  { src: "SocialMediaImages/media10.jpg", alt: "Curry topped with cashews and paneer, served with roti", layout: "" },
  { src: "SocialMediaImages/video1.mp4", alt: "Video of the Sardeswari Restaurant dining hall", layout: "big" },
  { src: "SocialMediaImages/video2.mp4", alt: "Video of guests at the tables in Sardeswari Restaurant", layout: "tall" },
  { src: "SocialMediaImages/media11.jpg", alt: "Thali with roti, rice, dal, vegetables and papad", layout: "tall" },
  { src: "SocialMediaImages/media4.jpg", alt: "Mixed vegetable curry topped with fresh coriander", layout: "wide" },
  { src: "SocialMediaImages/media12.jpg", alt: "Sardeswari Restaurant storefront with its Breakfast, Lunch, Dinner sign", layout: "wide" },
  { src: "SocialMediaImages/media5.jpg", alt: "A family sharing a meal at Sardeswari Restaurant", layout: "wide" },
  { src: "SocialMediaImages/media13.jpg", alt: "Thali with naan, dal, vegetables, rice, papad and salad", layout: "tall" },
  { src: "SocialMediaImages/media14.jpg", alt: "Sardeswari Restaurant signs lit up at night in Badrinath", layout: "wide" },
  { src: "SocialMediaImages/media6.jpg", alt: "Guests at a long table in the dining hall", layout: "wide" },
  { src: "SocialMediaImages/media19.jpg", alt: "Guests standing outside Sardeswari Restaurant", layout: "big" },
  { src: "SocialMediaImages/media16.jpg", alt: "Sardeswari Restaurant with the mountains of Badrinath behind it", layout: "big" },
  { src: "SocialMediaImages/media7.jpg", alt: "Sardeswari Restaurant with a traveller’s car parked outside", layout: "wide" },
  { src: "SocialMediaImages/media15.jpg", alt: "Guests at the entrance of Sardeswari Restaurant in the evening", layout: "wide" },
  { src: "SocialMediaImages/media18.jpg", alt: "Paratha with chana curry, tomato and cucumber", layout: "tall" },
  { src: "SocialMediaImages/media20.jpg", alt: "A tour group outside Sardeswari Restaurant", layout: "big" },
  { src: "SocialMediaImages/media17.jpg", alt: "A large group of guests outside Sardeswari Restaurant at night", layout: "wide" },
];

// Approximate rendered width of each tile, so next/image picks a sharp but small file.
const tileSizes: Record<Layout, string> = {
  big: "(max-width: 768px) 100vw, 50vw",
  wide: "(max-width: 768px) 100vw, 50vw",
  tall: "(max-width: 768px) 50vw, 25vw",
  "": "(max-width: 768px) 50vw, 25vw",
};

const isVideo = (src: string) => src.endsWith(".mp4");

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const item = open === null ? null : galleryItems[open];

  // Open/close the native <dialog> (gives the backdrop, Escape key and focus trap for free).
  useEffect(() => {
    const dialog = dialogRef.current!;
    if (item && !dialog.open) dialog.showModal();
    if (!item && dialog.open) dialog.close();
  }, [item]);

  const close = () => setOpen(null);
  const go = (step: number) =>
    setOpen((i) => (i === null ? i : (i + step + galleryItems.length) % galleryItems.length));

  return (
    <section className={styles.content}>
      <div className="wrap">
        <div className={styles.intro}>
          <h2 className="title">A glimpse of our restaurant</h2>
          <p>Our dining hall, our food and the guests who make every day special.</p>
        </div>
        <div className={styles.grid}>
          {galleryItems.map((entry, i) => (
            <button
              type="button"
              key={entry.src}
              className={`${styles.tile} ${entry.layout ? styles[entry.layout] : ""}`}
              onClick={() => setOpen(i)}
              aria-label={isVideo(entry.src) ? `Play: ${entry.alt}` : `Open: ${entry.alt}`}
            >
              <Image
                src={`/${isVideo(entry.src) ? entry.src.replace(".mp4", "-poster.jpg") : entry.src}`}
                alt={entry.alt}
                fill
                sizes={tileSizes[entry.layout]}
              />
              {isVideo(entry.src) && <span className={styles.play} aria-hidden="true"><PlayIcon /></span>}
            </button>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className={styles.viewer}
        aria-label={item?.alt ?? "Gallery item"}
        onClose={close}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        <div
          className={styles.media}
          onClick={(e) => e.target === e.currentTarget && close()}
          onTouchStart={(e) => {
            swipeStart.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
          }}
          onTouchEnd={(e) => {
            if (!swipeStart.current) return;
            const dx = e.changedTouches[0].clientX - swipeStart.current.x;
            const dy = e.changedTouches[0].clientY - swipeStart.current.y;
            swipeStart.current = null;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
          }}
        >
          {item && (isVideo(item.src) ? (
            <video key={item.src} src={`/${item.src}`} controls autoPlay playsInline />
          ) : (
            <Image key={item.src} src={`/${item.src}`} alt={item.alt} fill sizes="100vw" />
          ))}
        </div>
        <div className={styles.bar}>
          <button type="button" onClick={() => go(-1)} aria-label="Previous"><ChevronIcon className={styles.back} /></button>
          <span>{(open ?? 0) + 1} / {galleryItems.length}</span>
          <button type="button" onClick={() => go(1)} aria-label="Next"><ChevronIcon /></button>
          <button type="button" onClick={close} aria-label="Close"><CloseRoundedIcon /></button>
        </div>
      </dialog>
    </section>
  );
}
