import { ChooserCancelled, isNativePlatform, keepAwake, printerTransport, type PrinterTransport } from "../platform";
import { CMD, ENERGY, MOTOR_SPEED, packRow, type Darkness } from "./protocol";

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

// Status flags in the getState reply (cat printer family, see NaitLee/kitty-printer).
const STATE_PROBLEMS: [flag: number, message: string][] = [
  [1 << 0, "The printer is out of paper."],
  [1 << 1, "The printer cover is open."],
  [1 << 2, "The printer is too hot. Let it cool down, then print again."],
  [1 << 3, "The printer battery is low. Charge it, then print again."],
];

/** Readable message for a printer status byte, or null when there's no problem. */
export function printerProblem(state: number): string | null {
  const messages = STATE_PROBLEMS.filter(([flag]) => state & flag).map(([, message]) => message);
  return messages.length ? messages.join(" ") : null;
}

export class Printer {
  private hasConnectedDevice = false;
  private deviceName = "Connected";
  private paused = false;
  private pace = 6;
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
    if (bytes[0] !== 0x51 || bytes[1] !== 0x78) return;
    // The printer sends 51 78 AE ... with 0x10 to ask us to pause, 0x00 to resume.
    if (bytes[2] === 0xae) this.paused = bytes[6] === 0x10;
    // Reply to getState (51 78 A3 ...): byte 6 holds the status flags.
    if (bytes[2] === 0xa3 && bytes.length > 6) {
      const waiters = this.stateWaiters;
      this.stateWaiters = [];
      waiters.forEach((resolve) => resolve(bytes[6]));
    }
  };

  /** Asks for the status flags; null when the printer doesn't answer (no notifications, old firmware). */
  private async readState(timeoutMs = 300): Promise<number | null> {
    const reply = new Promise<number | null>((resolve) => {
      const timer = setTimeout(() => {
        this.stateWaiters = this.stateWaiters.filter((waiter) => waiter !== onState);
        resolve(null);
      }, timeoutMs);
      const onState = (state: number) => { clearTimeout(timer); resolve(state); };
      this.stateWaiters.push(onState);
    });
    await this.send(CMD.getState());
    return reply;
  }

  private async send(bytes: Uint8Array): Promise<void> {
    while (this.paused && this.hasConnectedDevice) await new Promise((resolve) => setTimeout(resolve, 20));
    if (!this.hasConnectedDevice) throw new Error("printer disconnected");
    await this.transport.write(bytes);
    if (this.pace > 0) await new Promise((resolve) => setTimeout(resolve, this.pace));
  }

  async print(bits: Uint8Array, height: number, width: number, darkness: Darkness, onProgress: (percent: number) => void): Promise<void> {
    if (!this.hasConnectedDevice) return;
    const rowBytes = width / 8 + 8;
    const maxWrite = this.transport.maxWriteBytes?.() ?? null;
    if (maxWrite !== null && rowBytes > maxWrite) {
      this.callbacks.onMessage(`This paper width is too wide for this Bluetooth connection (${rowBytes} bytes per row, ${maxWrite} allowed). Choose a narrower paper width.`, true);
      return;
    }
    this.callbacks.onStatus("busy", "Printing…");
    this.pace = 6;
    await this.env.keepAwake(true);
    try {
      // Don't start a job the printer reports it can't do (no paper, cover open, too hot, low battery).
      const before = printerProblem((await this.readState()) ?? 0);
      if (before) {
        this.callbacks.onMessage(before, true);
        return;
      }
      await this.send(CMD.quality200());
      await this.send(CMD.energy(ENERGY[darkness]));
      await this.send(CMD.applyEnergy());
      await this.send(CMD.speed(MOTOR_SPEED));
      await this.send(CMD.update());
      await this.send(CMD.latticeStart());
      this.pace = 6; // steady pacing; faster floods the printer
      for (let y = 0; y < height; y++) {
        const row = packRow(bits, y, width);
        // Runs of blank rows are sent as paper feeds, which is much faster.
        if (row.every((b) => b === 0)) {
          let n = 1;
          while (y + n < height && packRow(bits, y + n, width).every((b) => b === 0)) n++;
          await this.send(CMD.feed(n));
          y += n - 1;
        } else {
          await this.send(CMD.row(row));
        }
        if (y % 40 === 0) onProgress(Math.round((y / height) * 100));
      }
      await this.send(CMD.feed(90)); // push the print past the tear bar
      await this.send(CMD.latticeEnd());
      const after = printerProblem((await this.readState()) ?? 0);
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
