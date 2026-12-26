import { Directory, Filesystem } from "@capacitor/filesystem";
import { Share } from "@capacitor/share";
import type { SaveOutcome, ShareResult } from "../types";

const PREFIX = "printy-";
/** iOS activity type reported when the user picks "Save Image". */
const SAVE_TO_PHOTOS = "com.apple.UIKit.activity.SaveToCameraRoll";
const SAVE_TO_FILES = "com.apple.DocumentManagerUICore.SaveToFiles";

async function blobToBase64(blob: Blob): Promise<string> {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

/** Removes PNGs left in the cache by earlier saves. Failures are ignored. */
async function clearOldFiles(): Promise<void> {
  try {
    const { files } = await Filesystem.readdir({ path: "", directory: Directory.Cache });
    await Promise.all(
      files
        .filter((file) => file.name.startsWith(PREFIX) && file.name.endsWith(".png"))
        .map((file) => Filesystem.deleteFile({ path: file.name, directory: Directory.Cache }).catch(() => {})),
    );
  } catch { /* Nothing to clean, or the cache can't be listed. */ }
}

function isCancel(error: unknown): boolean {
  const message = (error as Error)?.message ?? String(error);
  return /cancel/i.test(message);
}

/** Writes the image to the app cache and opens the native share sheet (Save Image, Files, Messages…). */
async function share(blob: Blob, name: string): Promise<SaveOutcome> {
  try {
    await clearOldFiles();
    const data = await blobToBase64(blob);
    const { uri } = await Filesystem.writeFile({ path: name, data, directory: Directory.Cache });
    const { activityType } = await Share.share({ files: [uri] });
    if (activityType === SAVE_TO_PHOTOS) return "photos";
    if (activityType === SAVE_TO_FILES) return "files";
    return "shared";
  } catch (error) {
    if (isCancel(error)) return "cancelled";
    console.warn("Unable to share the image", error);
    return "failed";
  }
}

export async function shareFile(blob: Blob, name: string): Promise<ShareResult> {
  const outcome = await share(blob, name);
  return outcome === "cancelled" ? "cancelled" : outcome === "failed" ? "unsupported" : "shared";
}

/** There is no download in a WebView: saving goes through the share sheet. */
export async function saveFile(blob: Blob, name: string): Promise<void> {
  await shareFile(blob, name);
}

export async function saveOrShareImage(blob: Blob, name: string): Promise<SaveOutcome> {
  return share(blob, name);
}
