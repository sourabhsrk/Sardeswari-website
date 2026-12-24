import type { Metadata } from "next";
import { sections } from "./menu";
import { phones, socials } from "./site";

export const siteUrl = "https://www.sardeswari.in";
const siteName = "Sardeswari Restaurant";

// The picture shown when a link is shared on WhatsApp, Facebook or X.
const shareImage = {
  url: `${siteUrl}/GalleryImages/restaurant-front-evening.jpg`,
  alt: "Restaurant Image",
};

/** Title, description and address of one page, for search results and shared links. */
export function pageMeta(path: string, title: string, description: string): Metadata {
  const url = `${siteUrl}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName, images: [shareImage], locale: "en_IN", type: "website" },
  };
}

const restaurantId = `${siteUrl}/#restaurant`;
const menuId = `${siteUrl}/menu#menu`;
const prices = sections.flatMap((s) => s.dishes.map((d) => d.price)).filter(Boolean);

// Facts about the restaurant in the form search engines read (schema.org).
// Google does not accept a business's own copy of its reviews here, so the rating is left out.
export const restaurantData = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": restaurantId,
  name: siteName,
  alternateName: ["Sardeshwari Restaurant", "Sardeswari"],
  description: "Pure vegetarian restaurant in Badrinath, serving Indian, South Indian and Chinese food since 1983.",
  url: siteUrl,
  logo: `${siteUrl}/Logo.png`,
  image: ["restaurant-front-night", "restaurant-front-evening", "guests-enjoying-thali"].map(
    (photo) => `${siteUrl}/GalleryImages/${photo}.jpg`,
  ),
  foundingDate: "1983",
  telephone: `+91${phones[0]}`,
  contactPoint: phones.map((phone) => ({ "@type": "ContactPoint", telephone: `+91${phone}`, contactType: "reservations" })),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Near Devlok Chowk, Across Nanda Devi",
    addressLocality: "Badrinath",
    addressRegion: "Uttarakhand",
    postalCode: "246422",
    addressCountry: "IN",
  },
  hasMap: "https://maps.google.com/?cid=5751837177483772106",
  servesCuisine: ["Vegetarian", "North Indian", "South Indian", "Punjabi", "Marwari", "Gujarati", "Indo-Chinese"],
  priceRange: `₹${Math.min(...prices)} - ₹${Math.max(...prices)}`,
  currenciesAccepted: "INR",
  acceptsReservations: true,
  hasMenu: { "@type": "Menu", "@id": menuId, url: `${siteUrl}/menu` },
  sameAs: socials.map((s) => s.href),
};

export const menuData = {
  "@context": "https://schema.org",
  "@type": "Menu",
  "@id": menuId,
  name: `${siteName} menu`,
  url: `${siteUrl}/menu`,
  inLanguage: "en",
  hasMenuSection: sections.map((section) => ({
    "@type": "MenuSection",
    name: section.heading,
    hasMenuItem: section.dishes.map((dish) => ({
      "@type": "MenuItem",
      name: dish.name,
      suitableForDiet: "https://schema.org/VegetarianDiet",
      offers: { "@type": "Offer", price: dish.price, priceCurrency: "INR" },
    })),
  })),
};
