import { describe, expect, it } from "vitest";
import { tinyDriver } from "../drivers/tiny";
import { CATALOG_MODELS, detectModels, driverForModel, manufacturerDataBytes, modelByKey, modelsForAdvertisement, TARGET_FAMILIES } from "./index";
import { GOLDEN } from "./golden.fixture";

const MFR_59 = [Uint8Array.from([0x01, 0x02, 0x03, 0x04, 0x59])];
const keys = (name: string, manufacturerData?: Uint8Array[]) => detectModels({ name, manufacturerData }).map(({ model }) => model.modelKey);

describe("printer catalog", () => {
  it("contains the whole TiMini catalog", () => {
    expect(CATALOG_MODELS).toHaveLength(144);
    expect(new Set(CATALOG_MODELS.map((model) => model.modelKey)).size).toBe(144);
  });

  it.each(GOLDEN)("detects %j like TiMini-Print", (name, plain, withMfr59) => {
    expect(keys(name)).toEqual(plain);
    expect(keys(name, MFR_59)).toEqual(withMfr59);
  });

  it("resolves X6 to the tiny profile and the tiny driver", () => {
    const x6 = detectModels({ name: "X6" }).find(({ model }) => model.modelKey === "x6");
    expect(x6?.model).toMatchObject({ family: "tiny", profileKey: "x6", useSpp: false, dpi: 200, widthDots: 384, continuous: true });
    expect(x6?.originIds).toEqual(["com.frogtosea.tinyPrint"]);
    expect(driverForModel(x6!.model)).toBe(tinyDriver);
  });

  it("returns every candidate for ambiguous names", () => {
    const matches = detectModels({ name: "X6" });
    expect(matches.map(({ model }) => model.family)).toEqual(["v5g", "tiny"]);
    expect(driverForModel(matches[0].model)).toBeUndefined(); // v5g: known, no driver yet
  });

  it("keeps known-unsupported families without profile details", () => {
    const p1 = modelByKey("toprint_tspl_p1")!;
    expect(p1.profile).toBeUndefined();
    expect(driverForModel(p1)).toBeUndefined();
    for (const model of CATALOG_MODELS) {
      expect(Boolean(model.profile)).toBe((TARGET_FAMILIES as readonly string[]).includes(model.family));
    }
  });

  it("flags fixed-label and Bluetooth Classic models", () => {
    expect(modelByKey("printmaster_m110")).toMatchObject({ family: "phomemo_esc", continuous: false });
    expect(modelByKey("phomemo_m02")).toMatchObject({ continuous: true, canPrintLabel: true });
    expect(modelByKey("phomemo_m02")?.useSpp).toBe(true);
  });

  it("converts Capacitor manufacturer data to the raw AD layout", () => {
    const payload = new DataView(Uint8Array.from([0x03, 0x04, 0x59]).buffer);
    expect(manufacturerDataBytes({ "513": payload })).toEqual([Uint8Array.from([0x01, 0x02, 0x03, 0x04, 0x59])]);
    expect(manufacturerDataBytes(undefined)).toEqual([]);
    const matches = modelsForAdvertisement({ name: "BQ01", serviceUuids: [], manufacturerData: { "513": payload } });
    expect(matches.map(({ model }) => model.modelKey)).toEqual(["v5x"]);
  });
});
