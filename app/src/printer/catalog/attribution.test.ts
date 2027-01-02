// Attribution guard: the TiMini-Print commit recorded by the generator must also appear in
// the hand-maintained NOTICE and in the shipped licences page. Regenerating the catalog
// without updating them fails here (and in CI).
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { TIMINI_COMMIT } from "./timini.generated";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

describe("TiMini-Print attribution", () => {
  it("records a full commit sha", () => {
    expect(TIMINI_COMMIT).toMatch(/^[0-9a-f]{40}$/);
  });

  it("NOTICE names the commit the catalog was generated from", () => {
    expect(read("../../../../NOTICE"), "Update the commit in NOTICE after `npm run catalog`").toContain(TIMINI_COMMIT);
  });

  it("licences page was regenerated for this commit", () => {
    expect(read("../../../public/licenses.html"), "Run `npm run licenses` after `npm run catalog`").toContain(`TiMini-Print @ ${TIMINI_COMMIT.slice(0, 12)}`);
  });

  it("ships the Apache-2.0 license text", () => {
    expect(read("./LICENSE.TiMini-Print")).toContain("Apache License");
  });
});
