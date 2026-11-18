import Hero from "@/components/home/hero";

const STUBS = [
  "work",
  "who-we-are",
  "vision",
  "services",
  "showreel",
  "pricing",
  "testimonials",
  "stats",
  "blog",
  "contact",
] as const;

export default function Landing() {
  return (
    <main>
      <Hero />
      {STUBS.map((name) => (
        <section key={name} data-section={name} className="min-h-[40vh]" />
      ))}
    </main>
  );
}
