// Generates src/printer/catalog/timini.generated.ts from a TiMini-Print checkout.
// Run with: npm run catalog -- /path/to/TiMini-Print (from app/).
// TiMini-Print: https://github.com/Dejniel/TiMini-Print (Apache-2.0).
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Families on Printy's roadmap (BLE-capable). Their models get full profile details.
// Every other model stays in the catalog as "known, unsupported" (detection + flags only).
const TARGET_FAMILIES = ['tiny', 'v5g', 'v5x', 'phomemo_esc', 'luck_normal', 'luck_normal_a4', 'niimbot'];

// Paper modes that print on an endless roll. A preset with no paper_mode is a plain roll too.
const CONTINUOUS_PAPER_MODES = new Set(['plain', 'document']);

const DETECTION_KEYS = {
  exact_names: 'exactNames',
  prefixes: 'prefixes',
  substrings: 'substrings',
  suffixes: 'suffixes',
  excluded_prefixes: 'excludedPrefixes',
  mac_prefixes: 'macPrefixes',
  mac_suffixes: 'macSuffixes',
  excluded_mac_suffixes: 'excludedMacSuffixes',
  manufacturer_data_suffixes: 'manufacturerDataSuffixes',
  manufacturer_data_lengths: 'manufacturerDataLengths',
  marketing_names: 'marketingNames',
  all_of: 'allOf',
  name_pattern: 'namePattern',
};

const MODEL_KEYS = new Set([
  'model_key', 'profile_key', 'detections', 'origin_ids', 'whitespace_mode', 'protocol_override',
  'additional_paper_presets', 'profile_runtime_preset_key', 'marketing_names', 'identity_names',
  'image_pipeline', 'preparation_recipe',
]);

const PRESET_KEYS = {
  label: 'label',
  paper_mode: 'paperMode',
  paper_width_px: 'paperWidthPx',
  render_width_px: 'renderWidthPx',
  render_height_px: 'renderHeightPx',
  raster_width_px: 'rasterWidthPx',
  raster_height_px: 'rasterHeightPx',
  paper_height_px: 'paperHeightPx',
  max_height_px: 'maxHeightPx',
  left_padding_px: 'leftPaddingPx',
  top_padding_px: 'topPaddingPx',
  rotation_degrees: 'rotationDegrees',
  nominal_width_mm: 'nominalWidthMm',
  nominal_height_mm: 'nominalHeightMm',
  standard_format: 'standardFormat',
};

const fail = (message) => {
  throw new Error(`gen-printer-catalog: ${message}`);
};

