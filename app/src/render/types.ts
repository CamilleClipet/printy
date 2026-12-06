/**
 * `threshold: true` → black/white cut-off, `false` → Floyd–Steinberg dither.
 * `cutoff` is the gray level (0 black … 255 white) below which a pixel prints; default 128 (50%).
 */
export type RenderSource = { canvas: HTMLCanvasElement; threshold: boolean; cutoff?: number };
export type RenderedPrint = { bits: Uint8Array; height: number; width: number };
