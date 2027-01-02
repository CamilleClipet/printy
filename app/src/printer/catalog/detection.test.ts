// Port of TiMini-Print tests/test_detection_rules.py, tests/test_detection_suffixes.py and the
// pure-rule cases of tests/test_bluetooth_advertisement_detection.py
// (https://github.com/Dejniel/TiMini-Print @ 361af97b7559fd7c8f77323b66ccd6a9388b6b44).
// Copyright 2026 Daniel Banecki. Licensed under the Apache License, Version 2.0
// (see app/src/printer/catalog/LICENSE.TiMini-Print and the repository NOTICE file).
// Modified for Printy: rewritten in TypeScript (vitest).
import { describe, expect, it } from "vitest";
import { compareSpecificity, matchedSpecificity, ruleMatches, ruleNames, validateRule, type MatchOptions } from "./detection";
import type { DetectionRule } from "./types";

const rule = (value: DetectionRule) => validateRule(value);
const matches = (r: DetectionRule, name: string, address: string | null = null, options?: MatchOptions) => ruleMatches(r, name, address, options);
const mfr = (bytes: number[]) => ({ manufacturerData: [Uint8Array.from(bytes)] });
const zeros = (n: number) => new Array<number>(n).fill(0);

describe("detection rules (test_detection_rules.py)", () => {
  it("applies MAC prefix and excluded suffix together", () => {
    const r = rule({ exactNames: ["BQ95"], macPrefixes: ["13:03"], excludedMacSuffixes: ["59"] });
    expect(matches(r, "BQ95", "13:03:11:22:33:58")).toBe(true);
    expect(matches(r, "BQ95", "12:03:11:22:33:58")).toBe(false);
    expect(matches(r, "BQ95", "13:03:11:22:33:59")).toBe(false);
  });

  it("never matches a MAC suffix rule against a UUID address (iOS)", () => {
    const r = rule({ prefixes: ["MX05"], macSuffixes: ["59"] });
    expect(matches(r, "MX05-ABCD", "F4B3C8E3-C284-9C3A-C549-D786345CB553")).toBe(false);
  });

  it("matches a MAC suffix with colon or dash separators", () => {
    const r = rule({ prefixes: ["MX05"], macSuffixes: ["59"] });
    expect(matches(r, "MX05-ABCD", "AA:BB:CC:DD:EE:59")).toBe(true);
    expect(matches(r, "MX05-ABCD", "AA-BB-CC-DD-EE-59")).toBe(true);
  });

  it("matches exact names only exactly", () => {
    const r = rule({ exactNames: ["X6"] });
    expect(matches(r, "X6")).toBe(true);
    expect(matches(r, "X6H-1234")).toBe(false);
  });

  it("prefers an exact name over a prefix in specificity", () => {
    expect(matchedSpecificity(rule({ prefixes: ["X6"], exactNames: ["X6"] }), "X6", null)).toEqual([2, 0, 2, 2, 1]);
  });

  it("uses the same case folding for specificity as for matching", () => {
    const r = rule({ prefixes: ["WalkPrint-"] });
    expect(matchedSpecificity(r, "walkprint-1234", null)).toBeNull();
    expect(matchedSpecificity(r, "walkprint-1234", null, { caseSensitive: false })).toEqual([9, 0, 1, 10, 2]);
  });

  it("rejects names with an excluded prefix", () => {
    const r = rule({ prefixes: ["X2"], substrings: ["Pro"], excludedPrefixes: ["X2 Pro"], allOf: true });
    expect(matches(r, "X2 Pro-123")).toBe(false);
    expect(matches(r, "X2-any-Pro-123")).toBe(true);
  });

  it("does not turn a separator-suffixed prefix into a base alias", () => {
    const r = rule({ prefixes: ["PPA2_"] });
    expect(matches(r, "PPA2")).toBe(false);
    expect(matches(r, "PPA2_1234")).toBe(true);
  });

  it("matches a base prefix with source-style suffixes", () => {
    const r = rule({ prefixes: ["GT01"] });
    expect(matches(r, "GT01")).toBe(true);
    expect(matches(r, "GT01-1234")).toBe(true);
    expect(matches(r, "GT01_1234")).toBe(true);
  });

  it("matches substrings inside the normalized name", () => {
    const r = rule({ substrings: ["FDT4-0"] });
    expect(matches(r, "Printer FDT4-0 A")).toBe(true);
    expect(matches(r, "printer fdt4-0 a", null, { caseSensitive: false })).toBe(true);
    expect(matches(r, "FDT4-1")).toBe(false);
  });

  it("all_of requires every populated trigger group", () => {
    const r = rule({ prefixes: ["S2"], substrings: ["pro"], allOf: true });
    expect(matches(r, "S2-label-pro")).toBe(true);
    expect(matches(r, "S2-label")).toBe(false);
    expect(matches(r, "other-pro")).toBe(false);
    expect(matches(r, "S2-label-Pro")).toBe(false);
    expect(ruleNames(r)).toEqual(["S2"]);
  });

  it("all_of requires at least two trigger groups", () => {
    expect(() => rule({ prefixes: ["S2"], allOf: true })).toThrow(/at least two/);
  });

  it("normalizes private copies without changing public spelling", () => {
    const r = rule({ exactNames: ["PM 241"], prefixes: ["BT 01-"] });
    expect(r.exactNames).toEqual(["PM 241"]);
    expect(r.prefixes).toEqual(["BT 01-"]);
    expect(matches(r, "PM241")).toBe(true);
    expect(matches(r, "BT01-ABCD")).toBe(true);
  });

  it("applies whitespace modes as explicit policies", () => {
    const r = rule({ exactNames: ["M50 "] });
    expect(matches(r, " M50 ", null, { whitespaceMode: "trim" })).toBe(true);
    expect(matches(r, "M50 ", null, { whitespaceMode: "preserve" })).toBe(true);
    expect(matches(r, "M50", null, { whitespaceMode: "preserve" })).toBe(false);
  });

  it("lists public names from all sources in a stable order", () => {
    const r = rule({
      marketingNames: ["Retail name", "core"],
      exactNames: ["BT 01", "retail NAME"],
      prefixes: ["BT-", "PM_"],
      substrings: ["Core-", "Tag_"],
    });
    expect(ruleNames(r)).toEqual(["Retail name", "core", "BT 01", "BT", "PM", "Tag"]);
  });

  it("keeps whitespace variants when deduplicating public names", () => {
    expect(ruleNames(rule({ exactNames: ["PM241", "PM 241"] }))).toEqual(["PM241", "PM 241"]);
  });
});

