import { describe, expect, it } from "vitest";
import {
  applyPhotoTone,
  boxBlur,
  compositeOnWhite,
  ditherFloydSteinberg,
  rgbaToGray,
  sharpenGray,
} from "./photo";

describe("photo processing", () => {
  it("composites transparent pixels onto white", () => {
    const opaqueRgba = compositeOnWhite(new Uint8Array([
      0, 0, 0, 0,
      20, 40, 60, 255,
      0, 0, 0, 128,
    ]));

    expect(Array.from(opaqueRgba.slice(0, 4))).toEqual([255, 255, 255, 255]);
    expect(Array.from(opaqueRgba.slice(4, 8))).toEqual([20, 40, 60, 255]);
    expect(Array.from(opaqueRgba.slice(8, 12))).toEqual([127, 127, 127, 255]);
    expect(rgbaToGray(opaqueRgba)[0]).toBeCloseTo(255);
  });

  it("uses the default Architecture sky-weighted grayscale mix", () => {
    const gray = rgbaToGray(new Uint8Array([255, 0, 0, 255, 0, 255, 0, 255, 0, 0, 255, 255]));
    expect(gray[0]).toBeCloseTo(0.16965 * 255);
    expect(gray[1]).toBeCloseTo(0.36795 * 255);
    expect(gray[2]).toBeCloseTo(0.4624 * 255);
  });

  it("box-blurs a small image using clipped edge windows", () => {
    expect(Array.from(boxBlur(Float32Array.from([0, 0, 0, 255, 255, 255]), 3, 2, 1)))
      .toEqual([127.5, 127.5, 127.5, 127.5, 127.5, 127.5]);
  });

  it("does not alter uniform images when sharpening", () => {
    const uniform = new Float32Array(7 * 5).fill(143);
    expect(Array.from(sharpenGray(uniform, 7, 5))).toEqual(Array.from(uniform));
  });

  it("applies the default black point, floor, white point, and gamma", () => {
    const toned = applyPhotoTone(new Float32Array([0, 20, 100, 180, 255]));
    expect(toned[0]).toBe(102);
    expect(toned[1]).toBe(102);
    expect(toned[3]).toBe(255);
    expect(toned[4]).toBe(255);
    expect(toned[2]).toBeGreaterThan(102);
    expect(toned[2]).toBeLessThan(255);
  });

  it("matches Print Pak's left-to-right Floyd–Steinberg threshold and kernel", () => {
    const input = new Float32Array([127, 128, 200, 40, 140, 90, 255, 0, 127.5]);
    const expected = new Uint8Array(input.length);
    const buffer = Float32Array.from(input);
    const kernel: [number, number, number][] = [
      [1, 0, 7 / 16], [-1, 1, 3 / 16], [0, 1, 5 / 16], [1, 1, 1 / 16],
    ];
    for (let y = 0; y < 3; y++) {
      for (let x = 0; x < 3; x++) {
        const index = y * 3 + x;
        const old = buffer[index];
        const value = old > 127 ? 255 : 0;
        expected[index] = value;
        const error = old - value;
        for (const [dx, dy, weight] of kernel) {
          const nextX = x + dx;
          const nextY = y + dy;
          if (nextX >= 0 && nextX < 3 && nextY < 3) {
            buffer[nextY * 3 + nextX] += error * weight;
          }
        }
      }
    }
    expect(ditherFloydSteinberg(input, 3, 3)).toEqual(expected);
    expect(ditherFloydSteinberg(new Float32Array([127]), 1, 1)).toEqual(new Uint8Array([0]));
    expect(ditherFloydSteinberg(new Float32Array([127.5]), 1, 1)).toEqual(new Uint8Array([255]));
    expect(ditherFloydSteinberg(new Float32Array([128]), 1, 1)).toEqual(new Uint8Array([255]));
  });

  it("maps flat white to no ink and a flat black patch to about 60% ink", () => {
    const white = ditherFloydSteinberg(applyPhotoTone(new Float32Array(100).fill(255)), 10, 10);
    expect(Array.from(white).every((pixel) => pixel === 255)).toBe(true);

    const blackTone = applyPhotoTone(new Float32Array(100).fill(0));
    expect(blackTone.every((pixel) => pixel === 102)).toBe(true);
    const black = ditherFloydSteinberg(blackTone, 10, 10);
    const inkCoverage = Array.from(black).filter((pixel) => pixel === 0).length / black.length;
    expect(inkCoverage).toBeGreaterThan(0.55);
    expect(inkCoverage).toBeLessThan(0.65);
  });
});
