import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/shared/smooth-scroll";
import Cursor from "@/components/cursor/cursor";
import TopNav from "@/components/nav/top-nav";
import FloatingNav from "@/components/nav/floating-nav";
import Footer from "@/components/footer";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fixed™ — Design Studio",
  description:
    "Fixed™ Studio — web design, social media, marketing, development and SEO. No cookie cutter sites.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <SmoothScroll>
          <TopNav />
          <Cursor />
          {children}
          <FloatingNav />
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
