export type Post = {
  slug: string;
  title: string;
  date: string; // ISO
  cover: string;
  excerpt: string;
};

const U = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const POSTS: Post[] = [
  {
    slug: "the-power-of-simplicity",
    title: "The power of simplicity in modern real brand design",
    date: "2025-11-11",
    cover: U("photo-1524758631624-e2822e304c36"),
    excerpt:
      "Why restraint — fewer elements, sharper hierarchy — makes brands feel more considered, not less.",
  },
  {
    slug: "from-idea-to-execution",
    title: "From idea to execution: building products that last",
    date: "2025-07-10",
    cover: U("photo-1497366216548-37526070297c"),
    excerpt:
      "A practical path from first sketch to shipped product, and the habits that keep quality high along the way.",
  },
  {
    slug: "built-on-clarity",
    title: "Why great brands are built on clarity, not complexity",
    date: "2025-05-10",
    cover: U("photo-1549490349-8643362247b5"),
    excerpt:
      "Clarity compounds: when every decision has one obvious reason, brands scale without losing themselves.",
  },
  {
    slug: "systems-that-scale",
    title: "Designing digital systems that scale your business",
    date: "2025-04-10",
    cover: U("photo-1497366811353-6870744d04b2"),
    excerpt:
      "Systems beat one-offs — designing tokens, layouts and motion as reusable parts your team can grow with.",
  },
];

export function formatPostDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
