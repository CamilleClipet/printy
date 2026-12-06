import { describe, expect, it } from "vitest";
import { isTextInk, TEXT_INK_HINTS, TEXT_INK_LABELS, TEXT_INKS, textInkCutoff, textInkOutline } from "./textInk";

describe("text ink", () => {
  it("standard keeps the 50% cut-off and no outline", () => {
    expect(textInkCutoff("standard")).toBe(128);
    expect(textInkOutline("standard")).toBe(0);
  });

  it("maps each option to its cut-off and outline", () => {
    expect(textInkCutoff("darker")).toBe(166);
    expect(textInkCutoff("darkest")).toBe(191);
    expect(textInkCutoff("outline")).toBe(128);
    expect(textInkOutline("outline")).toBe(0.5);
    expect(textInkOutline("darker")).toBe(0);
  });

  it("has a label and a hint for every option", () => {
    for (const ink of TEXT_INKS) {
      expect(TEXT_INK_LABELS[ink]).toBeTruthy();
      expect(TEXT_INK_HINTS[ink]).toBeTruthy();
    }
  });

  it("rejects unknown or removed saved values", () => {
    expect(isTextInk("darker")).toBe(true);
    expect(isTextInk("dither")).toBe(false);
    expect(isTextInk(null)).toBe(false);
  });
});
