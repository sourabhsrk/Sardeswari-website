'use client';
import Image from "next/image";
import "./GalleryStyles.css";
import { useState } from "react";
import { Modal } from "@mui/material";
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import ZoomInRoundedIcon from '@mui/icons-material/ZoomInRounded';

type Layout = "" | "wide" | "tall" | "big";
type GalleryItem = { src: string; alt: string; layout: Layout };

const PHOTO_ALT = "Sardeswari Restaurant photo";
const VIDEO_ALT = "Video from Sardeswari Restaurant";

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
  { src: "SocialMediaImages/media1.jpg", alt: PHOTO_ALT, layout: "wide" },
  { src: "SocialMediaImages/media2.jpg", alt: PHOTO_ALT, layout: "wide" },
  { src: "SocialMediaImages/media8.jpg", alt: PHOTO_ALT, layout: "tall" },
  { src: "SocialMediaImages/media9.jpg", alt: PHOTO_ALT, layout: "" },
  { src: "SocialMediaImages/media3.jpg", alt: PHOTO_ALT, layout: "wide" },
  { src: "SocialMediaImages/media10.jpg", alt: PHOTO_ALT, layout: "" },
  { src: "SocialMediaImages/video1.mp4", alt: VIDEO_ALT, layout: "big" },
  { src: "SocialMediaImages/video2.mp4", alt: VIDEO_ALT, layout: "tall" },
  { src: "SocialMediaImages/media11.jpg", alt: PHOTO_ALT, layout: "tall" },
  { src: "SocialMediaImages/media4.jpg", alt: PHOTO_ALT, layout: "wide" },
  { src: "SocialMediaImages/media12.jpg", alt: PHOTO_ALT, layout: "wide" },
  { src: "SocialMediaImages/media5.jpg", alt: PHOTO_ALT, layout: "wide" },
  { src: "SocialMediaImages/media13.jpg", alt: PHOTO_ALT, layout: "tall" },
  { src: "SocialMediaImages/media14.jpg", alt: PHOTO_ALT, layout: "wide" },
  { src: "SocialMediaImages/media6.jpg", alt: PHOTO_ALT, layout: "wide" },
  { src: "SocialMediaImages/media19.jpg", alt: PHOTO_ALT, layout: "big" },
  { src: "SocialMediaImages/media16.jpg", alt: PHOTO_ALT, layout: "big" },
  { src: "SocialMediaImages/media7.jpg", alt: PHOTO_ALT, layout: "wide" },
  { src: "SocialMediaImages/media15.jpg", alt: PHOTO_ALT, layout: "wide" },
  { src: "SocialMediaImages/media18.jpg", alt: PHOTO_ALT, layout: "tall" },
  { src: "SocialMediaImages/media20.jpg", alt: PHOTO_ALT, layout: "big" },
  { src: "SocialMediaImages/media17.jpg", alt: PHOTO_ALT, layout: "wide" },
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
  const [currentItem, setCurrentItem] = useState<GalleryItem | null>(null);

  return (
    <section className="galleryContent">
      <div className="galleryIntro">
        <span className="galleryEyebrow">Moments at Sardeswari</span>
        <h2>A glimpse of our restaurant</h2>
        <p>Our dining hall, our food and the guests who make every day special.</p>
      </div>

      <div className="gallery">
        {galleryItems.map((item) => (
          <button
            type="button"
            key={item.src}
            className={`gallery-item ${item.layout}`}
            onClick={() => setCurrentItem(item)}
            aria-label={isVideo(item.src) ? `Play: ${item.alt}` : `Open: ${item.alt}`}
          >
            <Image
              src={`/${isVideo(item.src) ? item.src.replace(".mp4", "-poster.jpg") : item.src}`}
              alt={item.alt}
              fill
              sizes={tileSizes[item.layout]}
              className="gallery-image"
            />
            <span className="gallery-overlay" aria-hidden="true">
              {isVideo(item.src) ? (
                <span className="gallery-play"><PlayArrowRoundedIcon /></span>
              ) : (
                <span className="gallery-zoom"><ZoomInRoundedIcon /></span>
              )}
            </span>
          </button>
        ))}
      </div>

      <Modal
        open={!!currentItem}
        onClose={() => setCurrentItem(null)}
        aria-label={currentItem?.alt ?? "Gallery item"}
        className="modal"
        slotProps={{ backdrop: { sx: { backgroundColor: "rgba(0, 0, 0, 0.85)" } } }}
      >
        <div
          className="modalImgContainer"
          onClick={(e) => { if (e.target === e.currentTarget) setCurrentItem(null); }}
        >
          <button type="button" className="modalClose" onClick={() => setCurrentItem(null)} aria-label="Close">
            <CloseRoundedIcon />
          </button>
          {currentItem && (isVideo(currentItem.src) ? (
            <video src={`/${currentItem.src}`} controls autoPlay playsInline className="modalMedia" />
          ) : (
            <Image
              src={`/${currentItem.src}`}
              alt={currentItem.alt}
              fill
              sizes="90vw"
              className="modalPhoto"
            />
          ))}
        </div>
      </Modal>
    </section>
  );
}
