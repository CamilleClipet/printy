import { afterEach, describe, expect, it, vi } from "vitest";
import { ChooserCancelled, type PrinterTransport } from "../platform/types";
import { Printer, printerProblem, type PrinterCallbacks, type PrinterEnvironment } from "./bluetooth";
import { CMD, ENERGY, MOTOR_SPEED, packRow } from "./drivers/tiny";

function setupPrinter(options: { supported?: boolean; deviceName?: string; native?: boolean; savedName?: string | null; maxWrite?: number | null; stateReplies?: number[] } = {}) {
  const writes: Uint8Array[] = [];
  const hooks: { onDisconnect?: () => void; onNotify?: (bytes: Uint8Array) => void } = {};
  let writeError: Error | null = null;
  const transport: PrinterTransport = {
    supported: options.supported ?? true,
    connect: vi.fn(async (receivedHooks) => {
      hooks.onDisconnect = receivedHooks.onDisconnect;
      hooks.onNotify = receivedHooks.onNotify;
      return options.deviceName ?? "X6 Test Printer";
    }),
    reconnect: vi.fn(async (receivedHooks) => {
      hooks.onDisconnect = receivedHooks.onDisconnect;
      hooks.onNotify = receivedHooks.onNotify;
      return options.savedName ?? "X6 Saved";
    }),
    lastDeviceName: vi.fn(() => options.savedName ?? null),
    maxWriteBytes: vi.fn(() => options.maxWrite ?? null),
    write: vi.fn(async (bytes) => {
      if (writeError) throw writeError;
      writes.push(new Uint8Array(bytes));
      // Answer getState (51 78 A3) like the printer: status flags in byte 6.
      const reply = bytes[2] === 0xa3 ? options.stateReplies?.shift() : undefined;
      if (reply !== undefined) queueMicrotask(() => hooks.onNotify?.(Uint8Array.from([0x51, 0x78, 0xa3, 0x01, 0x01, 0x00, reply, 0x00, 0xff])));
    }),
    disconnect: vi.fn(() => hooks.onDisconnect?.()),
  };
  const callbacks: PrinterCallbacks = {
    onStatus: vi.fn(),
    onMessage: vi.fn(),
    onConnectionChange: vi.fn(),
  };
  const env: PrinterEnvironment = { native: options.native ?? false, keepAwake: vi.fn(async () => {}) };
  const printer = new Printer(callbacks, transport, env);
  return {
    printer,
    env,
    callbacks,
    transport,
    hooks,
    writes,
    failWritesWith: (error: Error) => { writeError = error; },
  };
}

function packetCopies(...packets: Uint8Array[]): number[][] {
  return packets.map((bytes) => Array.from(bytes));
}

afterEach(() => vi.useRealTimers());

describe("Printer Bluetooth", () => {
  it("connects to the transport and reports its name", async () => {
    const { printer, callbacks, transport } = setupPrinter();
    await printer.connect();

    expect(printer.connected).toBe(true);
    expect(printer.hasDevice).toBe(true);
    expect(callbacks.onStatus).toHaveBeenCalledWith("on", "X6 Test Printer");
    expect(callbacks.onConnectionChange).toHaveBeenCalledWith(true);
    expect(transport.connect).toHaveBeenCalledOnce();
  });

  it("handles chooser cancellation without showing an error", async () => {
    const { printer, callbacks, transport } = setupPrinter();
    vi.mocked(transport.connect).mockRejectedValueOnce(new ChooserCancelled());

    await printer.connect();

    expect(callbacks.onMessage).toHaveBeenCalledWith("");
    expect(callbacks.onMessage).not.toHaveBeenCalledWith(expect.any(String), true);
  });

  it("reports the Bluefy guidance when Bluetooth is unavailable", async () => {
    const { printer, callbacks } = setupPrinter({ supported: false });
    await printer.connect();

    expect(callbacks.onMessage).toHaveBeenCalledWith(
      "This browser can't use Bluetooth. On iPhone, open this page in the Bluefy app.",
      true,
    );
  });

  it("prints the golden packet stream with a collapsed blank-row feed", async () => {
    const { printer, writes, callbacks } = setupPrinter();
    await printer.connect();

    const height = 4;
    const bits = new Uint8Array(384 * height);
    bits[0] = 1;
    bits[384 * 3 + 8] = 1;
    await printer.print(bits, height, 384, 4, vi.fn());

    const expected = [
      CMD.getState(),
      CMD.quality200(),
      CMD.energy(ENERGY[4]),
      CMD.applyEnergy(),
      CMD.speed(MOTOR_SPEED),
      CMD.update(),
      CMD.latticeStart(),
      CMD.row(packRow(bits, 0)),
      CMD.feed(2),
      CMD.row(packRow(bits, 3)),
      CMD.feed(90),
      CMD.latticeEnd(),
      CMD.getState(),
    ];
    expect(packetCopies(...writes)).toEqual(packetCopies(...expected));
    expect(callbacks.onMessage).toHaveBeenCalledWith("Printed.");
  });

  it("reports a failed write as a stopped print", async () => {
    const { printer, callbacks, failWritesWith } = setupPrinter();
    await printer.connect();
    failWritesWith(new Error("radio failed"));

    await printer.print(new Uint8Array(384), 1, 384, 1, vi.fn());

    expect(callbacks.onMessage).toHaveBeenCalledWith("Printing stopped: radio failed", true);
  });

  it("pauses packet sending until a resume notification arrives", async () => {
    const { printer, callbacks, writes, hooks } = setupPrinter();
    await printer.connect();
    vi.useFakeTimers();

    const notify = (state: number) => hooks.onNotify?.(Uint8Array.from([0x51, 0x78, 0xae, 0, 0, 0, state]));
    const printing = printer.print(new Uint8Array(384), 1, 384, 1, vi.fn());
    await Promise.resolve();
    await Promise.resolve();
    expect(writes).toHaveLength(1);

    notify(0x10);
    await vi.advanceTimersByTimeAsync(6);
    expect(writes).toHaveLength(1);

    notify(0x00);
    await vi.runAllTimersAsync();
    await printing;

    expect(callbacks.onMessage).toHaveBeenCalledWith("Printed.");
  });

  it("ends a print cleanly when the transport disconnects mid-job", async () => {
    const { printer, callbacks, writes, hooks } = setupPrinter();
    await printer.connect();
    vi.useFakeTimers();
    const printing = printer.print(new Uint8Array(384 * 2), 2, 384, 1, vi.fn());
    await Promise.resolve();
    await Promise.resolve();
    expect(writes).toHaveLength(1);

    hooks.onDisconnect?.();
    await vi.runAllTimersAsync();
    await printing;

    expect(writes).toHaveLength(1);
    expect(printer.connected).toBe(false);
    expect(callbacks.onMessage).not.toHaveBeenCalledWith(expect.stringContaining("Printing stopped"), true);
    expect(callbacks.onStatus).toHaveBeenLastCalledWith("", "Not connected");
  });

  it("on the web, always opens the chooser even when a printer was saved", async () => {
    const { printer, transport } = setupPrinter({ savedName: "X6 Saved" });
    await printer.connect();
    expect(transport.connect).toHaveBeenCalledOnce();
    expect(transport.reconnect).not.toHaveBeenCalled();
  });
});

