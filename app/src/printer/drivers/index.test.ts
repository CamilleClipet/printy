import { describe, expect, it } from "vitest";
import type { PrinterDriver } from "../driver";
import { DRIVERS, DEFAULT_DRIVER, driverForName, matchDrivers, serviceUuids, webRequestOptions } from "./index";
import { SERVICE_ADV, tinyDriver } from "./tiny";

const secondDriver: PrinterDriver = {
  ...tinyDriver,
  id: "second",
  label: "Second",
  match: (adv) => adv.name.startsWith("Z") ? 0.8 : adv.serviceUuids.includes("service-two") ? 0.7 : 0,
  scan: { namePrefixes: ["Z"], advertisedServices: ["service-two"] },
  gatt: { service: "service-two-gatt", write: "write-two", notify: "notify-two" },
};

describe("printer driver registry", () => {
  it("matches tiny by name and service with confidence ordering", () => {
    expect(matchDrivers({ name: "X6 Printer", serviceUuids: [SERVICE_ADV] })).toEqual([{ driver: tinyDriver, confidence: 1 }]);
    expect(matchDrivers({ name: "X6 Printer", serviceUuids: [] })[0]).toEqual({ driver: tinyDriver, confidence: 0.9 });
    expect(matchDrivers({ name: "Printer", serviceUuids: [SERVICE_ADV] })[0]).toEqual({ driver: tinyDriver, confidence: 0.5 });
    expect(matchDrivers({ name: "Other", serviceUuids: [] })).toEqual([]);
  });

  it("orders matches and deduplicates services and web filters across drivers", () => {
    const drivers = [tinyDriver, secondDriver];
    expect(matchDrivers({ name: "X6 Z printer", serviceUuids: [SERVICE_ADV, "service-two"] }, drivers).map(({ driver, confidence }) => [driver.id, confidence]))
      .toEqual([["tiny", 1], ["second", 0.7]]);
    expect(serviceUuids([tinyDriver, { ...secondDriver, gatt: { ...secondDriver.gatt, service: SERVICE_ADV } }]))
      .toEqual(["0000ae30-0000-1000-8000-00805f9b34fb", SERVICE_ADV, "service-two"]);
    expect(webRequestOptions([tinyDriver, secondDriver])).toEqual({
      filters: [{ namePrefix: "X6" }, { namePrefix: "Z" }, { services: [SERVICE_ADV] }, { services: ["service-two"] }],
      optionalServices: ["0000ae30-0000-1000-8000-00805f9b34fb", SERVICE_ADV, "service-two-gatt", "service-two"],
    });
    expect(webRequestOptions()).toEqual({
      filters: [{ namePrefix: "X6" }, { services: [SERVICE_ADV] }],
      optionalServices: ["0000ae30-0000-1000-8000-00805f9b34fb", SERVICE_ADV],
    });
    expect(DRIVERS).toEqual([tinyDriver]);
    expect(driverForName("unrecognized name")).toBe(DEFAULT_DRIVER);
  });
});
