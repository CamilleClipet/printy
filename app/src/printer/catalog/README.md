# Printer catalog

Printer model detection, data-driven from [TiMini-Print](https://github.com/Dejniel/TiMini-Print) (Apache-2.0).

| File | Kind |
|---|---|
| `timini.generated.ts` | **Generated. Never edit by hand.** |
| `types.ts`, `detection.ts`, `index.ts` | Hand-written (`detection.ts` is a port of TiMini code) |
| `golden.fixture.ts` | Expected results from TiMini's Python `detect_model` |
| `LICENSE.TiMini-Print` | Upstream license, shipped with the attribution |

## Updating from TiMini-Print

```sh
git clone --depth 1 https://github.com/Dejniel/TiMini-Print /tmp/TiMini-Print
cd app
npm run catalog -- /tmp/TiMini-Print   # rewrites timini.generated.ts
npm run licenses                       # refreshes the commit in public/licenses.html
# then update the commit sha in the repo-root NOTICE by hand
npm test
```

`attribution.test.ts` fails if `NOTICE` or `public/licenses.html` doesn't name the commit in `timini.generated.ts`.
If the golden tests fail, check the new behaviour against TiMini's Python, then update `golden.fixture.ts`.

## Rules

- **Overrides go in hand-written code**, never in `timini.generated.ts`, because the next `npm run catalog` overwrites it. Apply corrections by `modelKey` in `index.ts`, and cover each one with a test.
  - Known case: the Niimbot models only have an unmarked default preset, so they come out as `continuous: true`. They're fixed-label printers and need an override (KEE-6).
- **Ported TiMini code needs an attribution header.** This applies to protocol families, golden tests and transport constants (KEE-4, KEE-7, KEE-8). `detection.ts` shows the format:

  ```ts
  // Port of TiMini-Print <source path(s)> (https://github.com/Dejniel/TiMini-Print @ <commit>).
  // Copyright 2026 Daniel Banecki. Licensed under the Apache License, Version 2.0
  // (see app/src/printer/catalog/LICENSE.TiMini-Print and the repository NOTICE file).
  // Modified for Printy: rewritten in TypeScript<, other changes>.
  ```
- **Only copy from permissive projects** (Apache-2.0, MIT). The GPL/AGPL and unlicensed projects are read-only references.
