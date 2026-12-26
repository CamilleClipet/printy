export type TransportHooks = {
  onDisconnect(): void;
  onNotify(bytes: Uint8Array): void;
};

export interface PrinterTransport {
  readonly supported: boolean;
  connect(hooks: TransportHooks): Promise<string>;
  reconnect?(hooks: TransportHooks): Promise<string>;
  lastDeviceName?(): string | null;
  /** Largest single write the link accepts (MTU - 3), or null when unknown. */
  maxWriteBytes?(): number | null;
  write(bytes: Uint8Array): Promise<void>;
  disconnect(): void;
}

export class ChooserCancelled extends Error {
  constructor() {
    super("Printer chooser cancelled");
    this.name = "ChooserCancelled";
  }
}

export type ShareResult = "shared" | "cancelled" | "unsupported";
export type SaveFile = (blob: Blob, name: string) => Promise<void>;
/** What happened after Save: "photos"/"files" = iOS "Save Image" / "Save to Files". */
export type SaveOutcome = "photos" | "files" | "shared" | "downloaded" | "cancelled" | "failed";
export type SaveImage = (blob: Blob, name: string) => Promise<SaveOutcome>;
export type ShareFile = (blob: Blob, name: string) => Promise<ShareResult>;
