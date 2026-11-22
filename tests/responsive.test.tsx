import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Landing from "@/app/page";
import TopNav from "@/components/nav/top-nav";
import BlogSection from "@/components/home/blog-section";
import Pricing from "@/components/home/pricing";
import Footer from "@/components/footer";
import Layout from "@/app/layout";

describe("responsive variant classes (source breakpoints)", () => {
  it("nav links hidden on phone, visible from tablet; hamburger always present", () => {
    const { container } = render(<TopNav />);
    const nav = container.querySelector("nav")!;
    expect(nav.className).toContain("hidden");
    expect(nav.className).toContain("tablet:flex");
    expect(container.querySelector("[data-hamburger]")).not.toBeNull();
  });

  it("blog grid: 1-col phone / 2-col tablet / 4-col desktop", () => {
    const { container } = render(<BlogSection />);
    const grid = container.querySelectorAll("[data-blog-card]")[0]
      ?.parentElement!.className;
    expect(grid).toContain("tablet:grid-cols-2");
    expect(grid).toContain("desktop:grid-cols-4");
  });

  it("pricing hidden on phone (source hidden-9lobmb)", () => {
    const { container } = render(<Pricing />);
    expect(
      container.querySelector("[data-pricing-wrapper]")!.className,
    ).toContain("hidden");
  });

  it("footer stacks on phone, 2-col from tablet", () => {
    const { container } = render(<Footer />);
    const grid = container.querySelector("[data-footer-grid]")!.className;
    expect(grid).toContain("tablet:grid-cols-2");
  });

  it("hero wordmark scales 75 → tablet → desktop", () => {
    const { container } = render(<Landing />);
    const h1 = container.querySelector("h1")!;
    expect(h1.className).toContain("text-[75px]");
    expect(h1.className).toContain("tablet:text-[110px]");
    expect(h1.className).toContain("desktop:text-[176px]");
  });
});

describe("layout providers mounted", () => {
  it("layout renders nav, floating nav and footer around children", () => {
    const { getByText, container } = render(
      <Layout>
        <p>children-marker</p>
      </Layout>,
    );
    expect(getByText("children-marker")).toBeInTheDocument();
    // top nav mounted
    expect(container.querySelector("[data-hamburger]")).not.toBeNull();
    // footer legal line mounted
    expect(container.textContent).toContain("© 2026 Fixed™ Studio");
  });
});
