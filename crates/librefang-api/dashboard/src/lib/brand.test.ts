import { describe, expect, it } from "vitest";

import { BRAND_A11Y_LABEL, BRAND_ASCII, BRAND_NAME } from "./brand";

describe("brand constants", () => {
  it("displays the name with a capital lambda", () => {
    expect(BRAND_NAME).toBe("Λiworker");
  });

  it("keeps machine-facing and accessible forms ASCII", () => {
    expect(BRAND_ASCII).toMatch(/^[a-z]+$/);
    expect(BRAND_A11Y_LABEL).toMatch(/^[A-Za-z]+$/);
  });
});
