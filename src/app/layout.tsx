import type { Metadata, Viewport } from "next";
import { Mukta, Yatra_One } from "next/font/google";
import "./globals.css";
import Header from "@/Components/Shell/Header";
import Dock from "@/Components/Shell/Dock";
import Footer from "@/Components/Shell/Footer";
import PlateSheet from "@/Components/Plate/PlateSheet";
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

export const metadata: Metadata = {
  title: "Best Restaurant in Badrinath | Sardeswari Restaurant",
  description: "We are serving the best food in Badrinath. Enjoy the finest South Indian, North Indian, Indo-Chinese, Marwari, Gujarati and Punjabi dishes.",
  keywords: ["Best vegetarian restaurant in Badrinath", "Gujrati, Punjabi Food in Badrinath", "Best Dosa", "Best Aloo Paratha", "Best Chole Bhature", "Best Coffee"],
  icons: {
    icon: "/favicon.png",
    apple: "/apple-icon.png",
  },
  robots: {
    index: true, // Allow indexing
    follow: true, // Allow following links on the page
  },
  openGraph: {
    title: "Best Restaurant in Badrinath | Sardeswari Restaurant",
  description: "We are serving the best food in Badrinath. Enjoy the finest South Indian, North Indian, Indo-Chinese, Marwari, Gujarati and Punjabi dishes.",
    url: "https://www.sardeswari.in",
    siteName: "Sardeswari Restaurant",
    images: [
      {
        url: "https://www.sardeswari.in/SocialMediaImages/media12.jpg",
        alt: "Restaurant Image",
      },
    ],
    type: "website"
  }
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
        <Analytics />
      </body>
    </html>
  );
}
