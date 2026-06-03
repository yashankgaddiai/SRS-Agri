import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "SRS Agri Sciences | Protecting Crops. Empowering Farmers.",
  description:
    "SRS Agri Sciences provides premium crop protection products, plant growth enhancers, and specialty agricultural formulations trusted by farmers and dealers across Telangana.",
  keywords:
    "SRS Agri Sciences, crop protection, pesticides, bio stimulants, farmer, agriculture, Telangana",
  openGraph: {
    title: "SRS Agri Sciences | Premium Agricultural Solutions",
    description: "Protecting Crops. Empowering Farmers.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#0B3D2E] focus:text-[#A6FF4D] focus:px-6 focus:py-3 focus:rounded-full focus:shadow-lg focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
