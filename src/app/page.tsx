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
import ScrollMask from "@/components/shared/scroll-mask";
import CurveDivider from "@/components/shared/curve-divider";

export default function Landing() {
  return (
    <main>
      <Hero />

      <ScrollMask>
        <WorkSection />
      </ScrollMask>

      <WhoWeAre />

      {/* vision: white curve bites into the dark section */}
      <div className="relative">
        <Vision />
        <CurveDivider tone="white" className="!z-20" />
      </div>

      <Services />

      <Showreel />

      <ScrollMask>
        <Pricing />
      </ScrollMask>

      <Testimonials />

      <Stats />

      <ScrollMask>
        <BlogSection />
      </ScrollMask>

      <ContactSection />
    </main>
  );
}