const source = process.argv[2] ?? fail('usage: node scripts/gen-printer-catalog.mjs <TiMini-Print checkout>');
const readJson = (name) => JSON.parse(readFileSync(join(source, 'timiniprint', 'data', name), 'utf8'));
const sha = execFileSync('git', ['-C', source, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();

const models = readJson('printer_models.json');
const profiles = new Map(readJson('printer_profiles.json').map((profile) => [profile.profile_key, profile]));
const presets = readJson('printer_paper_presets.json');
const origins = readJson('origins.json');

// TiMini writes patterns as Python `(?s:(?-i:BODY))`: dot matches newlines, always case-sensitive.
// Safari can't be trusted with regexp modifier groups, so unwrap to a plain JS source + flags.
function translatePattern(pattern, modelKey) {
  const wrapped = /^\(\?s:\(\?-i:(.*)\)\)$/s.exec(pattern);
  if (!wrapped) fail(`${modelKey}: unsupported name_pattern wrapper ${pattern}`);
  const body = wrapped[1];
  if (/\(\?[a-zA-Z-]|\(\?P|\(\?<[^=!]|\\[AZz]/.test(body)) fail(`${modelKey}: unsupported name_pattern syntax ${pattern}`);
  const source = `^(?:${body})$`;
  new RegExp(source, 's');
  return { source, flags: 's', caseSensitive: true };
}

function convertDetection(detection, modelKey) {
  const out = {};
  for (const [key, value] of Object.entries(detection)) {
    const target = DETECTION_KEYS[key] ?? fail(`${modelKey}: unknown detection key ${key}`);
    if (key === 'name_pattern') out[target] = translatePattern(value, modelKey);
    else if (key === 'all_of') { if (value) out[target] = true; }
    else if (value.length) out[target] = value;
  }
  return out;
}

function resolvePreset(reference, owner) {
  const { key, ...overrides } = typeof reference === 'string' ? { key: reference } : reference;
  for (const field of Object.keys(overrides)) {
    if (!['nominal_width_mm', 'nominal_height_mm', 'standard_format'].includes(field)) fail(`${owner}: preset override ${field}`);
  }
  const preset = presets[key] ?? fail(`${owner}: unknown paper preset ${key}`);
  const out = { key };
  for (const [field, value] of Object.entries({ ...preset, ...overrides })) {
    const target = PRESET_KEYS[field] ?? fail(`preset ${key}: unknown field ${field}`);
    out[target] = value;
  }
  return out;
}

const catalog = models.map((model) => {
  for (const key of Object.keys(model)) if (!MODEL_KEYS.has(key)) fail(`${model.model_key}: unknown model key ${key}`);
  const profile = profiles.get(model.profile_key) ?? fail(`${model.model_key}: unknown profile ${model.profile_key}`);
  const family = model.protocol_override?.type ?? profile.protocol_default.type;
  const variant = model.protocol_override?.packets_type ?? profile.protocol_default.packets_type;
  const paperPresets = [
    ...profile.paper_presets.map((ref) => resolvePreset(ref, `profile ${profile.profile_key}`)),
    ...(model.additional_paper_presets ?? []).map((ref) => resolvePreset(ref, `model ${model.model_key}`)),
  ];
  const out = {
    modelKey: model.model_key,
    profileKey: model.profile_key,
    family,
    ...(variant ? { variant } : {}),
    originIds: model.origin_ids,
    whitespaceMode: model.whitespace_mode ?? 'remove',
    ...(model.marketing_names?.length ? { marketingNames: model.marketing_names } : {}),
    detections: model.detections.map((detection) => convertDetection(detection, model.model_key)),
    useSpp: profile.use_spp,
    dpi: profile.dev_dpi,
    widthDots: paperPresets[0].paperWidthPx,
    canPrintLabel: profile.can_print_label,
    continuous: paperPresets.some((preset) => preset.paperMode === undefined || CONTINUOUS_PAPER_MODES.has(preset.paperMode)),
  };
  if (TARGET_FAMILIES.includes(family)) {
    out.profile = {
      stream: { chunkSize: profile.stream.chunk_size, delayMs: profile.stream.delay_ms },
      imageEncoding: (model.image_pipeline ?? profile.default_image_pipeline).encoding,
      postPrintFeedCount: profile.post_print_feed_count,
      ...(profile.ble_mtu_request ? { bleMtuRequest: profile.ble_mtu_request } : {}),
      paperPresets,
    };
  }
  return out;
});

const header = `// GENERATED FILE, do not edit. Regenerate with: npm run catalog -- <TiMini-Print checkout>
//
// Derived from TiMini-Print printer catalog data (timiniprint/data/*.json)
// https://github.com/Dejniel/TiMini-Print @ ${sha}
// Copyright 2026 Daniel Banecki. Licensed under the Apache License, Version 2.0
// (see ./LICENSE.TiMini-Print and the repository NOTICE file).
// Modified for Printy: converted to TypeScript, fields renamed, name patterns translated
// to JavaScript regular expressions, profile details kept only for target families.
`;

const body = `${header}
import type { CatalogModel } from "./types";

export const TIMINI_COMMIT = ${JSON.stringify(sha)};

export const TARGET_FAMILIES = ${JSON.stringify(TARGET_FAMILIES)} as const;

export const ORIGINS: Readonly<Record<string, string>> = ${JSON.stringify(origins, null, 2)};

export const CATALOG_MODELS: readonly CatalogModel[] = ${JSON.stringify(catalog, null, 2)};
`;

const output = new URL('../src/printer/catalog/timini.generated.ts', import.meta.url);
writeFileSync(output, body);
console.log(`timini.generated.ts: ${catalog.length} models (${catalog.filter((model) => model.profile).length} with profile details) from ${sha}`);