describe("Printer in the native apps", () => {
  it("reconnects to the saved printer first", async () => {
    const { printer, callbacks, transport } = setupPrinter({ native: true, savedName: "X6 Saved" });
    await printer.connect();
    expect(transport.reconnect).toHaveBeenCalledOnce();
    expect(transport.connect).not.toHaveBeenCalled();
    expect(callbacks.onStatus).toHaveBeenCalledWith("on", "X6 Saved");
  });

  it("scans when no printer was saved", async () => {
    const { printer, transport } = setupPrinter({ native: true });
    await printer.connect();
    expect(transport.connect).toHaveBeenCalledOnce();
    expect(transport.reconnect).not.toHaveBeenCalled();
  });

  it("never shows the Bluefy message", async () => {
    const { printer, callbacks } = setupPrinter({ native: true, supported: false });
    await printer.connect();
    expect(callbacks.onMessage).toHaveBeenCalledWith("Bluetooth isn't available on this device.", true);
    expect(callbacks.onMessage).not.toHaveBeenCalledWith(expect.stringContaining("Bluefy"), expect.anything());
  });

  it("keeps the screen awake during a print and releases it after", async () => {
    const { printer, env } = setupPrinter({ native: true });
    await printer.connect();
    await printer.print(new Uint8Array(384), 1, 384, 1, vi.fn());
    expect(vi.mocked(env.keepAwake).mock.calls).toEqual([[true], [false]]);
  });

  it("releases keep-awake when a print fails", async () => {
    const { printer, env, failWritesWith } = setupPrinter({ native: true });
    await printer.connect();
    failWritesWith(new Error("radio failed"));
    await printer.print(new Uint8Array(384), 1, 384, 1, vi.fn());
    expect(vi.mocked(env.keepAwake)).toHaveBeenLastCalledWith(false);
  });

  it("refuses to print rows wider than the Bluetooth link allows", async () => {
    const { printer, callbacks, writes } = setupPrinter({ native: true, maxWrite: 20 });
    await printer.connect();
    await printer.print(new Uint8Array(384), 1, 384, 1, vi.fn());
    expect(writes).toHaveLength(0);
    expect(callbacks.onMessage).toHaveBeenCalledWith(expect.stringContaining("too wide for this Bluetooth connection (56 bytes per row, 20 allowed)"), true);
  });

  it("prints when the link carries the widest row", async () => {
    const { printer, callbacks } = setupPrinter({ native: true, maxWrite: 182 });
    await printer.connect();
    await printer.print(new Uint8Array(384), 1, 384, 1, vi.fn());
    expect(callbacks.onMessage).toHaveBeenCalledWith("Printed.");
  });
});

describe("Printer status", () => {
  it("doesn't start when the printer reports no paper", async () => {
    const { printer, callbacks, writes } = setupPrinter({ stateReplies: [0x01] });
    await printer.connect();
    await printer.print(new Uint8Array(384), 1, 384, 1, vi.fn());
    expect(packetCopies(...writes)).toEqual(packetCopies(CMD.getState()));
    expect(callbacks.onMessage).toHaveBeenCalledWith("The printer is out of paper.", true);
  });

  it("reports a problem found at the end of the job", async () => {
    const { printer, callbacks } = setupPrinter({ stateReplies: [0x00, 0x04] });
    await printer.connect();
    await printer.print(new Uint8Array(384), 1, 384, 1, vi.fn());
    expect(callbacks.onMessage).toHaveBeenCalledWith("Printing stopped: The printer is too hot. Let it cool down, then print again.", true);
    expect(callbacks.onMessage).not.toHaveBeenCalledWith("Printed.");
  });

  it("ignores busy and pause flags", async () => {
    const { printer, callbacks } = setupPrinter({ stateReplies: [0x80, 0x90] });
    await printer.connect();
    await printer.print(new Uint8Array(384), 1, 384, 1, vi.fn());
    expect(callbacks.onMessage).toHaveBeenCalledWith("Printed.");
  });

  it("lists every reported problem", () => {
    expect(printerProblem(0x0a)).toBe("The printer cover is open. The printer battery is low. Charge it, then print again.");
    expect(printerProblem(0x00)).toBeNull();
  });
});
