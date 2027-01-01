export const uuid16 = (s: string): string => `0000${s.toLowerCase()}-0000-1000-8000-00805f9b34fb`;

export type Darkness = 1 | 2 | 3 | 4 | 5;
export const MAX_DARKNESS = 5;

export type Advertisement = {
  name: string;
  serviceUuids: string[];
  manufacturerData?: Record<string, DataView>;
};

export type PrintJob = { bits: Uint8Array; width: number; height: number; darkness: Darkness };
export type EncodedPacket = { bytes: Uint8Array; progress?: number };

export interface PrinterDriver {
  id: string;
  family: string;
  label: string;
  match(adv: Advertisement): number;
  scan: { namePrefixes: string[]; advertisedServices: string[] };
  gatt: { service: string; write: string; notify: string };
  dpi: number;
  defaultWidthDots: number;
  link: { maxWriteBytes: number; writeDelayMs: number; flowControl: "notify-pause" | "none" };
  maxPacketBytes(widthDots: number): number;
  encode(job: PrintJob): Iterable<EncodedPacket>;
  statusRequest?(): Uint8Array;
  parseNotification(bytes: Uint8Array): { pause?: boolean; state?: number } | null;
  describeProblem(state: number): string | null;
}
