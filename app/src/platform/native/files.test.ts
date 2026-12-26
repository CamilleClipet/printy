import { beforeEach, describe, expect, it, vi } from "vitest";

const fs = vi.hoisted(() => ({
  readdir: vi.fn<() => Promise<{ files: { name: string }[] }>>(async () => ({ files: [] })),
  deleteFile: vi.fn(async () => {}),
  writeFile: vi.fn<(options: { path: string; data: string; directory: string }) => Promise<{ uri: string }>>(async () => ({ uri: "file:///cache/printy-1.png" })),
}));
const share = vi.hoisted(() => ({ share: vi.fn<(options: { files: string[] }) => Promise<{ activityType?: string }>>(async () => ({})) }));

vi.mock("@capacitor/filesystem", () => ({ Filesystem: fs, Directory: { Cache: "CACHE" } }));
vi.mock("@capacitor/share", () => ({ Share: share }));

import { saveOrShareImage, shareFile } from "./files";

const png = () => new Blob([new Uint8Array([0x89, 0x50, 0x4e, 0x47])], { type: "image/png" });

describe("native files", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    fs.readdir.mockResolvedValue({ files: [] });
  });

  it("writes the PNG to the cache as base64 and shares its uri", async () => {
    await expect(shareFile(png(), "printy-1.png")).resolves.toBe("shared");
    expect(fs.writeFile).toHaveBeenCalledWith({ path: "printy-1.png", data: "iVBORw==", directory: "CACHE" });
    expect(share.share).toHaveBeenCalledWith({ files: ["file:///cache/printy-1.png"] });
  });

  it("deletes PNGs from earlier saves only", async () => {
    fs.readdir.mockResolvedValue({ files: [{ name: "printy-old.png" }, { name: "other.png" }, { name: "printy-x.txt" }] });
    await saveOrShareImage(png(), "printy-2.png");
    expect(fs.deleteFile).toHaveBeenCalledTimes(1);
    expect(fs.deleteFile).toHaveBeenCalledWith({ path: "printy-old.png", directory: "CACHE" });
  });

  it("still shares when the cache can't be listed", async () => {
    fs.readdir.mockRejectedValue(new Error("no dir"));
    await expect(shareFile(png(), "printy-3.png")).resolves.toBe("shared");
  });

  it("treats a dismissed share sheet as a cancel, not an error", async () => {
    share.share.mockRejectedValueOnce(new Error("Share canceled"));
    await expect(shareFile(png(), "printy-4.png")).resolves.toBe("cancelled");
  });

  it("reports other failures as unsupported", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    fs.writeFile.mockRejectedValueOnce(new Error("disk full"));
    await expect(shareFile(png(), "printy-5.png")).resolves.toBe("unsupported");
    expect(share.share).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it("reports Save Image and Save to Files on iOS", async () => {
    share.share.mockResolvedValueOnce({ activityType: "com.apple.UIKit.activity.SaveToCameraRoll" });
    await expect(saveOrShareImage(png(), "printy-6.png")).resolves.toBe("photos");
    share.share.mockResolvedValueOnce({ activityType: "com.apple.DocumentManagerUICore.SaveToFiles" });
    await expect(saveOrShareImage(png(), "printy-7.png")).resolves.toBe("files");
    share.share.mockResolvedValueOnce({ activityType: "com.apple.UIKit.activity.Message" });
    await expect(saveOrShareImage(png(), "printy-8.png")).resolves.toBe("shared");
  });

  it("reports cancel and failure from saveOrShareImage", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    share.share.mockRejectedValueOnce(new Error("Share canceled"));
    await expect(saveOrShareImage(png(), "printy-9.png")).resolves.toBe("cancelled");
    share.share.mockRejectedValueOnce(new Error("boom"));
    await expect(saveOrShareImage(png(), "printy-10.png")).resolves.toBe("failed");
    warn.mockRestore();
  });
});
