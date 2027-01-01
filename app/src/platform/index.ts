import { Capacitor } from "@capacitor/core";
import { printerTransport as webPrinterTransport } from "./web/bluetooth";
import { printerTransport as nativePrinterTransport } from "./native/bluetooth";
import * as webFiles from "./web/files";
import * as nativeFiles from "./native/files";
import type { SaveFile, SaveImage, ShareFile } from "./types";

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

const files = isNativePlatform ? nativeFiles : webFiles;
export const saveFile: SaveFile = files.saveFile;
export const shareFile: ShareFile = files.shareFile;
export const saveOrShareImage: SaveImage = files.saveOrShareImage;
export { ChooserCancelled } from "./types";
export type { PrinterTransport, PrinterCandidate, TransportHooks, SaveFile, SaveImage, SaveOutcome, ShareFile, ShareResult } from "./types";
