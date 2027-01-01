import { ChooserCancelled, isNativePlatform, keepAwake, printerTransport, type PrinterTransport } from "../platform";
import type { Darkness, PrinterDriver } from "./driver";
import { DEFAULT_DRIVER } from "./drivers";

export type PrinterStatus = "busy" | "on" | "";
export type PrinterCallbacks = {
  onStatus: (state: PrinterStatus, label: string) => void;
  onMessage: (message: string, error?: boolean) => void;
  onConnectionChange: (connected: boolean) => void;
};

export type PrinterEnvironment = {
  native: boolean;
  keepAwake: (on: boolean) => Promise<void>;
};

const defaultEnvironment: PrinterEnvironment = { native: isNativePlatform, keepAwake };

/** Readable message for a printer status byte, or null when there's no problem. */
export const printerProblem = (state: number): string | null => DEFAULT_DRIVER.describeProblem(state);

export class Printer {
  private hasConnectedDevice = false;
  private deviceName = "Connected";
  private paused = false;
  private pace = DEFAULT_DRIVER.link.writeDelayMs;
  private driver: PrinterDriver = DEFAULT_DRIVER;
  private stateWaiters: ((state: number) => void)[] = [];

  constructor(
    private readonly callbacks: PrinterCallbacks,
    private readonly transport: PrinterTransport = printerTransport,
    private readonly env: PrinterEnvironment = defaultEnvironment,
  ) {}

  get connected(): boolean {
    return this.hasConnectedDevice;
  }

  get hasDevice(): boolean {
    return this.hasConnectedDevice;
  }

  disconnect(): void {
    this.transport.disconnect();
  }

  private onDisconnect = (): void => {
    this.hasConnectedDevice = false;
    this.callbacks.onStatus("", "Not connected");
    this.callbacks.onConnectionChange(false);
  };

  async connect(): Promise<void> {
    if (!this.transport.supported) {
      this.callbacks.onMessage(this.env.native
        ? "Bluetooth isn't available on this device."
        : "This browser can't use Bluetooth. On iPhone, open this page in the Bluefy app.", true);
      return;
    }
    try {
      this.callbacks.onStatus("busy", "Connecting…");
      const hooks = { onDisconnect: this.onDisconnect, onNotify: this.onNotify };
      // In the apps, try the last printer first; the transport falls back to a scan.
      const canReconnect = this.env.native && this.transport.reconnect && this.transport.lastDeviceName?.();
      this.deviceName = canReconnect && this.transport.reconnect
        ? await this.transport.reconnect(hooks)
        : await this.transport.connect(hooks);
      this.driver = this.transport.activeDriver?.() ?? DEFAULT_DRIVER;
      this.pace = this.driver.link.writeDelayMs;
      this.hasConnectedDevice = true;
      this.callbacks.onStatus("on", this.deviceName || "Connected");
      this.callbacks.onMessage("");
      this.callbacks.onConnectionChange(true);
    } catch (error) {
      this.hasConnectedDevice = false;
      this.callbacks.onStatus("", "Not connected");
      this.callbacks.onConnectionChange(false);
      if (error instanceof ChooserCancelled) {
        this.callbacks.onMessage("");
        return;
      }
      this.callbacks.onMessage(error instanceof Error ? error.message : String(error), true);
    }
  }

  private onNotify = (bytes: Uint8Array): void => {
    // Visible in Safari Web Inspector / Chrome remote debugging, to decode unknown replies.
    console.debug("[printer] notification", [...bytes].map((b) => b.toString(16).padStart(2, "0")).join(" "));
    const parsed = this.driver.parseNotification(bytes);
    if (this.driver.link.flowControl === "notify-pause" && parsed?.pause !== undefined) this.paused = parsed.pause;
    if (parsed?.state !== undefined) {
      const waiters = this.stateWaiters;
      this.stateWaiters = [];
      waiters.forEach((resolve) => resolve(parsed.state!));
    }
  };

  /** Asks for the status flags; null when the printer doesn't answer (no notifications, old firmware). */
  private async readState(timeoutMs = 300): Promise<number | null> {
    const request = this.driver.statusRequest?.();
    if (!request) return null;
    const reply = new Promise<number | null>((resolve) => {
      const timer = setTimeout(() => {
        this.stateWaiters = this.stateWaiters.filter((waiter) => waiter !== onState);
        resolve(null);
      }, timeoutMs);
      const onState = (state: number) => { clearTimeout(timer); resolve(state); };
      this.stateWaiters.push(onState);
    });
    await this.send(request);
    return reply;
  }

  private async send(bytes: Uint8Array): Promise<void> {
    while (this.driver.link.flowControl === "notify-pause" && this.paused && this.hasConnectedDevice) await new Promise((resolve) => setTimeout(resolve, 20));
    if (!this.hasConnectedDevice) throw new Error("printer disconnected");
    await this.transport.write(bytes);
    if (this.pace > 0) await new Promise((resolve) => setTimeout(resolve, this.pace));
  }

  async print(bits: Uint8Array, height: number, width: number, darkness: Darkness, onProgress: (percent: number) => void): Promise<void> {
    if (!this.hasConnectedDevice) return;
    const rowBytes = this.driver.maxPacketBytes(width);
    const maxWrite = this.transport.maxWriteBytes?.() ?? null;
    if (maxWrite !== null && rowBytes > maxWrite) {
      this.callbacks.onMessage(`This paper width is too wide for this Bluetooth connection (${rowBytes} bytes per row, ${maxWrite} allowed). Choose a narrower paper width.`, true);
      return;
    }
    this.callbacks.onStatus("busy", "Printing…");
    this.pace = this.driver.link.writeDelayMs;
    await this.env.keepAwake(true);
    try {
      // Don't start a job the printer reports it can't do (no paper, cover open, too hot, low battery).
      const before = this.driver.describeProblem((await this.readState()) ?? 0);
      if (before) {
        this.callbacks.onMessage(before, true);
        return;
      }
      for (const packet of this.driver.encode({ bits, width, height, darkness })) {
        await this.send(packet.bytes);
        if (packet.progress !== undefined) onProgress(packet.progress);
      }
      const after = this.driver.describeProblem((await this.readState()) ?? 0);
      if (after) this.callbacks.onMessage("Printing stopped: " + after, true);
      else this.callbacks.onMessage("Printed.");
    } catch (error) {
      if (this.hasConnectedDevice) this.callbacks.onMessage("Printing stopped: " + (error as Error).message, true);
    } finally {
      await this.env.keepAwake(false);
    }
    this.callbacks.onStatus(this.hasConnectedDevice ? "on" : "", this.hasConnectedDevice ? (this.deviceName || "Connected") : "Not connected");
  }
}
