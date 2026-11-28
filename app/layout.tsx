import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/site";

const poppins = localFont({
  variable: "--font-poppins",
  display: "swap",
  src: [
    { path: "./fonts/Poppins-Regular.ttf", weight: "400" },
    { path: "./fonts/Poppins-Medium.ttf", weight: "500" },
    { path: "./fonts/Poppins-Bold.ttf", weight: "700" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} – Daily Tiffin & Dining Passes`, template: `%s | ${SITE.name}` },
  description:
    "Swinzy delivers fresh home-cooked tiffin from kitchens near you and lets you book dining passes at top restaurants. Choose Regular, Swaminarayan or Jain meals, with plans from 1 day to 1 year.",
  keywords: ["tiffin service", "home cooked food", "dining pass", "Jain food", "Swaminarayan food", "Ahmedabad tiffin", "Swinzy"],
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name} – Daily Tiffin & Dining Passes`,
    description: SITE.tagline,
    images: [{ url: "/og.png", width: 1024, height: 500 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
