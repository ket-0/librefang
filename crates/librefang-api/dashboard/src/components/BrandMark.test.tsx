import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { BrandMark } from "./BrandMark";

describe("BrandMark", () => {
  it("is hidden from assistive tech by default", () => {
    const { container } = render(<BrandMark size={26} />);
    expect(container.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
  });

  it("exposes an ASCII accessible name when labelled", () => {
    render(<BrandMark size={26} labelled />);
    expect(screen.getByRole("img", { name: "Aiworker" })).toBeTruthy();
  });
});
