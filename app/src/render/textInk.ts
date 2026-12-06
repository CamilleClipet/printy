/**
 * How text is turned into printer dots (Settings → Small text). "standard" is the default and prints
 * exactly as before; the others are opt-in and make thin strokes in small text print darker.
 */
export const TEXT_INKS = ["standard", "darker", "darkest", "outline"] as const;
export type TextInk = typeof TEXT_INKS[number];

export const TEXT_INK_LABELS: Record<TextInk, string> = {
  standard: "Standard",
  darker: "Darker edges",
  darkest: "Darkest edges",
  outline: "Thin outline",
};

export const TEXT_INK_HINTS: Record<TextInk, string> = {
  standard: "Letter edges print where they're at least half black. Sharpest, but thin strokes in small or italic text can break up.",
  darker: "Letter edges also print where they're light gray (35% or darker). Fills in thin strokes, letters get slightly bolder.",
  darkest: "Letter edges print even where they're very light gray (25% or darker). Thin strokes come out solid, letters look noticeably bolder.",
  outline: "Adds a half-dot outline around each letter. Thickens thin strokes most, keeps large text close to standard.",
};

export const isTextInk = (value: unknown): value is TextInk => TEXT_INKS.includes(value as TextInk);

/** Gray level (0 black … 255 white) below which a pixel prints, for "prints at N% gray or darker". */
const cutoffFor = (percentGray: number) => Math.round(255 * (1 - percentGray / 100));

export function textInkCutoff(ink: TextInk): number {
  if (ink === "darker") return cutoffFor(35);
  if (ink === "darkest") return cutoffFor(25);
  return 128;
}

/** Extra stroke drawn around glyphs, in dots (0 = none). */
export const textInkOutline = (ink: TextInk): number => (ink === "outline" ? 0.5 : 0);
