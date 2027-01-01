// Cat printer family: service AE30, write AE01, notify AE02.
import { uuid16, type Advertisement, type Darkness, type PrinterDriver } from "../driver";
import { DEFAULT_PAPER_MM, printWidthDots, WIDTH } from "../paper";

export { WIDTH } from "../paper";

export const uuid = uuid16;
export const SERVICE_ADV = uuid("af30");
export const SERVICE = uuid("ae30");
export const TX = uuid("ae01");
export const RX = uuid("ae02");

const CRC_TABLE = (() => {
  const t = new Uint8Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) c = (c & 0x80) ? ((c << 1) ^ 0x07) & 0xff : (c << 1) & 0xff;
    t[i] = c;
  }
  return t;
})();

export const crc8 = (data: Iterable<number>): number => {
  let c = 0;
  for (const b of data) c = CRC_TABLE[(c ^ b) & 0xff];
  return c;
};

// Packet: 51 78 CMD 00 LEN_LO LEN_HI DATA... CRC8(DATA) FF
export function packet(cmd: number, input: ArrayLike<number>): Uint8Array<ArrayBuffer> {
  const data = Uint8Array.from(input);
  const p = new Uint8Array(8 + data.length);
  p.set([0x51, 0x78, cmd, 0x00, data.length & 0xff, data.length >> 8]);
  p.set(data, 6);
  p[6 + data.length] = crc8(data);
  p[7 + data.length] = 0xff;
  return p;
}

export const CMD = {
  getState: () => packet(0xa3, [0x00]),
  quality200: () => packet(0xa4, [0x32]),
  energy: (v: number) => packet(0xaf, [v & 0xff, (v >> 8) & 0xff]),
  applyEnergy: () => packet(0xbe, [0x01]),
  update: () => packet(0xa9, [0x00]),
  latticeStart: () => packet(0xa6, [0xaa, 0x55, 0x17, 0x38, 0x44, 0x5f, 0x5f, 0x5f, 0x44, 0x38, 0x2c]),
  latticeEnd: () => packet(0xa6, [0xaa, 0x55, 0x17, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x17]),
  row: (bits: ArrayLike<number>) => packet(0xa2, bits),
  feed: (n: number) => packet(0xa1, [n & 0xff, (n >> 8) & 0xff]),
  speed: (v: number) => packet(0xbd, [v & 0xff]),
};

// Darkness 1–5. The printer slows its motor by itself for higher values.
export type { Darkness } from "../driver";
export const ENERGY: Record<Darkness, number> = { 1: 4000, 2: 6500, 3: 9000, 4: 12000, 5: 15000 };
export const MOTOR_SPEED = 4;

// Pack one row into bytes. These printers read bits LSB-first.
export function packRow(bits: Uint8Array, y: number, width = WIDTH): Uint8Array<ArrayBuffer> {
  const out = new Uint8Array(width / 8);
  const off = y * width;
  for (let x = 0; x < width; x++) if (bits[off + x]) out[x >> 3] |= 1 << (x & 7);
  return out;
}

const STATE_PROBLEMS: [flag: number, message: string][] = [
  [1 << 0, "The printer is out of paper."],
  [1 << 1, "The printer cover is open."],
  [1 << 2, "The printer is too hot. Let it cool down, then print again."],
  [1 << 3, "The printer battery is low. Charge it, then print again."],
];

export function describeTinyProblem(state: number): string | null {
  const messages = STATE_PROBLEMS.filter(([flag]) => state & flag).map(([, message]) => message);
  return messages.length ? messages.join(" ") : null;
}

export const tinyDriver: PrinterDriver = {
  id: "tiny",
  family: "tiny",
  label: "X6",
  match(adv: Advertisement) {
    const nameMatch = adv.name.startsWith("X6");
    const serviceMatch = adv.serviceUuids.includes(SERVICE_ADV);
    return nameMatch && serviceMatch ? 1 : nameMatch ? 0.9 : serviceMatch ? 0.5 : 0;
  },
  scan: { namePrefixes: ["X6"], advertisedServices: [SERVICE_ADV] },
  gatt: { service: SERVICE, write: TX, notify: RX },
  dpi: 203,
  defaultWidthDots: printWidthDots(DEFAULT_PAPER_MM),
  link: { maxWriteBytes: 512, writeDelayMs: 6, flowControl: "notify-pause" },
  maxPacketBytes: (widthDots) => widthDots / 8 + 8,
  *encode(job) {
    const packetWithProgress = (bytes: Uint8Array, y: number) => ({
      bytes,
      ...(y % 40 === 0 ? { progress: Math.round((y / job.height) * 100) } : {}),
    });
    yield { bytes: CMD.quality200() };
    yield { bytes: CMD.energy(ENERGY[job.darkness]) };
    yield { bytes: CMD.applyEnergy() };
    yield { bytes: CMD.speed(MOTOR_SPEED) };
    yield { bytes: CMD.update() };
    yield { bytes: CMD.latticeStart() };
    for (let y = 0; y < job.height; y++) {
      const row = packRow(job.bits, y, job.width);
      if (row.every((b) => b === 0)) {
        let n = 1;
        while (y + n < job.height && packRow(job.bits, y + n, job.width).every((b) => b === 0)) n++;
        const feed = CMD.feed(n);
        y += n - 1;
        yield packetWithProgress(feed, y);
      } else {
        yield packetWithProgress(CMD.row(row), y);
      }
    }
    yield { bytes: CMD.feed(90) };
    yield { bytes: CMD.latticeEnd() };
  },
  statusRequest: () => CMD.getState(),
  parseNotification(bytes) {
    if (bytes[0] !== 0x51 || bytes[1] !== 0x78) return null;
    if (bytes[2] === 0xae) return { pause: bytes[6] === 0x10 };
    if (bytes[2] === 0xa3 && bytes.length > 6) return { state: bytes[6] };
    return null;
  },
  describeProblem: describeTinyProblem,
};
