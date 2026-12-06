import { Capacitor } from "@capacitor/core";
import { BleClient, ConnectionPriority, type ScanResult } from "@capacitor-community/bluetooth-le";
import { ChooserCancelled, type PrinterTransport, type TransportHooks } from "../types";
import { RX, SERVICE, SERVICE_ADV, TX } from "../../printer/protocol";

const LAST_DEVICE_KEY = "printer.lastDevice";
export const SCAN_MS = 6000;
const CONNECT_TIMEOUT_MS = 8000;
const NAME_PREFIX = "X6";
const BLUETOOTH_OFF = "Bluetooth is off. Turn it on and try again.";
const NO_PRINTER = "No printer found. Make sure it's switched on, has paper, and isn't connected to another app or phone.";

interface SavedDevice {
  deviceId: string;
  name: string;
}

let initialization: Promise<void> | null = null;
let activeDeviceId: string | null = null;
let activeDisconnect: (() => void) | null = null;
let maxWrite: number | null = null;

function loadSavedDevice(): SavedDevice | null {
  try {
    const raw = localStorage.getItem(LAST_DEVICE_KEY);
    const parsed = raw ? (JSON.parse(raw) as Partial<SavedDevice>) : null;
    return parsed?.deviceId ? { deviceId: parsed.deviceId, name: parsed.name || "Printer" } : null;
  } catch {
    return null;
  }
}

function storeSavedDevice(device: SavedDevice): void {
  try {
    localStorage.setItem(LAST_DEVICE_KEY, JSON.stringify(device));
  } catch { /* Storage can be unavailable; reconnect just falls back to a scan. */ }
}

function initialize(): Promise<void> {
  if (!initialization) {
    initialization = BleClient.initialize({ androidNeverForLocation: true }).catch((error: unknown) => {
      initialization = null;
      throw error;
    });
  }
  return initialization;
}

function errorText(error: unknown): string {
  if (error && typeof error === "object") {
    const candidate = error as { message?: unknown; code?: unknown };
    return [candidate.message, candidate.code].filter(Boolean).join(" ");
  }
  return String(error);
}

function isPermissionError(error: unknown): boolean {
  return /permission|not authorized|unauthori[sz]ed|denied|security exception/i.test(errorText(error));
}

function connectionError(step: string, error: unknown): Error {
  if (isPermissionError(error)) {
    return new Error("Bluetooth permission was denied. Allow Bluetooth access in Settings and try again.", { cause: error });
  }
  const detail = errorText(error) || "Unknown Bluetooth error";
  return new Error(`Connection failed while ${step}: ${detail}`, { cause: error });
}

/** The web picker accepts the af30 advertised service or an "X6…" name; the native scan matches the same way. */
export function isPrinterAdvertisement(result: ScanResult): boolean {
  const name = result.localName || result.device.name || "";
  const uuids = [...(result.uuids ?? []), ...(result.device.uuids ?? [])].map((u) => u.toLowerCase());
  return name.startsWith(NAME_PREFIX) || uuids.includes(SERVICE_ADV);
}

async function connectDevice(device: SavedDevice, hooks: TransportHooks): Promise<string> {
  let step = "connecting";
  activeDeviceId = device.deviceId;
  activeDisconnect = hooks.onDisconnect;
  maxWrite = null;
  try {
    await BleClient.connect(device.deviceId, (disconnectedId) => {
      if (activeDeviceId !== disconnectedId) return;
      activeDeviceId = null;
      activeDisconnect = null;
      maxWrite = null;
      hooks.onDisconnect();
    }, { timeout: CONNECT_TIMEOUT_MS });

    if (Capacitor.getPlatform() === "android") {
      try {
        await BleClient.requestConnectionPriority(device.deviceId, ConnectionPriority.CONNECTION_PRIORITY_HIGH);
      } catch (error) {
        console.warn("Unable to request high BLE connection priority", error);
      }
    }
    // A Printy row is width/8 + 8 bytes: 56 at 57 mm, up to ~111 at 110 mm.
    // The largest write without response is MTU - 3; Printer.print checks it.
    try {
      const mtu = await BleClient.getMtu(device.deviceId);
      maxWrite = mtu > 3 ? mtu - 3 : null;
      console.info(`Printer BLE MTU ${mtu} (max write ${mtu - 3} bytes)`);
    } catch (error) {
      console.info("Printer BLE MTU unavailable", error);
    }

    step = "starting status notifications";
    try {
      await BleClient.startNotifications(device.deviceId, SERVICE, RX, (value) => {
        const bytes = new Uint8Array(value.byteLength);
        bytes.set(new Uint8Array(value.buffer, value.byteOffset, value.byteLength));
        hooks.onNotify(bytes);
      });
    } catch (error) {
      console.warn("Printer notifications unavailable", error);
    }

    const name = device.name || "Printer";
    storeSavedDevice({ deviceId: device.deviceId, name });
    return name;
  } catch (error) {
    if (activeDeviceId === device.deviceId) {
      activeDeviceId = null;
      activeDisconnect = null;
      maxWrite = null;
    }
    throw connectionError(step, error);
  }
}

