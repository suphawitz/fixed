export type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  cover: string;
  images: string[];
  description: string;
};

const U = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const PROJECTS: Project[] = [
  {
    slug: "forma-digital",
    title: "Forma Digital",
    client: "Forma Digital",
    year: "©26",
    cover: U("photo-1497366216548-37526070297c"),
    images: [
      U("photo-1497366811353-6870744d04b2"),
      U("photo-1524758631624-e2822e304c36"),
      U("photo-1497366754035-f200968a6e72"),
    ],
    description:
      "A digital studio site with a calm, editorial system — structured layouts, restrained color, and interactions that keep the work front and center.",
  },
  {
    slug: "nero-vision",
    title: "Nero Vision",
    client: "Nero Vision",
    year: "©25",
    cover: U("photo-1541701494587-cb58502866ab"),
    images: [
      U("photo-1551024709-8f23befc6f87"),
      U("photo-1524504388940-b1c1722653e1"),
      U("photo-1549490349-8643362247b5"),
    ],
    description:
      "A bold identity for a creative lab — high-contrast imagery, oversized type, and motion that carries the brand's confidence.",
  },
  {
    slug: "one-step",
    title: "One Step",
    client: "One Step",
    year: "©25",
    cover: U("photo-1529626455594-4ff0802cfb7e"),
    images: [
      U("photo-1517841905240-472988babdf9"),
      U("photo-1544005313-94ddf0286df2"),
      U("photo-1524504388940-b1c1722653e1"),
    ],
    description:
      "A step-by-step product launch site — clear sequencing, generous whitespace, and micro-interactions that guide the eye.",
  },
  {
    slug: "bold-moves",
    title: "Bold Moves",
    client: "Bold Moves",
    year: "©24",
    cover: U("photo-1506794778202-cad84cf45f1d"),
    images: [
      U("photo-1503341504253-dff4815485f1"),
      U("photo-1519085360753-af0119f7cbe7"),
      U("photo-1492562080023-ab3db95bfbce"),
    ],
    description:
      "A portfolio rebuild for a consultancy that wanted bigger swings — full-bleed imagery, decisive typography, and confident pacing.",
  },
];
