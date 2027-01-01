import type { Advertisement, PrinterDriver } from "../driver";
import { tinyDriver } from "./tiny";

export const DRIVERS: readonly PrinterDriver[] = [tinyDriver];
export const DEFAULT_DRIVER = tinyDriver;

export function driverById(id: string): PrinterDriver | undefined {
  return DRIVERS.find((driver) => driver.id === id);
}

export function matchDrivers(adv: Advertisement, drivers: readonly PrinterDriver[] = DRIVERS): { driver: PrinterDriver; confidence: number }[] {
  return drivers
    .map((driver) => ({ driver, confidence: driver.match(adv) }))
    .filter(({ confidence }) => confidence > 0)
    .sort((a, b) => b.confidence - a.confidence);
}

export function driverForName(name: string, drivers: readonly PrinterDriver[] = DRIVERS): PrinterDriver {
  return matchDrivers({ name, serviceUuids: [] }, drivers)[0]?.driver ?? DEFAULT_DRIVER;
}

export function serviceUuids(drivers: readonly PrinterDriver[] = DRIVERS): string[] {
  return [...new Set(drivers.flatMap((driver) => [driver.gatt.service, ...driver.scan.advertisedServices]))];
}

export function webRequestOptions(drivers: readonly PrinterDriver[] = DRIVERS): { filters: BluetoothLEScanFilter[]; optionalServices: BluetoothServiceUUID[] } {
  const filters: BluetoothLEScanFilter[] = [];
  for (const driver of drivers) {
    filters.push(...driver.scan.namePrefixes.map((namePrefix) => ({ namePrefix })));
  }
  for (const driver of drivers) {
    filters.push(...driver.scan.advertisedServices.map((service) => ({ services: [service] })));
  }
  return { filters, optionalServices: serviceUuids(drivers) };
}
