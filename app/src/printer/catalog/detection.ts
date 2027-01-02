// Port of TiMini-Print timiniprint/devices/profiles.py (ModelDetection, DetectionNormalizer)
// and catalog.py (_rule_specificity) (https://github.com/Dejniel/TiMini-Print @ 361af97b7559fd7c8f77323b66ccd6a9388b6b44).
// Copyright 2026 Daniel Banecki. Licensed under the Apache License, Version 2.0
// (see app/src/printer/catalog/LICENSE.TiMini-Print and the repository NOTICE file).
// Modified for Printy: rewritten in TypeScript.
import type { DetectionRule, WhitespaceMode } from "./types";

export type { DetectionRule, WhitespaceMode } from "./types";

// (trigger length, MAC/advertisement rank, match rank, raw length, uppercase count). Bigger wins.
export type Specificity = readonly [number, number, number, number, number];

export type MatchOptions = {
  caseSensitive?: boolean;
  whitespaceMode?: WhitespaceMode;
  // Each entry: 2-byte little-endian company id followed by the payload (TiMini/bleak layout).
  manufacturerData?: readonly Uint8Array[];
};

const MAC_LIKE = /^([0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}$/;

export function normalizeName(value: string, mode: WhitespaceMode = "remove"): string {
  if (mode === "preserve") return value;
  if (mode === "trim") return value.trim();
  return value.replace(/\s+/g, "");
}

export const normalizeMacCandidate = (value: string): string => value.toUpperCase().replace(/[^0-9A-F]/g, "");
export const isMacLikeAddress = (value: string): boolean => MAC_LIKE.test(value.trim());

const stripSeparator = (value: string): string => (value.endsWith("-") || value.endsWith("_") ? value.slice(0, -1) : value);
const publicPatternName = (value: string): string => stripSeparator(value.trim());
const isUpper = (char: string): boolean => char !== char.toLowerCase() && char === char.toUpperCase();
const hex = (bytes: Uint8Array): string => Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();

export function dedupePublicNames(values: readonly string[]): string[] {
  const seen = new Set<string>();
  const names: string[] = [];
  for (const value of values) {
    const name = value.trim();
    const key = name.toLowerCase();
    if (!name || seen.has(key)) continue;
    seen.add(key);
    names.push(name);
  }
  return names;
}

export function compareSpecificity(a: Specificity, b: Specificity): number {
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i];
  return 0;
}

const maxSpecificity = (values: readonly Specificity[]): Specificity | null =>
  values.reduce<Specificity | null>((best, value) => (best === null || compareSpecificity(value, best) > 0 ? value : best), null);

function triggerSpecificity(trigger: string, matchRank: number, hasMac: boolean): Specificity {
  const normalized = normalizeName(trigger);
  return [stripSeparator(normalized).length, Number(hasMac), matchRank, normalized.length, [...normalized].filter(isUpper).length];
}

export function ruleNames(rule: DetectionRule): string[] {
  const patterns = rule.allOf ? [] : [...(rule.substrings ?? []), ...(rule.suffixes ?? [])];
  return dedupePublicNames([
    ...(rule.marketingNames ?? []).map((value) => value.trim()),
    ...(rule.exactNames ?? []),
    ...(rule.prefixes ?? []).map(publicPatternName),
    ...patterns.map(publicPatternName),
  ]);
}

// Same checks as ModelDetection.__post_init__. Returns the rule with MAC triggers normalized.
export function validateRule(rule: DetectionRule): DetectionRule {
  const { prefixes = [], exactNames = [], substrings = [], suffixes = [], excludedPrefixes = [] } = rule;
  if (suffixes.some((value) => !value)) throw new Error("Model detection suffixes must not be empty");
  if ([...prefixes, ...exactNames, ...substrings, ...excludedPrefixes].some((value) => !value.trim())) {
    throw new Error("Model detection triggers must not be blank");
  }
  if ((rule.marketingNames ?? []).some((value) => !value.trim())) throw new Error("Model detection marketing_names must not contain blanks");
  if (rule.namePattern) new RegExp(rule.namePattern.source, rule.namePattern.flags);
  const lengths = rule.manufacturerDataLengths ?? [];
  if (lengths.some((value) => !Number.isInteger(value) || value <= 0)) throw new Error("Manufacturer data lengths must be positive byte counts");
  if (lengths.length && !rule.manufacturerDataSuffixes?.length) throw new Error("Manufacturer data lengths require a suffix constraint");
  if ((rule.manufacturerDataSuffixes ?? []).some((value) => !value || value.length % 2 || !/^[0-9a-fA-F]+$/.test(value))) {
    throw new Error("Manufacturer data suffixes must contain complete hex bytes");
  }
  if (!prefixes.length && !exactNames.length && !substrings.length && !suffixes.length && !rule.namePattern) {
    throw new Error("Model detection requires at least one name trigger");
  }
  const groups = [prefixes, exactNames, substrings, suffixes].filter((values) => values.length).length;
  if (rule.allOf && groups < 2) throw new Error("Model detection all_of requires at least two name trigger groups");
  const normalized: DetectionRule = {
    ...rule,
    ...(rule.macPrefixes ? { macPrefixes: rule.macPrefixes.map(normalizeMacCandidate) } : {}),
    ...(rule.macSuffixes ? { macSuffixes: rule.macSuffixes.map(normalizeMacCandidate) } : {}),
    ...(rule.excludedMacSuffixes ? { excludedMacSuffixes: rule.excludedMacSuffixes.map(normalizeMacCandidate) } : {}),
  };
  if ([...(normalized.macPrefixes ?? []), ...(normalized.macSuffixes ?? []), ...(normalized.excludedMacSuffixes ?? [])].some((v) => !v)) {
    throw new Error("Model detection MAC triggers must not be blank");
  }
  if (!ruleNames(normalized).length) throw new Error("Model detection requires at least one public name");
  return normalized;
}

