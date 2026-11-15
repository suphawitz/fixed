export type NavItem = { label: string; href: string };
export type Service = { num: string; title: string };
export type Stat = {
  front: { label: string; value: string; tagline: string };
  back: { num: string; metric: string; quote?: string };
};
export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  avatar: string;
};
export type Plan = {
  name: string;
  description: string;
  price: string;
  per: string;
  features: string[];
  timeline: string;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Studio", href: "/studio" },
  { label: "Work", href: "/work" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export const HERO_SERVICES = [
  "Web Design",
  "Social Media",
  "Marketing",
  "Development",
  "SEO Optimization",
];

export const HERO_INTRO =
  "No cookie cutter sites. No empty claims. Only practical tools and smart strategies that drive growth and build brands.";

export const WHO_WE_ARE_HEADING =
  "We shape brands with focus, intention, and impact.";

export const SERVICES: Service[] = [
  { num: "001", title: "Web Design" },
  { num: "002", title: "Social Media" },
  { num: "003", title: "Development" },
  { num: "004", title: "Brand Identity" },
  { num: "005", title: "Marketing" },
];

export const CLIENTS = ["LogoIspum®", "Circle®", "Radius®", "Light Studio®"];

export const STATS: Stat[] = [
  {
    front: {
      label: "Value created",
      value: "$174M",
      tagline: "Driving growth through smart solutions.",
    },
    back: {
      num: "001",
      metric: "CRI: 5.1% → 6.7%",
      quote:
        "We didn't expect smoother onboarding and a noticeable lift in qualified leads.",
    },
  },
  {
    front: {
      label: "Return client rate",
      value: "92%",
      tagline: "Building lasting partnerships built on trust.",
    },
    back: { num: "002", metric: "CRI: 2.9% → 4.4%" },
  },
  {
    front: {
      label: "Projects delivered",
      value: "+320",
      tagline: "Driving outcomes across industries.",
    },
    back: { num: "003", metric: "CRI: 1.7% → 2.6%" },
  },
  {
    front: {
      label: "Client retention",
      value: "88%",
      tagline: "Optimizing journeys that drive growth.",
    },
    back: { num: "004", metric: "CRI: 3.8% → 5.6%" },
  },
];

const AV = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=160&h=160&q=80`;

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "What stood out with Fixed™ was the balance between design quality and technical execution. Everything was thoughtful, scalable, and built with long-term use in mind.",
    author: "Camila Verga",
    role: "Head design at LogoIspum®",
    avatar: AV("photo-1494790108377-be9c29b29330"),
  },
  {
    quote:
      "Their ability to listen, challenge assumptions, and translate ideas into a clean digital system.",
    author: "Noah Cole",
    role: "Founder of Light Studio®",
    avatar: AV("photo-1472099645785-5658abf4ff4e"),
  },
  {
    quote:
      "We didn't just get a website — we got a solid digital foundation. Fixed™ is the kind of partner you want when building something meant to last.",
    author: "Amantha Doe",
    role: "Founder of Radius®",
    avatar: AV("photo-1438761681033-6461ffad8d80"),
  },
  {
    quote:
      "Working with Fixed™ felt like having an internal team rather than an external agency. They were proactive, detail-oriented, and genuinely invested in the outcome.",
    author: "Imane Blake",
    role: "Head design at Circle®",
    avatar: AV("photo-1544005313-94ddf0286df2"),
  },
];

export const PRICING: Plan[] = [
  {
    name: "Starter",
    description: "Built for early-stage teams establishing their online presence.",
    price: "$2,000",
    per: "project",
    features: [
      "Tailored website layouts",
      "Core SEO configuration",
      "Mobile-first responsive design",
      "Brand-ready UI framework",
      "Ideal for new launches and rebrands",
    ],
    timeline: "1-2 weeks",
  },
  {
    name: "Growth",
    description:
      "Designed for businesses ready to elevate their digital experience.",
    price: "$4,000",
    per: "project",
    features: [
      "High-end design with smooth interactions",
      "Complete on-site SEO setup",
      "Adaptive layouts for every screen",
      "CMS setup for content or case studies",
      "Performance tuning & optimization",
    ],
    timeline: "2-3 weeks",
  },
];

export const FAQ_ITEMS = [
  "What services does your agency offer?",
  "How do you determine the right strategy?",
  "How long does a typical project take?",
  "Do you work with businesses in any industry?",
];

export const STATS_HEADING = "Fixed™ stands behind the data.";

export const STATS_INTRO =
  "Our success is reflected in the numbers we achieve for our clients. Every project is designed with measurable growth at its core.";

export const PRICING_HEADING = "Choose the plan that fits you best.";
