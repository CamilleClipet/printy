import { beforeEach, describe, expect, it, vi } from "vitest";
import { ChooserCancelled } from "../types";

type ScanCallback = (result: { device: { deviceId: string; name?: string; uuids?: string[] }; localName?: string; uuids?: string[] }) => void;

const ble = vi.hoisted(() => ({
  initialize: vi.fn(async () => {}),
  isEnabled: vi.fn(async () => true),
  requestEnable: vi.fn(async () => {}),
  getConnectedDevices: vi.fn(async () => [] as { deviceId: string; name?: string }[]),
  requestLEScan: vi.fn<(options: unknown, callback: ScanCallback) => Promise<void>>(async () => {}),
  stopLEScan: vi.fn(async () => {}),
  connect: vi.fn<(deviceId: string, onDisconnect?: (deviceId: string) => void, options?: { timeout?: number }) => Promise<void>>(async () => {}),
  requestConnectionPriority: vi.fn(async () => {}),
  getMtu: vi.fn(async () => 185),
  startNotifications: vi.fn<(deviceId: string, service: string, characteristic: string, callback: (value: DataView) => void) => Promise<void>>(async () => {}),
  writeWithoutResponse: vi.fn<(deviceId: string, service: string, characteristic: string, value: DataView) => Promise<void>>(async () => {}),
  disconnect: vi.fn(async () => {}),
}));

// Vitest runs in node: give the transport a small in-memory localStorage.
const store = new Map<string, string>();
vi.stubGlobal("localStorage", {
  getItem: (key: string) => store.get(key) ?? null,
  setItem: (key: string, value: string) => { store.set(key, value); },
  removeItem: (key: string) => { store.delete(key); },
  clear: () => store.clear(),
});

const platform = vi.hoisted(() => ({ name: "android" }));

vi.mock("@capacitor-community/bluetooth-le", () => ({
  BleClient: ble,
  ConnectionPriority: { CONNECTION_PRIORITY_HIGH: 1 },
}));

vi.mock("@capacitor/core", () => ({
  Capacitor: { getPlatform: () => platform.name, isNativePlatform: () => true },
}));

import { isPrinterAdvertisement, printerTransport, scanForCandidates, toAdvertisement } from "./bluetooth";

const SERVICE_ADV = "0000af30-0000-1000-8000-00805f9b34fb";
const SERVICE = "0000ae30-0000-1000-8000-00805f9b34fb";
const TX = "0000ae01-0000-1000-8000-00805f9b34fb";
const RX = "0000ae02-0000-1000-8000-00805f9b34fb";
const hooks = () => ({ onDisconnect: vi.fn(), onNotify: vi.fn() });

function scanFinds(...results: Parameters<ScanCallback>[0][]) {
  ble.requestLEScan.mockImplementation(async (_options, callback) => {
    queueMicrotask(() => results.forEach((result) => callback(result)));
  });
}

