import { ChooserCancelled, type PrinterTransport } from "../types";
import type { PrinterDriver } from "../../printer/driver";
import { DEFAULT_DRIVER, driverForName, DRIVERS, webRequestOptions } from "../../printer/drivers";

let device: BluetoothDevice | null = null;
let tx: BluetoothRemoteGATTCharacteristic | null = null;
let selectedDriver: PrinterDriver = DEFAULT_DRIVER;

export async function findDriverService(
  server: BluetoothRemoteGATTServer,
  name: string,
  drivers: readonly PrinterDriver[] = DRIVERS,
): Promise<{ driver: PrinterDriver; service: BluetoothRemoteGATTService }> {
  const preferred = driverForName(name, drivers);
  const orderedDrivers = [preferred, ...drivers.filter((driver) => driver.id !== preferred.id)];
  let lastError: unknown;
  for (const driver of orderedDrivers) {
    try {
      return { driver, service: await server.getPrimaryService(driver.gatt.service) };
    } catch (error) {
      lastError = error;
    }
  }
  if (lastError instanceof Error) throw lastError;
  throw new Error(String(lastError ?? "print service not found"));
}

export const printerTransport: PrinterTransport = {
  get supported() {
    return typeof navigator !== "undefined" && !!navigator.bluetooth;
  },

  async connect({ onDisconnect, onNotify }) {
    let step = "choosing the printer";
    try {
      const selectedDevice = await navigator.bluetooth.requestDevice(webRequestOptions());
      selectedDevice.addEventListener("gattserverdisconnected", () => {
        device = null;
        tx = null;
        selectedDriver = DEFAULT_DRIVER;
        onDisconnect();
      });
      step = "connecting";
      if (!selectedDevice.gatt) throw new Error("no GATT server");
      const server = await selectedDevice.gatt.connect();
      step = "finding the print service";
      const { driver, service } = await findDriverService(server, selectedDevice.name ?? "");
      step = "finding the write channel";
      const write = await service.getCharacteristic(driver.gatt.write);
      step = "finding the status channel";
      const status = await service.getCharacteristic(driver.gatt.notify);
      step = "turning on status updates";
      try {
        await status.startNotifications();
        status.addEventListener("characteristicvaluechanged", (event) => {
          const value = (event.target as BluetoothRemoteGATTCharacteristic).value;
          if (!value) return;
          const bytes = new Uint8Array(value.byteLength);
          bytes.set(new Uint8Array(value.buffer, value.byteOffset, value.byteLength));
          onNotify(bytes);
        });
      } catch (error) {
        console.warn("Notifications unavailable", error);
      }
      device = selectedDevice;
      tx = write;
      selectedDriver = driver;
      return selectedDevice.name || "Connected";
    } catch (error) {
      tx = null;
      device = null;
      selectedDriver = DEFAULT_DRIVER;
      if ((error as { name?: string } | null)?.name === "NotFoundError" && step === "choosing the printer") {
        throw new ChooserCancelled();
      }
      const detail = error instanceof Error ? error.message || error.name : String(error);
      throw new Error(`Connection failed while ${step}: ${detail}`, { cause: error });
    }
  },

  activeDriver() {
    return device ? selectedDriver : null;
  },

  async write(bytes) {
    const characteristic = tx;
    if (!characteristic) throw new Error("printer disconnected");
    const copy = new Uint8Array(bytes);
    if (characteristic.writeValueWithoutResponse) await characteristic.writeValueWithoutResponse(copy);
    else await characteristic.writeValue(copy);
  },

  disconnect() {
    if (device?.gatt?.connected) device.gatt.disconnect();
  },
};
