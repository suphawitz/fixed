import { describe, it, expect } from "vitest";
import { PROJECTS } from "@/lib/data/projects";
import { POSTS } from "@/lib/data/posts";
import {
  SERVICES,
  STATS,
  TESTIMONIALS,
  PRICING,
  FAQ_ITEMS,
  NAV_ITEMS,
  CLIENTS,
  HERO_INTRO,
  WHO_WE_ARE_HEADING,
} from "@/lib/data/content";

const unsplash = (u: string) => u.startsWith("https://images.unsplash.com/");

describe("projects", () => {
  it("has exactly 4 projects with the source slugs", () => {
    expect(PROJECTS.map((p) => p.slug)).toEqual([
      "forma-digital",
      "nero-vision",
      "one-step",
      "bold-moves",
    ]);
  });
  it("covers are unsplash urls and images non-empty", () => {
    for (const p of PROJECTS) {
      expect(unsplash(p.cover)).toBe(true);
      expect(p.images.length).toBeGreaterThan(0);
      expect(p.client).toBeTruthy();
      expect(p.year).toMatch(/©\d{2}/);
    }
  });
  it("titles carry no source brand", () => {
    for (const p of PROJECTS) expect(p.title).not.toMatch(/M[ōo]no/i);
  });
});

describe("posts", () => {
  it("has exactly 4 posts with source titles and dates", () => {
    expect(POSTS.map((p) => p.title)).toEqual([
      "The power of simplicity in modern real brand design",
      "From idea to execution: building products that last",
      "Why great brands are built on clarity, not complexity",
      "Designing digital systems that scale your business",
    ]);
    expect(POSTS.map((p) => p.date)).toEqual([
      "2025-11-11",
      "2025-07-10",
      "2025-05-10",
      "2025-04-10",
    ]);
    expect(POSTS.every((p) => unsplash(p.cover))).toBe(true);
  });
});

describe("content", () => {
  it("services rows 001-005 with exact source copy", () => {
    expect(SERVICES.map((s) => `${s.num} ${s.title}`)).toEqual([
      "001 Web Design",
      "002 Social Media",
      "003 Development",
      "004 Brand Identity",
      "005 Marketing",
    ]);
  });

  it("stats: 4 flip cards with front/back from source", () => {
    expect(STATS.length).toBe(4);
    expect(STATS[0].front).toMatchObject({
      label: "Value created",
      value: "$174M",
    });
    expect(STATS[1].front.value).toBe("92%");
    expect(STATS[2].front.value).toBe("+320");
    expect(STATS[3].front.value).toBe("88%");
    expect(STATS[0].back.metric).toBe("CRI: 5.1% → 6.7%");
    expect(STATS[0].back.quote).toBeTruthy();
  });

  it("testimonials: 4 quotes with authors/roles", () => {
    expect(TESTIMONIALS.length).toBe(4);
    for (const t of TESTIMONIALS) {
      expect(t.quote.length).toBeGreaterThan(40);
      expect(t.role).toBeTruthy();
      expect(t.author).toBeTruthy();
    }
    // rebrand: no Mōno anywhere
    expect(JSON.stringify(TESTIMONIALS)).not.toMatch(/M[ōo]no/i);
  });

  it("pricing: starter + growth plans from source", () => {
    expect(PRICING.map((p) => p.name)).toEqual(["Starter", "Growth"]);
    expect(PRICING[0].price).toBe("$2,000");
    expect(PRICING[1].price).toBe("$4,000");
    expect(PRICING[1].features).toContain("CMS setup for content or case studies");
    expect(FAQ_ITEMS.length).toBe(4);
  });

  it("nav + clients", () => {
    expect(NAV_ITEMS).toEqual([
      { label: "Home", href: "/" },
      { label: "Studio", href: "/studio" },
      { label: "Work", href: "/work" },
      { label: "News", href: "/news" },
      { label: "Contact", href: "/contact" },
    ]);
    expect(CLIENTS.length).toBe(4);
  });

  it("hero + about copy rebranded", () => {
    expect(HERO_INTRO).toContain("No cookie cutter sites");
    expect(HERO_INTRO).not.toMatch(/M[ōo]no/i);
    expect(WHO_WE_ARE_HEADING).toBe(
      "We shape brands with focus, intention, and impact.",
    );
  });

  it("nothing in content mentions the source brand", () => {
    const all = JSON.stringify({ PROJECTS, POSTS, SERVICES, STATS, TESTIMONIALS, PRICING, FAQ_ITEMS, HERO_INTRO, WHO_WE_ARE_HEADING });
    expect(all).not.toMatch(/M[ōo]no|Flowmance/i);
  });
});