// Port of ModelDetection.matched_specificity. MAC triggers must already be normalized (see validateRule).
export function matchedSpecificity(rule: DetectionRule, deviceName: string, address: string | null | undefined, options: MatchOptions = {}): Specificity | null {
  const { caseSensitive = true, whitespaceMode = "remove", manufacturerData = [] } = options;
  const exactNames = rule.exactNames ?? [];
  const prefixes = rule.prefixes ?? [];
  const substrings = rule.substrings ?? [];
  const suffixes = rule.suffixes ?? [];
  const mfrSuffixes = rule.manufacturerDataSuffixes ?? [];
  const mfrLengths = rule.manufacturerDataLengths ?? [];
  const macPrefixes = rule.macPrefixes ?? [];
  const macSuffixes = rule.macSuffixes ?? [];
  const excludedMacSuffixes = rule.excludedMacSuffixes ?? [];

  const hasMac = macPrefixes.length > 0 || macSuffixes.length > 0 || excludedMacSuffixes.length > 0;
  const advertisementRank = Number(mfrSuffixes.length > 0) + Number(mfrLengths.length > 0);
  if (mfrSuffixes.length && !manufacturerData.some((data) =>
    (!mfrLengths.length || mfrLengths.includes(data.length))
    && mfrSuffixes.some((suffix) => hex(data).endsWith(suffix.toUpperCase())))) {
    return null;
  }
  if (hasMac) {
    if (!address || !isMacLikeAddress(address)) return null;
    const mac = normalizeMacCandidate(address);
    if (excludedMacSuffixes.some((suffix) => mac.endsWith(suffix))) return null;
    if (macPrefixes.length && !macPrefixes.some((prefix) => mac.startsWith(prefix))) return null;
    if (macSuffixes.length && !macSuffixes.some((suffix) => mac.endsWith(suffix))) return null;
  }

  const normalizedName = normalizeName(deviceName, whitespaceMode);
  if (rule.namePattern) {
    const { source, flags, caseSensitive: patternCaseSensitive } = rule.namePattern;
    const ignoreCase = !caseSensitive && !patternCaseSensitive;
    if (!new RegExp(source, ignoreCase ? `${flags}i` : flags).test(normalizedName)) return null;
  }
  const fold = (value: string) => (caseSensitive ? value : value.toUpperCase());
  const norm = (value: string) => normalizeName(value, whitespaceMode);
  const target = fold(normalizedName);

  if ((rule.excludedPrefixes ?? []).some((prefix) => target.startsWith(fold(norm(prefix))))) return null;
  if (rule.namePattern && !exactNames.length && !prefixes.length && !substrings.length && !suffixes.length) {
    return [normalizedName.length, Number(hasMac) + advertisementRank, 2, normalizedName.length, 0];
  }

  const collect = (triggers: readonly string[], rank: number, test: (candidate: string) => boolean): Specificity[] =>
    triggers.map(norm).filter((trigger) => test(fold(trigger))).map((trigger) => triggerSpecificity(trigger, rank, hasMac));
  const groups: [configured: readonly string[], matched: Specificity[]][] = [
    [exactNames, collect(exactNames, 2, (candidate) => target === candidate)],
    [prefixes, collect(prefixes, 1, (candidate) => target.startsWith(candidate))],
    [substrings, collect(substrings, 0, (candidate) => target.includes(candidate))],
    [suffixes, collect(suffixes, 1, (candidate) => candidate !== "" && target.endsWith(candidate))],
  ];

  if (rule.allOf) {
    const populated = groups.filter(([configured]) => configured.length);
    if (populated.some(([, matched]) => !matched.length)) return null;
    const best = populated.map(([, matched]) => maxSpecificity(matched)!);
    const sum = (i: number) => best.reduce((total, value) => total + value[i], 0);
    return [sum(0), Number(hasMac) + advertisementRank, sum(2), sum(3), sum(4)];
  }

  const specificity = maxSpecificity(groups.flatMap(([, matched]) => matched));
  if (specificity && mfrSuffixes.length) {
    return [specificity[0], specificity[1] + advertisementRank, specificity[2], specificity[3], specificity[4]];
  }
  return specificity;
}

export const ruleMatches = (rule: DetectionRule, deviceName: string, address: string | null | undefined, options?: MatchOptions): boolean =>
  matchedSpecificity(rule, deviceName, address, options) !== null;

// Used to order rules within one origin before matching (catalog.py _rule_specificity).
export function ruleOrder(rule: DetectionRule): number[] {
  const triggers = [...(rule.exactNames ?? []), ...(rule.prefixes ?? []), ...(rule.substrings ?? []), ...(rule.suffixes ?? [])].map((v) => normalizeName(v));
  const max = (values: number[]) => values.reduce((a, b) => Math.max(a, b), 0);
  return [
    max(triggers.map((trigger) => stripSeparator(trigger).length)),
    Number(Boolean(rule.macPrefixes?.length || rule.macSuffixes?.length || rule.excludedMacSuffixes?.length)),
    Number(Boolean(rule.exactNames?.length)),
    max(triggers.map((trigger) => trigger.length)),
    max(triggers.map((trigger) => [...trigger].filter(isUpper).length)),
    triggers.length,
  ];
}
