/** Same as Print Pak's default preset (Architecture), from
 * /Users/camille.clipet/Documents/Perso/printpak-app/app/src/state/toneStore.ts.
 */
export const PHOTO_SKY = 65;
export const PHOTO_WHITE = 180;
export const PHOTO_FLOOR = 40;
export const PHOTO_GAMMA = 80;
export const PHOTO_SHARP = 14;
export const PHOTO_BLUR = 0;
export const PHOTO_BLACK_POINT = 20;

/** Composite RGBA pixels onto white paper, returning opaque RGBA pixels. */
export function compositeOnWhite(rgba: ArrayLike<number>): Uint8Array {
  const output = new Uint8Array(rgba.length);
  for (let i = 0; i < rgba.length; i += 4) {
    const alpha = rgba[i + 3] / 255;
    const inverseAlpha = 1 - alpha;
    output[i] = rgba[i] * alpha + 255 * inverseAlpha;
    output[i + 1] = rgba[i + 1] * alpha + 255 * inverseAlpha;
    output[i + 2] = rgba[i + 2] * alpha + 255 * inverseAlpha;
    output[i + 3] = 255;
  }
  return output;
}

/** Convert RGBA pixels to Print Pak's sky-weighted grayscale. */
export function rgbaToGray(rgba: ArrayLike<number>): Float32Array {
  const gray = new Float32Array(rgba.length / 4);
  const t = PHOTO_SKY / 100;
  const wr = 0.299 + (0.10 - 0.299) * t;
  const wg = 0.587 + (0.25 - 0.587) * t;
  const wb = 0.114 + (0.65 - 0.114) * t;
  for (let i = 0; i < gray.length; i++) {
    const offset = i * 4;
    gray[i] = wr * rgba[offset] + wg * rgba[offset + 1] + wb * rgba[offset + 2];
  }
  return gray;
}

/** Separable running-sum box blur copied from Print Pak's engine/blur.ts. */
export function boxBlur(gray: Float32Array, width: number, height: number, radius: number): Float32Array {
  if (radius <= 0) return gray;
  const horizontal = new Float32Array(gray.length);
  const output = new Float32Array(gray.length);
  for (let y = 0; y < height; y++) {
    const row = y * width;
    let sum = 0;
    let count = 0;
    for (let x = 0; x <= radius && x < width; x++) {
      sum += gray[row + x];
      count++;
    }
    for (let x = 0; x < width; x++) {
      horizontal[row + x] = sum / count;
      const add = x + radius + 1;
      const remove = x - radius;
      if (add < width) {
        sum += gray[row + add];
        count++;
      }
      if (remove >= 0) {
        sum -= gray[row + remove];
        count--;
      }
    }
  }
  for (let x = 0; x < width; x++) {
    let sum = 0;
    let count = 0;
    for (let y = 0; y <= radius && y < height; y++) {
      sum += horizontal[y * width + x];
      count++;
    }
    for (let y = 0; y < height; y++) {
      output[y * width + x] = sum / count;
      const add = y + radius + 1;
      const remove = y - radius;
      if (add < height) {
        sum += horizontal[add * width + x];
        count++;
      }
      if (remove >= 0) {
        sum -= horizontal[remove * width + x];
        count--;
      }
    }
  }
  return output;
}

/** Sharpen using Print Pak's radius-one box blur and default sharp amount. */
export function sharpenGray(gray: Float32Array, width: number, height: number): Float32Array {
  if (width < 1 || height < 1 || gray.length !== width * height) {
    throw new RangeError("Grayscale data length must match positive image dimensions");
  }
  const blur = boxBlur(gray, width, height, 1);
  const output = new Float32Array(gray.length);
  const amount = PHOTO_SHARP / 10;
  for (let i = 0; i < gray.length; i++) {
    output[i] = Math.max(0, Math.min(255, gray[i] + (gray[i] - blur[i]) * amount));
  }
  return output;
}

/** Map grayscale through Print Pak's default black point, white point, gamma, and floor. */
export function applyPhotoTone(gray: ArrayLike<number>): Float32Array {
  const output = new Float32Array(gray.length);
  const gamma = PHOTO_GAMMA / 100;
  const floor = PHOTO_FLOOR / 100;
  for (let i = 0; i < gray.length; i++) {
    let value = (gray[i] - PHOTO_BLACK_POINT) / Math.max(PHOTO_WHITE - PHOTO_BLACK_POINT, 1);
    value = Math.pow(Math.max(0, Math.min(1, value)), gamma);
    output[i] = (floor + value * (1 - floor)) * 255;
  }
  return output;
}

/** Print Pak's left-to-right Floyd–Steinberg pass; zero means black ink. */
export function ditherFloydSteinberg(gray: ArrayLike<number>, width: number, height: number): Uint8Array {
  if (width < 1 || height < 1 || gray.length !== width * height) {
    throw new RangeError("Grayscale data length must match positive image dimensions");
  }
  const output = new Uint8Array(width * height);
  const buffer = Float32Array.from(gray);
  const kernel: [number, number, number][] = [
    [1, 0, 7 / 16],
    [-1, 1, 3 / 16],
    [0, 1, 5 / 16],
    [1, 1, 1 / 16],
  ];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = y * width + x;
      const old = buffer[index];
      const value = old > 127 ? 255 : 0;
      output[index] = value;
      const error = old - value;
      for (const [dx, dy, weight] of kernel) {
        const nextX = x + dx;
        const nextY = y + dy;
        if (nextX >= 0 && nextX < width && nextY < height) {
          buffer[nextY * width + nextX] += error * weight;
        }
      }
    }
  }
  return output;
}
