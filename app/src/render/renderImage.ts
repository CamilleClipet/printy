import type { RenderSource } from "./types";
import { applyPhotoTone, boxBlur, compositeOnWhite, ditherFloydSteinberg, PHOTO_BLUR, rgbaToGray, sharpenGray } from "./photo";

const PHOTO_MAX_ROWS = 4000;
const renderedImages = new WeakMap<HTMLImageElement, { width: number; source: RenderSource }>();

export function renderImage(loadedImage: HTMLImageElement | null, width: number): RenderSource | null {
  if (!loadedImage) return null;
  const outputWidth = Math.max(1, Math.round(width));
  const cached = renderedImages.get(loadedImage);
  if (cached?.width === outputWidth) return cached.source;

  const sourceWidth = loadedImage.naturalWidth || loadedImage.width;
  const sourceHeight = loadedImage.naturalHeight || loadedImage.height;
  const outputHeight = Math.max(1, Math.min(Math.round(sourceHeight * outputWidth / sourceWidth), PHOTO_MAX_ROWS));

  const resized = document.createElement("canvas");
  resized.width = outputWidth;
  resized.height = outputHeight;
  const resizedContext = resized.getContext("2d")!;
  resizedContext.fillStyle = "#fff";
  resizedContext.fillRect(0, 0, outputWidth, outputHeight);
  resizedContext.imageSmoothingEnabled = true;
  resizedContext.imageSmoothingQuality = "high";
  resizedContext.drawImage(loadedImage, 0, 0, outputWidth, outputHeight);

  const imageData = resizedContext.getImageData(0, 0, outputWidth, outputHeight);
  const opaqueRgba = compositeOnWhite(imageData.data);
  let gray = rgbaToGray(opaqueRgba);
  if (PHOTO_BLUR > 0) gray = boxBlur(gray, outputWidth, outputHeight, PHOTO_BLUR);
  gray = sharpenGray(gray, outputWidth, outputHeight);
  const toned = applyPhotoTone(gray);
  const dithered = ditherFloydSteinberg(toned, outputWidth, outputHeight);

  const canvas = document.createElement("canvas");
  canvas.width = outputWidth;
  canvas.height = outputHeight;
  const context = canvas.getContext("2d")!;
  const output = context.createImageData(outputWidth, outputHeight);
  for (let i = 0; i < dithered.length; i++) {
    const offset = i * 4;
    output.data[offset] = dithered[i];
    output.data[offset + 1] = dithered[i];
    output.data[offset + 2] = dithered[i];
    output.data[offset + 3] = 255;
  }
  context.putImageData(output, 0, 0);

  const source = { canvas, threshold: true };
  renderedImages.set(loadedImage, { width: outputWidth, source });
  return source;
}