describe("native Bluetooth printer transport", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    platform.name = "android";
    ble.isEnabled.mockResolvedValue(true);
    ble.getConnectedDevices.mockResolvedValue([]);
    ble.connect.mockResolvedValue(undefined);
    ble.getMtu.mockResolvedValue(185);
    ble.requestLEScan.mockImplementation(async () => {});
    printerTransport.disconnect();
  });

  it("initializes, scans, connects and forwards notifications", async () => {
    scanFinds({ device: { deviceId: "printer-id" }, uuids: [SERVICE_ADV], localName: "Cat Printer" });
    const h = hooks();

    await expect(printerTransport.connect(h)).resolves.toBe("Cat Printer");

    expect(ble.initialize).toHaveBeenCalledWith({ androidNeverForLocation: true });
    expect(ble.connect).toHaveBeenCalledWith("printer-id", expect.any(Function), { timeout: 8000 });
    expect(ble.stopLEScan).toHaveBeenCalled();
    expect(ble.startNotifications).toHaveBeenCalledWith("printer-id", SERVICE, RX, expect.any(Function));
    const notify = ble.startNotifications.mock.calls[0][3];
    notify(new DataView(Uint8Array.of(0x51, 0x78, 0xae).buffer));
    expect(h.onNotify).toHaveBeenCalledWith(Uint8Array.of(0x51, 0x78, 0xae));
    expect(JSON.parse(localStorage.getItem("printer.lastDevice")!)).toEqual({ deviceId: "printer-id", name: "Cat Printer", driverId: "tiny" });
    expect(printerTransport.lastDeviceName?.()).toBe("Cat Printer");
  });

  it("matches printers by the X6 name prefix and skips other devices", async () => {
    scanFinds(
      { device: { deviceId: "headphones" }, localName: "Headphones" },
      { device: { deviceId: "x6-id", name: "X6h-1234" } },
    );
    await expect(printerTransport.connect(hooks())).resolves.toBe("X6h-1234");
    expect(ble.connect).toHaveBeenCalledWith("x6-id", expect.any(Function), expect.anything());
  });

  it("normalizes advertisements and matches through the driver registry", () => {
    const result = { device: { deviceId: "id", name: "Device", uuids: [SERVICE_ADV.toUpperCase()] }, localName: "", uuids: [] };
    expect(toAdvertisement(result)).toEqual({ name: "Device", serviceUuids: [SERVICE_ADV] });
    expect(isPrinterAdvertisement(result)).toBe(true);
    expect(isPrinterAdvertisement({ device: { deviceId: "id" }, localName: "Headphones" })).toBe(false);
  });

  it("writes copied bytes without response to TX and reports the MTU write limit", async () => {
    scanFinds({ device: { deviceId: "printer-id", name: "X6" } });
    await printerTransport.connect(hooks());
    expect(printerTransport.maxWriteBytes?.()).toBe(182);

    const bytes = Uint8Array.of(0x51, 0x78, 0xaa);
    await printerTransport.write(bytes);
    expect(ble.writeWithoutResponse).toHaveBeenCalledWith("printer-id", SERVICE, TX, expect.any(DataView));
    const view = ble.writeWithoutResponse.mock.calls[0][3];
    expect([...new Uint8Array(view.buffer, view.byteOffset, view.byteLength)]).toEqual([...bytes]);
  });

  it("throws when writing after a disconnect", async () => {
    scanFinds({ device: { deviceId: "printer-id", name: "X6" } });
    const h = hooks();
    await printerTransport.connect(h);
    ble.connect.mock.calls[0][1]?.("printer-id");
    expect(h.onDisconnect).toHaveBeenCalledOnce();
    await expect(printerTransport.write(Uint8Array.of(1))).rejects.toThrow("printer disconnected");
  });

  it("reports Bluetooth off after asking Android to enable it", async () => {
    ble.isEnabled.mockResolvedValue(false);
    await expect(printerTransport.connect(hooks())).rejects.toThrow("Bluetooth is off. Turn it on and try again.");
    expect(ble.requestEnable).toHaveBeenCalledOnce();
  });

  it("does not try to enable Bluetooth on iOS", async () => {
    platform.name = "ios";
    ble.isEnabled.mockResolvedValue(false);
    await expect(printerTransport.connect(hooks())).rejects.toThrow("Bluetooth is off.");
    expect(ble.requestEnable).not.toHaveBeenCalled();
  });

  it("turns permission errors into a Settings hint", async () => {
    ble.requestLEScan.mockRejectedValue(new Error("Permission denied"));
    await expect(printerTransport.connect(hooks())).rejects.toThrow("Allow Bluetooth access in Settings");
  });

  it("turns a cancelled request into ChooserCancelled", async () => {
    ble.requestLEScan.mockRejectedValue(new Error("User cancelled"));
    await expect(printerTransport.connect(hooks())).rejects.toBeInstanceOf(ChooserCancelled);
  });

  it("reconnects to the saved printer without scanning", async () => {
    localStorage.setItem("printer.lastDevice", JSON.stringify({ deviceId: "saved-id", name: "X6 Saved" }));
    await expect(printerTransport.reconnect!(hooks())).resolves.toBe("X6 Saved");
    expect(ble.connect).toHaveBeenCalledWith("saved-id", expect.any(Function), expect.anything());
    expect(ble.requestLEScan).not.toHaveBeenCalled();
  });

  it("reconnects from a legacy saved entry without a driver id", async () => {
    localStorage.setItem("printer.lastDevice", JSON.stringify({ deviceId: "legacy-id", name: "X6 Legacy" }));
    await expect(printerTransport.reconnect!(hooks())).resolves.toBe("X6 Legacy");
    expect(ble.startNotifications).toHaveBeenCalledWith("legacy-id", SERVICE, RX, expect.any(Function));
    expect(ble.requestLEScan).not.toHaveBeenCalled();
  });

  it("falls back to a scan when the saved printer can't be reached", async () => {
    localStorage.setItem("printer.lastDevice", JSON.stringify({ deviceId: "saved-id", name: "X6 Saved" }));
    ble.connect.mockRejectedValueOnce(new Error("timeout"));
    scanFinds({ device: { deviceId: "other-id", name: "X6 Other" } });
    await expect(printerTransport.reconnect!(hooks())).resolves.toBe("X6 Other");
    expect(ble.requestLEScan).toHaveBeenCalledOnce();
    expect(ble.connect).toHaveBeenLastCalledWith("other-id", expect.any(Function), expect.anything());
  });

  it("connects to the sole already-connected printer without scanning", async () => {
    ble.getConnectedDevices.mockResolvedValueOnce([{ deviceId: "connected-id", name: "Already On" }]);
    await expect(printerTransport.connect(hooks())).resolves.toBe("Already On");
    expect(ble.getConnectedDevices).toHaveBeenCalledWith([SERVICE, SERVICE_ADV]);
    expect(ble.requestLEScan).not.toHaveBeenCalled();
  });

  it("errors after six seconds when the scan finds nothing", async () => {
    vi.useFakeTimers();
    try {
      const result = printerTransport.connect(hooks());
      const rejection = expect(result).rejects.toThrow("No printer found.");
      await vi.waitFor(() => expect(ble.requestLEScan).toHaveBeenCalledOnce());
      await vi.advanceTimersByTimeAsync(6000);
      await rejection;
      expect(ble.stopLEScan).toHaveBeenCalledOnce();
    } finally {
      vi.useRealTimers();
    }
  });

  it("connect still stops scanning at the first matching advertisement", async () => {
    vi.useFakeTimers();
    let callback: ScanCallback | undefined;
    ble.requestLEScan.mockImplementation(async (_options, received) => { callback = received; });
    try {
      const connection = printerTransport.connect(hooks());
      await vi.waitFor(() => expect(ble.requestLEScan).toHaveBeenCalledOnce());
      callback?.({ device: { deviceId: "first", name: "X6 First" } });
      await expect(connection).resolves.toBe("X6 First");
      expect(ble.connect).toHaveBeenCalledWith("first", expect.any(Function), expect.anything());
      expect(ble.stopLEScan).toHaveBeenCalledOnce();
    } finally { vi.useRealTimers(); }
  });

  it("collects and deduplicates candidates for the full window, then stops scanning", async () => {
    vi.useFakeTimers();
    let callback: ScanCallback | undefined;
    ble.requestLEScan.mockImplementation(async (_options, received) => { callback = received; });
    try {
      const result = scanForCandidates(1000);
      await vi.waitFor(() => expect(ble.requestLEScan).toHaveBeenCalledOnce());
      callback?.({ device: { deviceId: "bad" }, localName: "Headphones" });
      callback?.({ device: { deviceId: "one" }, uuids: [SERVICE_ADV], localName: "X6 First" });
      callback?.({ device: { deviceId: "one", name: "X6 First Printer" }, uuids: [SERVICE_ADV] });
      callback?.({ device: { deviceId: "two" }, localName: "X6 Second" });
      let completed = false;
      void result.then(() => { completed = true; });
      await Promise.resolve();
      expect(completed).toBe(false);
      await vi.advanceTimersByTimeAsync(1000);
      await expect(result).resolves.toMatchObject([
        { deviceId: "one", name: "X6 First Printer" },
        { deviceId: "two", name: "X6 Second" },
      ]);
      expect(ble.stopLEScan).toHaveBeenCalledOnce();
    } finally {
      vi.useRealTimers();
    }
  });

  it("returns no candidates when a full scan finds nothing", async () => {
    vi.useFakeTimers();
    ble.requestLEScan.mockImplementation(async () => {});
    try {
      const result = scanForCandidates(1000);
      await vi.waitFor(() => expect(ble.requestLEScan).toHaveBeenCalledOnce());
      await vi.advanceTimersByTimeAsync(1000);
      await expect(result).resolves.toEqual([]);
      expect(ble.stopLEScan).toHaveBeenCalledOnce();
    } finally { vi.useRealTimers(); }
  });
});
