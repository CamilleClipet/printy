import { Capacitor } from "@capacitor/core";
import { BleClient, ConnectionPriority, type ScanResult } from "@capacitor-community/bluetooth-le";
import { ChooserCancelled, type PrinterCandidate, type PrinterTransport, type TransportHooks } from "../types";
import type { Advertisement, PrinterDriver } from "../../printer/driver";
import { DEFAULT_DRIVER, driverById, driverForName, matchDrivers, serviceUuids } from "../../printer/drivers";

const LAST_DEVICE_KEY = "printer.lastDevice";
export const SCAN_MS = 6000;
const CONNECT_TIMEOUT_MS = 8000;
const BLUETOOTH_OFF = "Bluetooth is off. Turn it on and try again.";
const NO_PRINTER = "No printer found. Make sure it's switched on, has paper, and isn't connected to another app or phone.";

interface SavedDevice {
  deviceId: string;
  name: string;
  driverId?: string;
}

type CandidateDevice = SavedDevice & { drivers: { driver: PrinterDriver; confidence: number }[] };

let initialization: Promise<void> | null = null;
let activeDeviceId: string | null = null;
let activeDisconnect: (() => void) | null = null;
let activeDriver: PrinterDriver | null = null;
let maxWrite: number | null = null;

function loadSavedDevice(): SavedDevice | null {
  try {
    const raw = localStorage.getItem(LAST_DEVICE_KEY);
    const parsed = raw ? (JSON.parse(raw) as Partial<SavedDevice>) : null;
    return parsed?.deviceId
      ? { deviceId: parsed.deviceId, name: parsed.name || "Printer", ...(parsed.driverId ? { driverId: parsed.driverId } : {}) }
      : null;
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

export function toAdvertisement(result: ScanResult): Advertisement {
  return {
    name: result.localName || result.device.name || "",
    serviceUuids: [...new Set([...(result.uuids ?? []), ...(result.device.uuids ?? [])].map((uuid) => uuid.toLowerCase()))],
    ...(result.manufacturerData ? { manufacturerData: result.manufacturerData } : {}),
  };
}

export function isPrinterAdvertisement(result: ScanResult): boolean {
  return matchDrivers(toAdvertisement(result)).length > 0;
}

async function connectDevice(
  device: SavedDevice,
  hooks: TransportHooks,
  selectedDriver: PrinterDriver = device.driverId
    ? driverById(device.driverId) ?? driverForName(device.name)
    : driverForName(device.name),
): Promise<string> {
  let step = "connecting";
  activeDeviceId = device.deviceId;
  activeDisconnect = hooks.onDisconnect;
  activeDriver = selectedDriver;
  maxWrite = null;
  try {
    await BleClient.connect(device.deviceId, (disconnectedId) => {
      if (activeDeviceId !== disconnectedId) return;
      activeDeviceId = null;
      activeDisconnect = null;
      activeDriver = null;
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
    // A tiny-driver row is width/8 + 8 bytes: 56 at 57 mm, up to ~111 at 110 mm.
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
      await BleClient.startNotifications(device.deviceId, selectedDriver.gatt.service, selectedDriver.gatt.notify, (value) => {
        const bytes = new Uint8Array(value.byteLength);
        bytes.set(new Uint8Array(value.buffer, value.byteOffset, value.byteLength));
        hooks.onNotify(bytes);
      });
    } catch (error) {
      console.warn("Printer notifications unavailable", error);
    }

    const name = device.name || "Printer";
    storeSavedDevice({ deviceId: device.deviceId, name, driverId: selectedDriver.id });
    return name;
  } catch (error) {
    if (activeDeviceId === device.deviceId) {
      activeDeviceId = null;
      activeDisconnect = null;
      activeDriver = null;
      maxWrite = null;
    }
    throw connectionError(step, error);
  }
}

async function prepareBluetooth(setStep: (step: string) => void): Promise<void> {
  await initialize();
  setStep("checking Bluetooth");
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
}

async function connectPrinter(hooks: TransportHooks, savedDevice?: SavedDevice): Promise<string> {
  let step = "initializing Bluetooth";
  try {
    await prepareBluetooth((nextStep) => {
      step = nextStep;
    });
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
    const connected = (await BleClient.getConnectedDevices(serviceUuids()))
      .map((device) => ({ deviceId: device.deviceId, name: device.name || "Printer" }));
    if (connected.length === 1 && !reconnectFailed) return await connectDevice(connected[0], hooks);
    step = "scanning for printers";
    // First printer found wins (the chooser comes with KEE-5); already-connected printers count as found.
    const [first] = await scanCollector(SCAN_MS, (candidates) => candidates.length > 0, connected);
    if (!first) throw new Error(NO_PRINTER);
    return await connectDevice(first, hooks, first.drivers[0]?.driver ?? DEFAULT_DRIVER);
  } catch (error) {
    const detail = errorText(error);
    if (/cancel(l)?ed|cancel(l)?ation/i.test(detail)) throw new ChooserCancelled();
    if (error instanceof Error && (error.message === NO_PRINTER || error.message === BLUETOOTH_OFF)) throw error;
    if (error instanceof Error && (error.message.startsWith("Connection failed while ") || error.message.startsWith("Bluetooth permission"))) throw error;
    throw connectionError(step, error);
  }
}

/** Collects advertisements during one unfiltered scan. The predicate can stop a connection scan at its first hit. */
function scanCollector(
  windowMs: number,
  shouldStop?: (candidates: CandidateDevice[]) => boolean,
  connected: SavedDevice[] = [],
): Promise<CandidateDevice[]> {
  return new Promise<CandidateDevice[]>((resolve, reject) => {
    let settled = false;
    let scanning = false;
    let earlyResult: CandidateDevice[] | null = null;
    const candidates = new Map<string, CandidateDevice>();
    const finish = async (error?: unknown) => {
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
      const values = earlyResult ?? [...candidates.values()];
      if (!values.length) {
        values.push(...connected.map((device) => {
          const drivers = matchDrivers({ name: device.name, serviceUuids: [] });
          return {
            ...device,
            drivers: drivers.length ? drivers : [{ driver: DEFAULT_DRIVER, confidence: Number.EPSILON }],
          };
        }));
      }
      values.sort((a, b) => (b.drivers[0]?.confidence ?? 0) - (a.drivers[0]?.confidence ?? 0));
      if (error) reject(error);
      else resolve(values);
    };
    const timer = setTimeout(() => { void finish(); }, windowMs);
    // No service filter: the plugin ANDs filters, and drivers match on name OR service.
    BleClient.requestLEScan({}, (result) => {
      const adv = toAdvertisement(result);
      const matches = matchDrivers(adv);
      if (!matches.length) return;
      const deviceId = result.device.deviceId;
      const existing = candidates.get(deviceId);
      const merged = new Map((existing?.drivers ?? []).map((match) => [match.driver.id, match]));
      for (const match of matches) {
        const previous = merged.get(match.driver.id);
        if (!previous || previous.confidence < match.confidence) merged.set(match.driver.id, match);
      }
      const drivers = [...merged.values()].sort((a, b) => b.confidence - a.confidence);
      candidates.set(deviceId, {
        deviceId,
        name: adv.name && (!existing || existing.name === "Printer" || adv.name.length > existing.name.length)
          ? adv.name
          : existing?.name || adv.name || "Printer",
        drivers,
      });
      if (shouldStop?.([...candidates.values()])) {
        earlyResult = [...candidates.values()];
        void finish();
      }
    })
      .then(() => {
        scanning = true;
        if (settled) void BleClient.stopLEScan().catch((error: unknown) => console.warn("Unable to stop printer scan", error));
      })
      .catch((error: unknown) => { void finish(error); });
  });
}

export async function scanForCandidates(windowMs = SCAN_MS): Promise<PrinterCandidate[]> {
  await prepareBluetooth(() => {});
  return scanCollector(windowMs).then((candidates) =>
    candidates.map(({ deviceId, name, drivers }) => ({ deviceId, name, drivers })),
  );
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

  activeDriver() {
    return activeDriver;
  },

  scanForCandidates,

  maxWriteBytes() {
    return maxWrite;
  },

  async write(bytes) {
    const deviceId = activeDeviceId;
    const driver = activeDriver;
    if (!deviceId || !driver) throw new Error("printer disconnected");
    const copy = new Uint8Array(bytes);
    await BleClient.writeWithoutResponse(deviceId, driver.gatt.service, driver.gatt.write, new DataView(copy.buffer));
  },

  disconnect() {
    const deviceId = activeDeviceId;
    const notifyDisconnect = activeDisconnect;
    activeDeviceId = null;
    activeDisconnect = null;
    activeDriver = null;
    maxWrite = null;
    if (deviceId) {
      notifyDisconnect?.();
      void BleClient.disconnect(deviceId).catch((error: unknown) => {
        console.warn("Unable to disconnect printer", error);
      });
    }
  },
};
