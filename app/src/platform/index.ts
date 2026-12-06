import { Capacitor } from "@capacitor/core";
import { printerTransport as webPrinterTransport } from "./web/bluetooth";
import { printerTransport as nativePrinterTransport } from "./native/bluetooth";

export const isNativePlatform = Capacitor.isNativePlatform();
export const printerTransport = isNativePlatform ? nativePrinterTransport : webPrinterTransport;

/** Keeps the screen on during a print in the apps. Failures are ignored. */
export async function keepAwake(on: boolean): Promise<void> {
  if (!isNativePlatform) return;
  try {
    const { KeepAwake } = await import("@capacitor-community/keep-awake");
    if (on) await KeepAwake.keepAwake();
    else await KeepAwake.allowSleep();
  } catch (error) {
    console.warn("Unable to update keep-awake state", error);
  }
}

export { saveFile, shareFile, saveOrShareImage } from "./web/files";
export { ChooserCancelled } from "./types";
export type { PrinterTransport, TransportHooks, SaveFile, ShareFile, ShareResult } from "./types";