describe("detection suffixes (test_detection_suffixes.py)", () => {
  it("constrains the whole name and beats a bare prefix", () => {
    const r = rule({ prefixes: ["Unit"], suffixes: [" "], allOf: true });
    const plain = rule({ prefixes: ["Unit"] });
    const preserve = { whitespaceMode: "preserve" } as const;
    for (const name of ["Unit ", "Unit-123 "]) {
      expect(matches(r, name, null, preserve)).toBe(true);
      expect(compareSpecificity(matchedSpecificity(r, name, null, preserve)!, matchedSpecificity(plain, name, null)!)).toBeGreaterThan(0);
    }
    for (const name of ["Unit", "Unit -123", "Other "]) expect(matches(r, name, null, preserve)).toBe(false);
    expect(matches(r, "Unit ")).toBe(false); // never match an empty normalized suffix
    expect(ruleNames(r)).toEqual(["Unit"]);
  });

  it("ORs suffixes with other groups and folds case on request", () => {
    const r = rule({ prefixes: ["Unit"], suffixes: ["-Pro"] });
    expect(matches(r, "Unit")).toBe(true);
    expect(matches(r, "Other-Pro")).toBe(true);
    expect(matches(r, "Other-pro")).toBe(false);
    expect(matches(r, "Other-pro", null, { caseSensitive: false })).toBe(true);
    expect(matches(r, "Other-Professional")).toBe(false);
  });

  it("rejects empty suffixes", () => {
    expect(() => rule({ prefixes: ["Unit"], suffixes: [""] })).toThrow(/empty/);
  });
});

describe("manufacturer data (test_bluetooth_advertisement_detection.py)", () => {
  it("requires actual advertisement data, not a MAC suffix", () => {
    const r = rule({ exactNames: ["MX03"], manufacturerDataLengths: [5, 7], manufacturerDataSuffixes: ["59"] });
    expect(matches(r, "MX03", "AA:BB:CC:DD:EE:59")).toBe(false);
    for (const size of [5, 7]) expect(matches(r, "MX03", "AA:BB:CC:DD:EE:00", mfr([...zeros(size - 1), 0x59]))).toBe(true);
    for (const data of [[0x59], [...zeros(6), 0x58], [...zeros(9), 0x59]]) expect(matches(r, "MX03", "AA:BB:CC:DD:EE:59", mfr(data))).toBe(false);
    expect(matches(r, "MX03-unknown", null, mfr([...zeros(4), 0x59]))).toBe(false);
  });

  it("also constrains all_of rules and ranks them higher", () => {
    const plain = rule({ prefixes: ["MX"], suffixes: ["03"], allOf: true });
    const constrained = rule({ prefixes: ["MX"], suffixes: ["03"], allOf: true, manufacturerDataLengths: [5], manufacturerDataSuffixes: ["59"] });
    expect(matches(constrained, "MX03")).toBe(false);
    expect(compareSpecificity(matchedSpecificity(constrained, "MX03", null, mfr([...zeros(4), 0x59]))!, matchedSpecificity(plain, "MX03", null)!)).toBeGreaterThan(0);
  });
});

describe("rule validation", () => {
  it("rejects malformed rules like TiMini", () => {
    expect(() => rule({})).toThrow(/at least one name trigger/);
    expect(() => rule({ prefixes: [" "] })).toThrow(/blank/);
    expect(() => rule({ exactNames: ["A"], manufacturerDataLengths: [5] })).toThrow(/suffix constraint/);
    expect(() => rule({ exactNames: ["A"], manufacturerDataSuffixes: ["5"] })).toThrow(/complete hex bytes/);
    expect(() => rule({ exactNames: ["A"], manufacturerDataSuffixes: ["59"], manufacturerDataLengths: [0] })).toThrow(/positive/);
  });
});
