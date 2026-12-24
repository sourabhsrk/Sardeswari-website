import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/Components/Navbar";
import { Analytics } from "@vercel/analytics/react";

// Self-hosted by Next.js: no request to Google, no layout shift while loading.
const openSans = Open_Sans({ subsets: ["latin"], display: "swap" });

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
      <head>
        {/* Playwrite DE Grund (hero slogan) is not in this Next.js version's font list, so it still loads from Google. Only weight 400 is used. */}
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
        <link href="https://fonts.googleapis.com/css2?family=Playwrite+DE+Grund:wght@400&display=swap" rel="stylesheet"/>
      </head>
      <body className={openSans.className}>
        <Navbar />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
