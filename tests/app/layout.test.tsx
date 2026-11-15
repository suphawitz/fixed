import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Layout from "@/app/layout";

describe("RootLayout", () => {
  it("mounts Inter font variable on <html>", () => {
    render(
      <Layout>
        <p>x</p>
      </Layout>,
    );
    // React 19 hoists <html>/<body> to the document root
    expect(document.documentElement.className).toContain("--font-inter");
  });

  it("renders children inside body", () => {
    const { getByText } = render(
      <Layout>
        <p>brand-copy</p>
      </Layout>,
    );
    expect(getByText("brand-copy")).toBeInTheDocument();
    expect(document.body).toContainElement(getByText("brand-copy"));
  });
});
