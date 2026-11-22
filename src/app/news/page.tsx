import type { Metadata } from "next";
import NewsContent from "@/components/news/news-content";

export const metadata: Metadata = {
  title: "Fixed™ — News",
  description: "Smart insights from Fixed™ Studio.",
};

export default function NewsPage() {
  return <NewsContent />;
}
