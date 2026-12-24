import type { Metadata, Viewport } from "next";
import { Mukta, Yatra_One } from "next/font/google";
import "./globals.css";
import Header from "@/Components/Shell/Header";
import Dock from "@/Components/Shell/Dock";
import Footer from "@/Components/Shell/Footer";
import PlateSheet from "@/Components/Plate/PlateSheet";
import JsonLd from "@/Components/Common/JsonLd";
import { restaurantData, siteUrl } from "@/lib/seo";
import { Analytics } from "@vercel/analytics/react";

// Self-hosted by Next.js: no request to Google, no layout shift while loading.
// Yatra One is drawn after hand-painted Indian signboards; Mukta is its quiet partner for reading.
const display = Yatra_One({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-display" });
const body = Mukta({ weight: ["400", "500", "700"], subsets: ["latin"], display: "swap", variable: "--font-body" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#c4122b",
};

// Each page sets its own title and description; these cover any page that does not, such as "not found".
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Sardeswari Restaurant, Badrinath",
  description: "Pure vegetarian restaurant in Badrinath since 1983, serving Indian, South Indian and Chinese food.",
  keywords: ["Best vegetarian restaurant in Badrinath", "Gujrati, Punjabi Food in Badrinath", "Best Dosa", "Best Aloo Paratha", "Best Chole Bhature", "Best Coffee"],
  icons: {
    icon: "/favicon.png",
    apple: "/apple-icon.png",
  },
  robots: {
    index: true, // Allow indexing
    follow: true, // Allow following links on the page
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable}`}>
        <Header />
        {children}
        <Footer />
        <Dock />
        <PlateSheet />
        <JsonLd data={restaurantData} />
        <Analytics />
      </body>
    </html>
  );
}
