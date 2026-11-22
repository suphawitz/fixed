import type { Metadata } from "next";
import StudioContent from "@/components/studio/studio-content";

export const metadata: Metadata = {
  title: "Fixed™ — Studio",
  description: "Fixed™ Studio — who we are, how we work.",
};

export default function StudioPage() {
  return <StudioContent />;
}
