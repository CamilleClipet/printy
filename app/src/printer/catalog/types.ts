export type WhitespaceMode = "remove" | "trim" | "preserve";

export type NamePattern = { source: string; flags: string; caseSensitive: boolean };

export type DetectionRule = {
  exactNames?: readonly string[];
  prefixes?: readonly string[];
  substrings?: readonly string[];
  suffixes?: readonly string[];
  excludedPrefixes?: readonly string[];
  macPrefixes?: readonly string[];
  macSuffixes?: readonly string[];
  excludedMacSuffixes?: readonly string[];
  manufacturerDataSuffixes?: readonly string[];
  manufacturerDataLengths?: readonly number[];
  namePattern?: NamePattern;
  marketingNames?: readonly string[];
  allOf?: boolean;
};

export type PaperPreset = {
  key: string;
  label: string;
  paperMode?: string;
  paperWidthPx: number;
  renderWidthPx: number;
  renderHeightPx?: number;
  rasterWidthPx?: number;
  rasterHeightPx?: number;
  paperHeightPx?: number;
  maxHeightPx?: number;
  leftPaddingPx?: number;
  topPaddingPx?: number;
  rotationDegrees?: number;
  nominalWidthMm?: number;
  nominalHeightMm?: number;
  standardFormat?: string;
};

// Only present for models in a target family (see TARGET_FAMILIES).
export type CatalogProfile = {
  stream: { chunkSize: number; delayMs: number };
  imageEncoding: string;
  postPrintFeedCount: number;
  bleMtuRequest?: number;
  paperPresets: readonly PaperPreset[];
};

export type CatalogModel = {
  modelKey: string;
  profileKey: string;
  // Protocol family, e.g. "tiny", "v5g", "v5x". Matches PrinterDriver.family.
  family: string;
  variant?: string;
  originIds: readonly string[];
  whitespaceMode: WhitespaceMode;
  marketingNames?: readonly string[];
  detections: readonly DetectionRule[];
  // Bluetooth Classic (SPP) is preferred by the vendor app. Not available on iOS.
  useSpp: boolean;
  dpi: number;
  // Protocol-side width of the default paper preset, in dots.
  widthDots: number;
  canPrintLabel: boolean;
  // True when at least one paper preset is an endless roll (no paper mode, "plain" or "document").
  // False means fixed-size labels / sheets only.
  continuous: boolean;
  profile?: CatalogProfile;
};