async function connectPrinter(hooks: TransportHooks, savedDevice?: SavedDevice): Promise<string> {
  let step = "initializing Bluetooth";
  try {
    await initialize();
    step = "checking Bluetooth";
    if (!(await BleClient.isEnabled())) {
      if (Capacitor.getPlatform() === "android") {
        try {
          await BleClient.requestEnable();
        } catch (error) {
          if (isPermissionError(error)) throw error;
        }
      }
      if (!(await BleClient.isEnabled())) throw new Error(BLUETOOTH_OFF);
    }

    let reconnectFailed = false;
    if (savedDevice) {
      step = "reconnecting to the last printer";
      try {
        return await connectDevice(savedDevice, hooks);
      } catch (error) {
        reconnectFailed = true;
        console.warn("Reconnect failed; scanning instead", error);
      }
    }
    step = "checking for connected printers";
    const connected = (await BleClient.getConnectedDevices([SERVICE, SERVICE_ADV]))
      .map((device) => ({ deviceId: device.deviceId, name: device.name || "Printer" }));
    if (connected.length === 1 && !reconnectFailed) return await connectDevice(connected[0], hooks);
    step = "scanning for printers";
    return await connectDevice(await scanForPrinter(connected), hooks);
  } catch (error) {
    const detail = errorText(error);
    if (/cancel(l)?ed|cancel(l)?ation/i.test(detail)) throw new ChooserCancelled();
    if (error instanceof Error && (error.message === NO_PRINTER || error.message === BLUETOOTH_OFF)) throw error;
    if (error instanceof Error && (error.message.startsWith("Connection failed while ") || error.message.startsWith("Bluetooth permission"))) throw error;
    throw connectionError(step, error);
  }
}

/** First printer found wins; already-connected printers count as found. */
function scanForPrinter(connected: SavedDevice[]): Promise<SavedDevice> {
  return new Promise<SavedDevice>((resolve, reject) => {
    let settled = false;
    let scanning = false;
    const finish = async (device?: SavedDevice, error?: unknown) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (scanning) {
        try {
          await BleClient.stopLEScan();
        } catch (stopError) {
          console.warn("Unable to stop printer scan", stopError);
        }
      }
      if (error) reject(error);
      else if (device) resolve(device);
      else if (connected.length) resolve(connected[0]);
      else reject(new Error(NO_PRINTER));
    };
    const timer = setTimeout(() => { void finish(); }, SCAN_MS);
    // No service filter: the plugin ANDs filters, and we need "af30 OR X6 name".
    BleClient.requestLEScan({}, (result) => {
      if (!isPrinterAdvertisement(result)) return;
      void finish({ deviceId: result.device.deviceId, name: result.localName || result.device.name || "Printer" });
    })
      .then(() => {
        scanning = true;
        if (settled) void BleClient.stopLEScan().catch((error: unknown) => console.warn("Unable to stop printer scan", error));
      })
      .catch((error: unknown) => { void finish(undefined, error); });
  });
}

export const printerTransport: PrinterTransport = {
  supported: true,

  connect(hooks) {
    return connectPrinter(hooks);
  },

  async reconnect(hooks) {
    const savedDevice = loadSavedDevice();
    if (!savedDevice) throw new Error("No saved printer to reconnect to.");
    return connectPrinter(hooks, savedDevice);
  },

  lastDeviceName() {
    return loadSavedDevice()?.name ?? null;
  },

  maxWriteBytes() {
    return maxWrite;
  },

  async write(bytes) {
    const deviceId = activeDeviceId;
    if (!deviceId) throw new Error("printer disconnected");
    const copy = new Uint8Array(bytes);
    await BleClient.writeWithoutResponse(deviceId, SERVICE, TX, new DataView(copy.buffer));
  },

  disconnect() {
    const deviceId = activeDeviceId;
    const notifyDisconnect = activeDisconnect;
    activeDeviceId = null;
    activeDisconnect = null;
    maxWrite = null;
    if (deviceId) {
      notifyDisconnect?.();
      void BleClient.disconnect(deviceId).catch((error: unknown) => {
        console.warn("Unable to disconnect printer", error);
      });
    }
  },
};
