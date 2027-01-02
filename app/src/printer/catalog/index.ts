// Printer catalog: data-driven model detection from a Bluetooth advertisement.
// Port of TiMini-Print timiniprint/devices/catalog.py (detect_model and ordering)
// (https://github.com/Dejniel/TiMini-Print @ 361af97b7559fd7c8f77323b66ccd6a9388b6b44).
// Copyright 2026 Daniel Banecki. Licensed under the Apache License, Version 2.0
// (see app/src/printer/catalog/LICENSE.TiMini-Print and the repository NOTICE file).
// Modified for Printy: rewritten in TypeScript, Capacitor advertisement helpers and driver lookup added.
// Overrides of generated data belong here, never in timini.generated.ts (see README.md).
import type { Advertisement, PrinterDriver } from "../driver";
import { DRIVERS } from "../drivers";
import { compareSpecificity, matchedSpecificity, normalizeName, ruleOrder, validateRule, type Specificity } from "./detection";
import { CATALOG_MODELS as RAW_MODELS } from "./timini.generated";
import type { CatalogModel, DetectionRule } from "./types";

export type { CatalogModel, CatalogProfile, DetectionRule, PaperPreset } from "./types";
export { ORIGINS, TARGET_FAMILIES, TIMINI_COMMIT } from "./timini.generated";

export type ModelMatch = { model: CatalogModel; detection: DetectionRule; originIds: string[] };

export type DetectionInput = {
  name: string;
  // MAC address on Android / web; an opaque UUID on iOS (never satisfies MAC rules).
  address?: string | null;
  // Each entry: 2-byte little-endian company id + payload. See manufacturerDataBytes().
  manufacturerData?: readonly Uint8Array[];
};

const lexCompare = (a: readonly number[], b: readonly number[]): number => {
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i];
  return 0;
};

// catalog.py _detection_specificity: order models by their longest trigger, then trigger count.
function modelOrder(model: CatalogModel): number[] {
  const triggers = model.detections.flatMap((rule) => [
    ...[...(rule.exactNames ?? []), ...(rule.prefixes ?? []), ...(rule.substrings ?? []), ...(rule.suffixes ?? [])].map((v) => normalizeName(v)),
    ...(rule.macSuffixes ?? []), ...(rule.macPrefixes ?? []), ...(rule.excludedMacSuffixes ?? []),
  ]);
  return [triggers.reduce((max, trigger) => Math.max(max, trigger.length), 0), triggers.length];
}

export type Catalog = {
  models: readonly CatalogModel[];
  detect(input: DetectionInput): ModelMatch[];
};

export function createCatalog(rawModels: readonly CatalogModel[]): Catalog {
  const models = rawModels
    .map((model) => ({ ...model, detections: model.detections.map(validateRule) }))
    .sort((a, b) => lexCompare(modelOrder(b), modelOrder(a)));
  const entries = models
    .flatMap((model) => model.detections.map((detection) => ({ model, detection })))
    .sort((a, b) => lexCompare(ruleOrder(b.detection), ruleOrder(a.detection)));
  const byOrigin = new Map<string, typeof entries>();
  for (const entry of entries) {
    for (const origin of entry.model.originIds) {
      if (!byOrigin.has(origin)) byOrigin.set(origin, []);
      byOrigin.get(origin)!.push(entry);
    }
  }

  function best(originEntries: typeof entries, input: DetectionInput, caseSensitive: boolean): typeof entries {
    let bestSpec: Specificity | null = null;
    let matches: typeof entries = [];
    for (const entry of originEntries) {
      const spec = matchedSpecificity(entry.detection, input.name, input.address, {
        caseSensitive,
        whitespaceMode: entry.model.whitespaceMode,
        manufacturerData: input.manufacturerData ?? [],
      });
      if (!spec) continue;
      const order = bestSpec ? compareSpecificity(spec, bestSpec) : 1;
      if (order > 0) {
        bestSpec = spec;
        matches = [entry];
      } else if (order === 0) {
        matches.push(entry);
      }
    }
    const seen = new Set<string>();
    return matches.filter(({ model }) => !seen.has(model.modelKey) && seen.add(model.modelKey));
  }

  // Each origin (vendor app) keeps its own best matches; unrelated origins are never ranked
  // against each other, so an ambiguous name returns several models. Callers must not pick the first.
  function detect(input: DetectionInput): ModelMatch[] {
    const found = new Map<string, { model: CatalogModel; detection: DetectionRule; origins: Set<string> }>();
    for (const [origin, originEntries] of byOrigin) {
      for (const caseSensitive of [true, false]) {
        const selected = best(originEntries, input, caseSensitive);
        if (!selected.length) continue;
        for (const { model, detection } of selected) {
          if (!found.has(model.modelKey)) found.set(model.modelKey, { model, detection, origins: new Set() });
          found.get(model.modelKey)!.origins.add(origin);
        }
        break;
      }
    }
    return [...found.values()].map(({ model, detection, origins }) => ({
      model,
      detection,
      originIds: model.originIds.filter((origin) => origins.has(origin)),
    }));
  }

  return { models, detect };
}

const catalog = createCatalog(RAW_MODELS);

export const CATALOG_MODELS = catalog.models;
export const detectModels = (input: DetectionInput): ModelMatch[] => catalog.detect(input);

export const modelByKey = (modelKey: string): CatalogModel | undefined =>
  CATALOG_MODELS.find((model) => model.modelKey === modelKey);

// Capacitor BLE reports manufacturer data as { [companyId as decimal string]: payload }.
// TiMini rules expect the raw AD field: company id (little-endian) followed by the payload.
export function manufacturerDataBytes(data: Record<string, DataView> | undefined): Uint8Array[] {
  return Object.entries(data ?? {}).map(([company, view]) => {
    const id = Number(company);
    const bytes = new Uint8Array(2 + view.byteLength);
    bytes.set([id & 0xff, (id >> 8) & 0xff]);
    bytes.set(new Uint8Array(view.buffer, view.byteOffset, view.byteLength), 2);
    return bytes;
  });
}

export const modelsForAdvertisement = (adv: Advertisement, address?: string | null): ModelMatch[] =>
  detectModels({ name: adv.name, address, manufacturerData: manufacturerDataBytes(adv.manufacturerData) });

// The driver that speaks this model's protocol family, or undefined for a known but unsupported model.
export function driverForModel(model: CatalogModel, drivers: readonly PrinterDriver[] = DRIVERS): PrinterDriver | undefined {
  return drivers.find((driver) => driver.family === model.family);
}
