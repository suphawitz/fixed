import { render, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import BlogCard from "@/components/home/blog-card";
import BlogSection from "@/components/home/blog-section";
import ContactSection from "@/components/home/contact-section";
import Footer from "@/components/footer";
import { POSTS } from "@/lib/data/posts";
import { formatPostDate } from "@/lib/data/posts";

describe("BlogCard", () => {
  it("renders cover, date, title + 2 arrow icons", () => {
    const post = POSTS[0];
    const { container } = render(<BlogCard post={post} />);
    expect(container.querySelectorAll("[data-arrow-icon]")).toHaveLength(2);
    expect(container.textContent).toContain(
      "The power of simplicity in modern real brand design",
    );
    expect(container.textContent).toContain(formatPostDate(post.date));
    expect(container.querySelector("a")?.getAttribute("href")).toBe(
      `/news#${post.slug}`,
    );
  });

  it("arrow icons swap positions on hover (APPEAR_SPRING)", () => {
    const { container } = render(<BlogCard post={POSTS[0]} />);
    const root = container.querySelector("[data-blog-card]")!;
    // icons animate over each other like the source (DOM order is stable)
    expect(
      [...container.querySelectorAll("[data-arrow-icon]")].map((i) =>
        i.getAttribute("data-arrow-icon"),
      ),
    ).toEqual(["a", "b"]);
    const box = () =>
      container.querySelector("[data-arrows-hovered]")!.getAttribute("data-arrows-hovered");
    expect(box()).toBe("false");
    fireEvent.mouseEnter(root);
    expect(box()).toBe("true");
    fireEvent.mouseLeave(root);
    expect(box()).toBe("false");
  });
});

describe("BlogSection", () => {
  it("renders 4 cards + Smart insights + See all", () => {
    const { container } = render(<BlogSection />);
    expect(container.querySelectorAll("[data-blog-card]")).toHaveLength(4);
    expect(container.textContent).toContain("Smart\u00A0insights.");
    expect(container.textContent).toContain("See\u00A0all");
  });
});

describe("ContactSection", () => {
  it("form inputs + submit stays static (preventDefault)", () => {
    const { container } = render(<ContactSection />);
    expect(container.querySelector("form")).not.toBeNull();
    expect(container.querySelector("input[name='name']")).not.toBeNull();
    expect(container.querySelector("input[name='email']")).not.toBeNull();
    expect(container.textContent).toContain("Contact Us");
    const form = container.querySelector("form")!;
    const evt = new Event("submit", { bubbles: true, cancelable: true });
    form.dispatchEvent(evt);
    expect(evt.defaultPrevented).toBe(true);
  });

  it("Terms + Privacy copy", () => {
    const { container } = render(<ContactSection />);
    expect(container.textContent).toContain("Terms");
    expect(container.textContent).toContain("Privacy Policy");
  });
});

describe("Footer", () => {
  it("newsletter + legal row rebranded", () => {
    const { container } = render(<Footer />);
    expect(container.textContent).toContain("© 2026 Fixed™ Studio");
    expect(container.textContent).toContain("(Newsletter)");
    expect(container.textContent).toContain("No noise. Just curated updates.");
    expect(container.textContent).not.toMatch(/M[ōo]no/i);
    expect(container.textContent).toContain("Let’s\u00A0Collaborate");
  });

  it("curved top edge present", () => {
    const { container } = render(<Footer />);
    expect(container.querySelector("[data-footer-curve]")).not.toBeNull();
  });
});
