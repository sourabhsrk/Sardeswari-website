export const pages = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/menu", label: "Our Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
  { href: "/job", label: "Job" },
];

export const phones = ["9410122893", "9027877172", "7087792391", "9878332692"];
export const telLink = (phone: string) => `tel:+91${phone}`;

export const socials = [
  { kind: "instagram", name: "sardeswari", href: "https://www.instagram.com/sardeswari/" },
  { kind: "instagram", name: "sardeswarirestaurant", href: "https://www.instagram.com/sardeswarirestaurent/" },
  { kind: "facebook", name: "Sardeswari Sardeswari", href: "https://www.facebook.com/sardeswari.sardeswari" },
] as const;

export const reviewsLink = "https://g.co/kgs/v9UhLeQ";
export const directionsLink =
  "https://www.google.com/maps/dir/?api=1&destination=Sardeshwari+Restaurant+Badrinath";
