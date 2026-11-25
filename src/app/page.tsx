import Hero from "@/components/home/hero";
import WorkSection from "@/components/home/work-section";
import WhoWeAre from "@/components/home/who-we-are";
import Vision from "@/components/home/vision";
import Services from "@/components/home/services";
import Showreel from "@/components/home/showreel";
import Pricing from "@/components/home/pricing";
import Testimonials from "@/components/home/testimonials";
import Stats from "@/components/home/stats";
import BlogSection from "@/components/home/blog-section";
import ContactSection from "@/components/home/contact-section";
import MaskedCurve from "@/components/shared/masked-curve";

/**
 * Source landing: a collapsing circle divider after every section.
 * Tones extracted from the reference HTML (gray ×2, white ×6, black ×2);
 * flip = the ellipse's bottom arc rises into the section above.
 */
export default function Landing() {
  return (
    <main>
      <Hero />

      {/* hero → work: gray dome */}
      <MaskedCurve tone="gray" />

      <WorkSection />

      {/* work → who-we-are: gray valley */}
      <MaskedCurve tone="gray" flip />

      <WhoWeAre />

      {/* who-we-are → vision: white dips into the dark section */}
      <MaskedCurve tone="white" flip />

      <Vision />

      {/* vision → services: white dome rises */}
      <MaskedCurve tone="white" />

      <Services />

      {/* services → showreel: white dips into the dark reel */}
      <MaskedCurve tone="white" flip />

      <Showreel />

      {/* showreel → pricing: white dome */}
      <MaskedCurve tone="white" />

      <Pricing />

      {/* pricing → testimonials: white dome */}
      <MaskedCurve tone="white" />

      <Testimonials />

      {/* testimonials → stats: black dome */}
      <MaskedCurve tone="black" />

      <Stats />

      {/* stats → blog: black valley */}
      <MaskedCurve tone="black" flip />

      <BlogSection />

      {/* blog → contact: white valley */}
      <MaskedCurve tone="white" flip />

      <ContactSection />
    </main>
  );
}
