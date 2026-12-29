import { useEffect, useLayoutEffect, useRef, useState, type ChangeEvent, type FocusEvent } from "react";
import { Printer, type PrinterStatus } from "./printer/bluetooth";
import { convertToBits } from "./render/convert";
import { renderImage } from "./render/renderImage";
import { renderTest } from "./render/renderTest";
import { renderText } from "./render/renderText";
import type { RenderedPrint } from "./render/types";
import { loadSavedImage, saveImage } from "./imageStore";
import { addPadding, SPACING_LABELS, type Spacing } from "./render/padding";
import { MAX_DARKNESS, type Darkness } from "./printer/protocol";
import { isTextInk, TEXT_INK_HINTS, TEXT_INK_LABELS, TEXT_INKS, type TextInk } from "./render/textInk";
import { clampPaperMm, DEFAULT_PAPER_MM, MAX_PAPER_MM, MIN_PAPER_MM, PAPER_PRESETS, printWidthDots } from "./printer/paper";
import { isNativePlatform, saveOrShareImage, type SaveOutcome } from "./platform";
import { registerNativeBackDismiss } from "./platform/native/backDismissRegistry";
import { hideNativeSplash } from "./platform/native/shell";
import { externalLinkTarget, LICENSES_URL, PRIVACY_URL, SUPPORT_URL } from "./platform/links";
import Toast from "./Toast";

type Mode = "text" | "image" | "settings";
type FontOption = '"Helvetica Neue", Arial, sans-serif' | 'Georgia, "Times New Roman", serif' | 'Menlo, "Courier New", monospace';
type Align = "left" | "center" | "right";
const FONT_SIZES = [20, 22, 24, 26, 28, 30] as const;
const LINE_SPACINGS = [1, 1.5, 2] as const;
type LineSpacing = typeof LINE_SPACINGS[number];
const LINE_SPACING_LABELS: Record<LineSpacing, string> = { 1: "Normal", 1.5: "1.5", 2: "Double" };

type Draft = {
  text: string; font: FontOption; size: number; bold: boolean; italic: boolean;
  underline: boolean; strike: boolean; align: Align; rotated: boolean; lineSpacing: LineSpacing;
  topSpace: Spacing; bottomSpace: Spacing; darkness: Darkness; mode: Mode;
};

const DEFAULT_DRAFT: Draft = {
  text: "", font: '"Helvetica Neue", Arial, sans-serif', size: 24, bold: false,
  italic: false, underline: false, strike: false, align: "left", rotated: false, lineSpacing: 1,
  topSpace: "small", bottomSpace: "small", darkness: 4, mode: "text",
};
/** Message shown after saving or sharing. Downloads and cancels need none: the browser or the user already know. */
const SAVE_FEEDBACK: Record<SaveOutcome, { text: string; error: boolean } | null> = {
  photos: { text: "Saved to Photos.", error: false },
  files: { text: "Saved to Files.", error: false },
  shared: { text: "Image shared.", error: false },
  downloaded: null,
  cancelled: null,
  failed: { text: "Couldn't save the image.", error: true },
};

const DRAFT_KEY = "printy-draft-v1";
const PAPER_MM_KEY = "printy-paper-mm";
const TEXT_INK_KEY = "printy-text-ink";

function readTextInk(): TextInk {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(TEXT_INK_KEY) ?? "null");
    return isTextInk(value) ? value : "standard";
  } catch {
    return "standard";
  }
}
const isSpacing = (value: unknown): value is Spacing => value === "small" || value === "medium" || value === "large";
const isFont = (value: unknown): value is FontOption => value === '"Helvetica Neue", Arial, sans-serif' || value === 'Georgia, "Times New Roman", serif' || value === 'Menlo, "Courier New", monospace';

function readDraft(): Draft {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? "null");
    if (!value || typeof value !== "object") return DEFAULT_DRAFT;
    const saved = value as Record<string, unknown>;
    return {
      text: typeof saved.text === "string" ? saved.text : DEFAULT_DRAFT.text,
      font: isFont(saved.font) ? saved.font : DEFAULT_DRAFT.font,
      size: typeof saved.size === "number" && (FONT_SIZES as readonly number[]).includes(saved.size) ? saved.size : DEFAULT_DRAFT.size,
      bold: typeof saved.bold === "boolean" ? saved.bold : DEFAULT_DRAFT.bold,
      italic: typeof saved.italic === "boolean" ? saved.italic : DEFAULT_DRAFT.italic,
      underline: typeof saved.underline === "boolean" ? saved.underline : DEFAULT_DRAFT.underline,
      strike: typeof saved.strike === "boolean" ? saved.strike : DEFAULT_DRAFT.strike,
      align: saved.align === "left" || saved.align === "center" || saved.align === "right" ? saved.align : DEFAULT_DRAFT.align,
      rotated: typeof saved.rotated === "boolean" ? saved.rotated : DEFAULT_DRAFT.rotated,
      lineSpacing: LINE_SPACINGS.includes(saved.lineSpacing as LineSpacing) ? saved.lineSpacing as LineSpacing : DEFAULT_DRAFT.lineSpacing,
      topSpace: isSpacing(saved.topSpace) ? saved.topSpace : DEFAULT_DRAFT.topSpace,
      bottomSpace: isSpacing(saved.bottomSpace) ? saved.bottomSpace : DEFAULT_DRAFT.bottomSpace,
      darkness: typeof saved.darkness === "number" && Number.isInteger(saved.darkness) && saved.darkness >= 1 && saved.darkness <= MAX_DARKNESS ? saved.darkness as Darkness : DEFAULT_DRAFT.darkness,
      mode: saved.mode === "text" || saved.mode === "image" || saved.mode === "settings" ? saved.mode : DEFAULT_DRAFT.mode,
    };
  } catch {
    return DEFAULT_DRAFT;
  }
}

function readPaperMm(): number {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(PAPER_MM_KEY) ?? "null");
    if (typeof value !== "number" || !Number.isFinite(value) || value < MIN_PAPER_MM || value > MAX_PAPER_MM) {
      return DEFAULT_PAPER_MM;
    }
    return clampPaperMm(value);
  } catch {
    return DEFAULT_PAPER_MM;
  }
}

export default function App() {
  const [shareButton] = useState(() => isNativePlatform || (typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)").matches));
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const testCanvasRef = useRef<HTMLCanvasElement>(null);
  const fullCanvasRef = useRef<HTMLCanvasElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);
  const pendingScrollToBottom = useRef(false);
  const draft = useRef<Draft | null>(null);
  if (!draft.current) draft.current = readDraft();
  const initial = draft.current;
  const printerRef = useRef<Printer | null>(null);
  const [mode, setMode] = useState<Mode>(initial.mode);
  const [text, setText] = useState(initial.text);
  const [font, setFont] = useState<FontOption>(initial.font);
  const [size, setSize] = useState(initial.size);
  const [bold, setBold] = useState(initial.bold);
  const [italic, setItalic] = useState(initial.italic);
  const [underline, setUnderline] = useState(initial.underline);
  const [strike, setStrike] = useState(initial.strike);
  const [align, setAlign] = useState<Align>(initial.align);
  const [rotated, setRotated] = useState(initial.rotated);
  const [lineSpacing, setLineSpacing] = useState<LineSpacing>(initial.lineSpacing);
  const [topSpace, setTopSpace] = useState<Spacing>(initial.topSpace);
  const [bottomSpace, setBottomSpace] = useState<Spacing>(initial.bottomSpace);
  const [fullScreen, setFullScreen] = useState(false);
  const [formatOpen, setFormatOpen] = useState(false);
  const [testStripOpen, setTestStripOpen] = useState(false);
  const [darkness, setDarkness] = useState<Darkness>(initial.darkness);
  const [textInk, setTextInk] = useState<TextInk>(readTextInk);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [current, setCurrent] = useState<RenderedPrint | null>(null);
  const [actualSize, setActualSize] = useState<number | null>(null);
  const [connected, setConnected] = useState(false);
  const [status, setStatus] = useState<{ state: PrinterStatus; label: string }>({ state: "", label: "Not connected" });
  const [message, setMessage] = useState("");
  const [messageError, setMessageError] = useState(false);
  const [saveToast, setSaveToast] = useState<{ text: string; error: boolean; id: number } | null>(null);
  const [printing, setPrinting] = useState(false);
  const [paperMm, setPaperMm] = useState(readPaperMm);
  const [customPaper, setCustomPaper] = useState(() => !PAPER_PRESETS.some((preset) => preset === paperMm));
  const [customPaperInput, setCustomPaperInput] = useState(String(paperMm));
  const width = printWidthDots(paperMm);

  useLayoutEffect(() => {
    const textarea = textAreaRef.current;
    if (!textarea) return;
    const resize = () => {
      textarea.style.height = "auto";
      const style = window.getComputedStyle(textarea);
      const lineHeight = Number.parseFloat(style.lineHeight) || Number.parseFloat(style.fontSize) * 1.2;
      const padding = Number.parseFloat(style.paddingTop) + Number.parseFloat(style.paddingBottom);
      const border = Number.parseFloat(style.borderTopWidth) + Number.parseFloat(style.borderBottomWidth);
      const maxHeight = lineHeight * 10 + padding + border;
      const contentHeight = textarea.scrollHeight + border;
      textarea.style.height = `${Math.max(120, Math.min(contentHeight, maxHeight))}px`;
      textarea.style.overflowY = contentHeight > maxHeight ? "auto" : "hidden";
      if (document.activeElement === textarea && document.body.classList.contains("typing")) {
        requestAnimationFrame(() => {
          const visibleBottom = (window.visualViewport ? window.visualViewport.offsetTop + window.visualViewport.height : window.innerHeight) - 12;
          const overflow = textarea.getBoundingClientRect().bottom - visibleBottom;
          if (overflow > 0) window.scrollBy({ top: overflow, behavior: "smooth" });
        });
      }
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [text, font, size, mode]);

  useEffect(() => {
    try { localStorage.setItem(TEXT_INK_KEY, JSON.stringify(textInk)); }
    catch { /* Storage can be unavailable; the in-memory setting still works. */ }
  }, [textInk]);

  useEffect(() => {
    try { localStorage.setItem(PAPER_MM_KEY, JSON.stringify(paperMm)); }
    catch { /* Storage can be unavailable; the in-memory setting still works. */ }
  }, [paperMm]);

  const choosePaperPreset = (value: number) => {
    setCustomPaper(false);
    setCustomPaperInput(String(value));
    setPaperMm(value);
  };
  const chooseCustomPaper = () => {
    setCustomPaper(true);
    setCustomPaperInput(String(paperMm));
  };
  const commitCustomPaper = () => {
    const value = Number(customPaperInput);
    if (!Number.isFinite(value) || customPaperInput.trim() === "") {
      setCustomPaperInput(String(paperMm));
      return;
    }
    const clamped = clampPaperMm(value);
    setPaperMm(clamped);
    setCustomPaperInput(String(clamped));
  };

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ text, font, size, bold, italic, underline, strike, align, rotated, lineSpacing, topSpace, bottomSpace, darkness, mode } satisfies Draft));
    } catch { /* Storage can be unavailable in private browsing; the editor still works. */ }
  }, [text, font, size, bold, italic, underline, strike, align, rotated, lineSpacing, topSpace, bottomSpace, darkness, mode]);

  useEffect(() => {
    if (!fullScreen) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setFullScreen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    // Android back button closes the full-screen preview before anything else.
    const unregister = registerNativeBackDismiss(20, () => { setFullScreen(false); return true; });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      unregister();
    };
  }, [fullScreen]);

  useEffect(() => {
    if (!formatOpen && !testStripOpen) return;
    const close = () => {
      setFormatOpen(false);
      setTestStripOpen(false);
      return true;
    };
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    const unregister = registerNativeBackDismiss(testStripOpen ? 30 : 25, close); // format sheet can sit above the full-screen preview (20)
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      unregister();
    };
  }, [formatOpen, testStripOpen]);

  useEffect(() => hideNativeSplash(), []);

  if (!printerRef.current) {
    printerRef.current = new Printer({
      onStatus: (state, label) => setStatus({ state, label }),
      onMessage: (value, error = false) => { setMessage(value); setMessageError(Boolean(error)); },
      onConnectionChange: setConnected,
    });
  }

  useEffect(() => {
    const textSource = mode === "text"
      ? renderText({ text, size, bold, italic, underline, strike, font, align, rotated, lineSpacing, width, ink: textInk })
      : null;
    setActualSize(textSource?.size ?? null);
    const rawSource = testStripOpen ? renderTest(darkness, width) : mode === "text" ? textSource : mode === "image" ? renderImage(image, width) : null;
    const src = rawSource && !testStripOpen ? addPadding(rawSource, topSpace, bottomSpace) : rawSource;
    const canvas = testStripOpen ? testCanvasRef.current : canvasRef.current;
    if (!src) {
      setCurrent(null);
      if (canvas) canvas.height = 1;
      return;
    }
    const rendered = convertToBits(src);
    setCurrent(rendered);
    if (!canvas) return;
    canvas.width = rendered.width;
    canvas.height = rendered.height;
    const ctx = canvas.getContext("2d")!;
    const out = ctx.createImageData(rendered.width, rendered.height);
    for (let i = 0; i < rendered.bits.length; i++) {
      const v = rendered.bits[i] ? 28 : 255;
      out.data.set([v, v, v, 255], i * 4);
    }
    ctx.putImageData(out, 0, 0);
    const fullCanvas = fullCanvasRef.current;
    if (fullCanvas) {
      fullCanvas.width = rendered.width;
      fullCanvas.height = rendered.height;
      fullCanvas.getContext("2d")?.putImageData(out, 0, 0);
    }
    if (pendingScrollToBottom.current) {
      pendingScrollToBottom.current = false;
      requestAnimationFrame(() => {
        const paper = paperRef.current;
        if (paper) paper.scrollTop = paper.scrollHeight;
      });
    }
  }, [mode, testStripOpen, text, size, bold, italic, underline, strike, font, align, rotated, lineSpacing, darkness, image, topSpace, bottomSpace, width, textInk]);

  useEffect(() => {
    if (!fullScreen) return;
    const fullCanvas = fullCanvasRef.current;
    const preview = testStripOpen ? testCanvasRef.current : canvasRef.current;
    if (!fullCanvas || !preview) return;
    fullCanvas.width = preview.width;
    fullCanvas.height = preview.height;
    fullCanvas.getContext("2d")?.drawImage(preview, 0, 0);
  }, [fullScreen, testStripOpen]);

  useEffect(() => () => {
    if (image?.src.startsWith("blob:")) URL.revokeObjectURL(image.src);
  }, [image]);

  const showImage = (blob: Blob, onLoad?: () => void) => {
    const objectUrl = URL.createObjectURL(blob);
    const loaded = new Image();
    loaded.onload = () => { setImage(loaded); onLoad?.(); };
    loaded.onerror = () => URL.revokeObjectURL(objectUrl);
    loaded.src = objectUrl;
  };

  // Restore the last chosen image (the browser may reload the page when you leave it).
  const restoredImage = useRef(false);
  useEffect(() => {
    if (restoredImage.current) return;
    restoredImage.current = true;
    void loadSavedImage().then((blob) => {
      if (blob) setImage((existing) => { if (!existing) showImage(blob); return existing; });
    });
  }, []);

  const chooseImage = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = ""; // allow picking the same file again after removing it
    if (!file) return;
    showImage(file, () => void saveImage(file));
  };

  const removeImage = () => {
    setImage(null);
    void saveImage(null);
  };

  const updateText = (event: ChangeEvent<HTMLTextAreaElement>) => {
    const nextText = event.target.value;
    const paper = paperRef.current;
    const wasAtBottom = Boolean(paper && paper.scrollHeight - paper.scrollTop - paper.clientHeight < 24);
    pendingScrollToBottom.current = nextText.length > text.length && wasAtBottom && document.activeElement === event.target;
    setText(nextText);
  };

  const scrollToEditor = () => {
    if (mode === "text") document.getElementById("text")?.scrollIntoView({ behavior: "smooth", block: "center" });
    else if (mode === "image") document.getElementById("imagePanel")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const save = () => {
    const canvas = canvasRef.current;
    if (!current || !canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) { setSaveToast((current) => ({ text: "Couldn't create the image.", error: true, id: (current?.id ?? 0) + 1 })); return; }
      const stamp = new Date().toISOString().slice(0, 19).replace(/[-:]/g, "").replace("T", "-");
      void saveOrShareImage(blob, `printy-${stamp}.png`).then((outcome) => {
        const feedback = SAVE_FEEDBACK[outcome];
        if (feedback) setSaveToast((current) => ({ text: feedback.text, error: feedback.error, id: (current?.id ?? 0) + 1 }));
      });
    }, "image/png");
  };

  const connect = () => {
    if (connected && printerRef.current?.hasDevice) printerRef.current.disconnect();
    else void printerRef.current?.connect();
  };

  const print = async () => {
    if (!current || !connected || printing) return;
    setPrinting(true);
    try {
      await printerRef.current?.print(current.bits, current.height, current.width, darkness, (percent) => { setMessage(`Printing… ${percent}%`); setMessageError(false); });
    } finally {
      setPrinting(false);
    }
  };

  return (
    <>
      <main className={`${testStripOpen ? "test-strip-background" : ""}${mode === "settings" ? " settings-mode" : ""}`}>
        <header>
          <div className="title-group">
            <h1>Printy</h1>
            <div className="mode-tabs" role="tablist" aria-label="Mode">
              <button role="tab" aria-selected={mode === "text"} aria-label="Text" title="Text" onClick={() => setMode("text")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6V4h14v2M12 4v16M9 20h6" /></svg></button>
              <button role="tab" aria-selected={mode === "image"} aria-label="Image" title="Image" onClick={() => setMode("image")}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="9.5" r="1.8" /><path d="m21 16-5-5-9 9" /></svg></button>
              <button role="tab" aria-selected={mode === "settings"} aria-label="Settings" title="Settings" onClick={() => setMode("settings")}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" /></svg></button>
            </div>
          </div>
          <div className="status" title={status.label}><span className={`led ${status.state}`} id="led"></span><span id="statusText">{status.label}</span></div>
        </header>

        <div className="paper-preview" hidden={mode === "settings" || testStripOpen}>
          <div className="paper-width-row">
            <button className="paper-width-chip" type="button" aria-label={`Paper width ${paperMm} mm, change in settings`} title="Change paper width" onClick={() => setMode("settings")}>
              <span>{paperMm} mm</span>
            </button>
          </div>
          <div className="slot">
            {mode !== "settings" && !testStripOpen && <button className="preview-expand" aria-label="Full-screen preview" title="Full-screen preview" onClick={() => setFullScreen(true)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H3v5M16 3h5v5M21 16v5h-5M3 16v5h5" /></svg>
            </button>}
            <div className={`paper${mode === "text" || mode === "image" ? " paper-clickable" : ""}`} ref={paperRef} onClick={mode === "text" || mode === "image" ? scrollToEditor : undefined}>
              <canvas className="preview" id="preview" ref={canvasRef} width={width} height="1"></canvas>
              {!current && <div className="empty" id="empty">{mode === "image" ? "Pick an image to see it here." : "Type something to see it here."}</div>}
            </div>
          </div>
        </div>

        <section className="controls">

          <div id="settingsPanel" hidden={mode !== "settings"}>
            <h2 className="settings-title">Printer settings</h2>
            <div className="paper-settings-card">
              <div className="setting-row">
                <div className="row-title">Paper width</div>
                <div className="segments paper-width-segments" role="group" aria-label="Paper width">
                  {PAPER_PRESETS.map((preset) => <button key={preset} type="button" aria-pressed={!customPaper && paperMm === preset} onClick={() => choosePaperPreset(preset)}>{preset} mm</button>)}
                  <button type="button" aria-pressed={customPaper} onClick={chooseCustomPaper}>Custom</button>
                </div>
                <p className="hint">Printable area: {width / 8} mm · {width} dots wide.</p>
                {customPaper && <div className="custom-paper-input"><label htmlFor="customPaperMm">Custom width (mm)</label><input id="customPaperMm" type="number" min={MIN_PAPER_MM} max={MAX_PAPER_MM} step="1" value={customPaperInput} onChange={(event) => setCustomPaperInput(event.target.value)} onBlur={commitCustomPaper} onKeyDown={(event) => { if (event.key === "Enter") { commitCustomPaper(); event.currentTarget.blur(); } }} /></div>}
                <div className="warning">⚠ Match this to the printer’s print head.</div>
              </div>
              <div className="setting-row">
                <div className="row-title">Darkness <small>{darkness} / {MAX_DARKNESS}</small></div>
                <div className="range-line"><span className="small-muted">Light</span><input type="range" min="1" max={MAX_DARKNESS} value={darkness} step="1" aria-label="Darkness" onChange={(event) => setDarkness(Number(event.target.value) as Darkness)} /><span className="small-muted">Dark</span></div>
                <p className="hint">Use a test strip to find a clean, readable result.</p>
              </div>
              <div className="setting-row">
                <div className="row-title">Small text</div>
                <div className="segments ink-segments" role="group" aria-label="Small text ink">{TEXT_INKS.map((ink) => <button key={ink} type="button" aria-pressed={textInk === ink} onClick={() => setTextInk(ink)}>{TEXT_INK_LABELS[ink]}</button>)}</div>
                <p className="hint">{TEXT_INK_HINTS[textInk]} Applies to text only, not photos.</p>
              </div>
            </div>
            <button type="button" className="test-strip-launch" onClick={() => setTestStripOpen(true)}>Print a test strip <span aria-hidden="true">→</span></button>
            <nav className="settings-legal-links" aria-label="About Printy">
              <a href={PRIVACY_URL} target={externalLinkTarget} rel="noopener noreferrer">Privacy</a><span aria-hidden="true">·</span>
              <a href={SUPPORT_URL} target={externalLinkTarget} rel="noopener noreferrer">Support</a><span aria-hidden="true">·</span>
              <a href={LICENSES_URL} target={externalLinkTarget} rel="noopener noreferrer">Licenses</a>
            </nav>
          </div>

          <div id="textPanel" hidden={mode !== "text"}>
            <div className="text-wrap">
              <textarea ref={textAreaRef} id="text" aria-label="Text to print" placeholder="Type something to print…" value={text} onChange={updateText} onFocus={revealTextarea} onBlur={() => document.body.classList.remove("typing")} />
              <div className="clear-text-row">
                {text && <button type="button" className="clear-text" aria-label="Clear all text" title="Clear all text" onClick={() => { if (text.length < 40 || confirm("Clear all text?")) setText(""); }}>Clear</button>}
              </div>
            </div>
          <FormatToolbar font={font} onFont={setFont} bold={bold} italic={italic} underline={underline} strike={strike} align={align} size={size} onSize={setSize} lineSpacing={lineSpacing} onBold={() => setBold(!bold)} onItalic={() => setItalic(!italic)} onUnderline={() => setUnderline(!underline)} onStrike={() => setStrike(!strike)} onAlign={setAlign} onLineSpacing={setLineSpacing} onMore={() => setFormatOpen(true)} />
            {actualSize !== null && actualSize < size && <p className="shrink-hint">Shrunk to {actualSize}px to fit the paper width.</p>}
          </div>

          <div id="imagePanel" hidden={mode !== "image"}>
            <div className="image-actions">
              <label className="file">{image ? "Change photo" : "Choose a photo"}<input type="file" id="file" accept="image/*" onChange={chooseImage} /></label>
              {image && <button type="button" className="btn secondary discard-image" onClick={removeImage}>Remove image</button>}
            </div>
            <div className="image-spacing-controls">
              <SpacingControl label="Top space" value={topSpace} onChange={setTopSpace} />
              <SpacingControl label="Bottom space" value={bottomSpace} onChange={setBottomSpace} />
            </div>
          </div>

        </section>
        <p className={`msg${messageError ? " err" : ""}`} id="msg">{message}</p>
      </main>

      <div className={`bar${testStripOpen ? " test-strip-bar" : ""}`} hidden={mode === "settings" && !testStripOpen}>
        <div className={`bar-inner${testStripOpen ? " no-save" : ""}`}>
          <button className="btn secondary" id="connectBtn" onClick={connect}>{connected ? "Disconnect" : "Connect"}</button>
          <button className="btn primary" id="printBtn" disabled={!connected || !current || printing} onClick={() => void print()}>Print</button>
          {!testStripOpen && <button className={`btn secondary${shareButton ? " share-action" : ""}`} id="saveBtn" aria-label={shareButton ? "Share" : undefined} title={shareButton ? "Share" : undefined} disabled={!current} onClick={save}>{shareButton ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 14V3m0 0 4 4m-4-4L8 7M5 11v9h14v-9" /></svg> : "Save"}</button>}
        </div>
      </div>

      {testStripOpen && <div className="test-strip-screen" role="dialog" aria-modal="true" aria-label="Test strip">
        <div className="preview-dialog-head">
          <span>Test strip</span>
          <button className="close-preview" aria-label="Close test strip" onClick={() => setTestStripOpen(false)}>×</button>
        </div>
        <div className="test-strip-paper"><canvas ref={testCanvasRef} className="test-strip-preview" width={width} height="1" /></div>
        <div className="test-strip-darkness"><label htmlFor="testDarkness">Darkness</label><span>{darkness} / {MAX_DARKNESS}</span><input id="testDarkness" type="range" min="1" max={MAX_DARKNESS} value={darkness} step="1" onChange={(event) => setDarkness(Number(event.target.value) as Darkness)} /></div>
      </div>}

      {formatOpen && <div className="format-overlay" role="dialog" aria-modal="true" aria-label="More text formatting" onClick={(event) => { if (event.target === event.currentTarget) setFormatOpen(false); }}>
        <section className="format-sheet">
          <div className="format-sheet-head"><button className="format-close" type="button" aria-label="Close formatting options" onClick={() => setFormatOpen(false)}>×</button></div>
          <div className="spacing-control rotate-control"><span className="spacing-label">Rotate</span><button type="button" className="format-rotate" aria-label="Rotate text 90 degrees" aria-pressed={rotated} onClick={() => setRotated(!rotated)}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="10" height="10" rx="1.5" /><path d="M19 13V9a3 3 0 0 0-3-3h-4m0 0 2.5-2.5M12 6l2.5 2.5" /></svg></button></div>
          <SpacingControl label="Top space" value={topSpace} onChange={setTopSpace} />
          <SpacingControl label="Bottom space" value={bottomSpace} onChange={setBottomSpace} />
        </section>
      </div>}

      {saveToast && <Toast key={saveToast.id} message={saveToast.text} error={saveToast.error} onDone={() => setSaveToast(null)} />}

      {fullScreen && <div className="preview-overlay" role="dialog" aria-modal="true" aria-label="Full-screen print preview" onClick={(event) => { if (event.target === event.currentTarget) setFullScreen(false); }}>
        <div className="preview-dialog">
          <div className="preview-dialog-head">
            <span>Print preview</span>
            <button className="close-preview" aria-label="Close full-screen preview" onClick={() => setFullScreen(false)}>×</button>
          </div>
          {mode === "text" && <FormatToolbar font={font} onFont={setFont} bold={bold} italic={italic} underline={underline} strike={strike} align={align} size={size} onSize={setSize} lineSpacing={lineSpacing} onBold={() => setBold(!bold)} onItalic={() => setItalic(!italic)} onUnderline={() => setUnderline(!underline)} onStrike={() => setStrike(!strike)} onAlign={setAlign} onLineSpacing={setLineSpacing} onMore={() => setFormatOpen(true)} />}
          <div className="full-paper">{current ? <canvas ref={fullCanvasRef} className="full-preview" width={current.width} height="1" /> : <p className="empty">Nothing to preview yet.</p>}</div>
        </div>
      </div>}
    </>
  );
}

function FormatToolbar({ font, onFont, size, onSize, bold, italic, underline, strike, align, lineSpacing, onBold, onItalic, onUnderline, onStrike, onAlign, onLineSpacing, onMore }: {
  font: FontOption; onFont: (font: FontOption) => void;
  size: number; onSize: (size: number) => void;
  bold: boolean; italic: boolean; underline: boolean; strike: boolean; align: Align; lineSpacing: LineSpacing;
  onBold: () => void; onItalic: () => void; onUnderline: () => void; onStrike: () => void;
  onAlign: (align: Align) => void; onLineSpacing: (spacing: LineSpacing) => void;
  onMore: () => void;
}) {
  const [openMenu, setOpenMenu] = useState<"font" | "size" | "align" | "spacing" | null>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!openMenu) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!toolbarRef.current?.contains(event.target as Node)) setOpenMenu(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        setOpenMenu(null);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    const unregister = registerNativeBackDismiss(10, () => { setOpenMenu(null); return true; });
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      unregister();
    };
  }, [openMenu]);

  const alignIcon = <svg viewBox="0 0 24 24" aria-hidden="true"><path d={align === "left" ? "M4 6h16M4 10h10M4 14h16M4 18h10" : align === "center" ? "M4 6h16M7 10h10M4 14h16M7 18h10" : "M4 6h16M10 10h10M4 14h16M10 18h10"} /></svg>;
  const toggle = (menu: "font" | "size" | "align" | "spacing") => setOpenMenu((current) => current === menu ? null : menu);

  return <div className="toolbar" role="toolbar" aria-label="Text formatting" ref={toolbarRef}>
    <div className="toolbar-menu-wrap font-menu-wrap">
      <button type="button" className="toolbar-menu-trigger font-trigger" aria-label="Font" title="Font" aria-haspopup="menu" aria-expanded={openMenu === "font"} onClick={() => toggle("font")}>Aa<svg className="caret" viewBox="0 0 12 12" aria-hidden="true"><path d="m2 4 4 4 4-4" /></svg></button>
      {openMenu === "font" && <div className="toolbar-popover font-popover" role="menu" aria-label="Font">
        {([{ label: "Sans", value: '"Helvetica Neue", Arial, sans-serif' }, { label: "Serif", value: 'Georgia, "Times New Roman", serif' }, { label: "Mono", value: 'Menlo, "Courier New", monospace' }] as { label: string; value: FontOption }[]).map((option) => <button key={option.label} type="button" role="menuitemradio" aria-checked={font === option.value} onClick={() => { onFont(option.value); setOpenMenu(null); }}><span style={{ fontFamily: option.value }}>Aa</span><span>{option.label}</span>{font === option.value && <span className="menu-check" aria-hidden="true">✓</span>}</button>)}
      </div>}
    </div>
    <div className="toolbar-menu-wrap">
      <button type="button" className="toolbar-menu-trigger size-trigger" aria-label={`Font size ${size}`} title="Font size" aria-haspopup="menu" aria-expanded={openMenu === "size"} onClick={() => toggle("size")}><span className="size-value">{size}</span><svg className="caret" viewBox="0 0 12 12" aria-hidden="true"><path d="m2 4 4 4 4-4" /></svg></button>
      {openMenu === "size" && <div className="toolbar-popover size-popover" role="menu" aria-label="Font size">{FONT_SIZES.map((option) => <button key={option} type="button" role="menuitemradio" aria-checked={size === option} onClick={() => { onSize(option); setOpenMenu(null); }}><span>{option}</span>{size === option && <span className="menu-check" aria-hidden="true">✓</span>}</button>)}</div>}
    </div>
    <span className="toolbar-divider" aria-hidden="true" />
    <button type="button" aria-label="Bold" aria-pressed={bold} onClick={onBold}><strong>B</strong></button>
    <button type="button" aria-label="Italic" aria-pressed={italic} onClick={onItalic}><em>I</em></button>
    <button type="button" aria-label="Underline" aria-pressed={underline} onClick={onUnderline}><u>U</u></button>
    <button type="button" aria-label="Strikethrough" aria-pressed={strike} onClick={onStrike}><s>S</s></button>
    <span className="toolbar-divider" aria-hidden="true" />
    <div className="toolbar-menu-wrap">
      <button type="button" className="toolbar-menu-trigger" aria-label={`Alignment: ${align}`} aria-haspopup="menu" aria-expanded={openMenu === "align"} onClick={() => toggle("align")}>{alignIcon}<svg className="caret" viewBox="0 0 12 12" aria-hidden="true"><path d="m2 4 4 4 4-4" /></svg></button>
      {openMenu === "align" && <div className="toolbar-popover align-popover" role="menu" aria-label="Text alignment">{(["left", "center", "right"] as Align[]).map((option) => <button key={option} type="button" role="menuitemradio" aria-checked={align === option} onClick={() => { onAlign(option); setOpenMenu(null); }}><AlignIcon align={option} /><span>{option[0].toUpperCase() + option.slice(1)}</span>{align === option && <span className="menu-check" aria-hidden="true">✓</span>}</button>)}</div>}
    </div>
    <div className="toolbar-menu-wrap spacing-menu-wrap">
      <button type="button" className="toolbar-menu-trigger" aria-label={`Line spacing: ${LINE_SPACING_LABELS[lineSpacing]}`} aria-haspopup="menu" aria-expanded={openMenu === "spacing"} onClick={() => toggle("spacing")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5h12M8 12h12M8 19h12M4 8V4m0 0L2 6m2-2 2 2m-2 8v8m0 0-2-2m2 2 2-2" /></svg><svg className="caret" viewBox="0 0 12 12" aria-hidden="true"><path d="m2 4 4 4 4-4" /></svg></button>
      {openMenu === "spacing" && <div className="toolbar-popover spacing-popover" role="menu" aria-label="Line spacing">{LINE_SPACINGS.map((option) => <button key={option} type="button" role="menuitemradio" aria-checked={lineSpacing === option} onClick={() => { onLineSpacing(option); setOpenMenu(null); }}><span>{LINE_SPACING_LABELS[option]}</span>{lineSpacing === option && <span className="menu-check" aria-hidden="true">✓</span>}</button>)}</div>}
    </div>
    <button type="button" className="toolbar-more" aria-label="More formatting options" title="More" onClick={onMore}>⋯</button>
  </div>;
}

function AlignIcon({ align }: { align: Align }) {
  const d = align === "left" ? "M4 6h16M4 10h10M4 14h16M4 18h10" : align === "center" ? "M4 6h16M7 10h10M4 14h16M7 18h10" : "M4 6h16M10 10h10M4 14h16M10 18h10";
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;
}

function SpacingControl({ label, value, onChange }: { label: string; value: Spacing; onChange: (value: Spacing) => void }) {
  return <div className="spacing-control"><span className="spacing-label">{label}</span><div className="segments" role="group" aria-label={`${label} blank space`}>{(Object.keys(SPACING_LABELS) as Spacing[]).map((spacing) => <button key={spacing} type="button" aria-label={`${label} ${SPACING_LABELS[spacing].toLowerCase()} blank space`} aria-pressed={value === spacing} onClick={() => onChange(spacing)}>{spacing === "medium" ? "Med" : SPACING_LABELS[spacing]}</button>)}</div></div>;
}

// iOS doesn't shrink the layout viewport for the keyboard, so scroll the
// textarea into the *visible* area once the keyboard has opened.
function revealTextarea(event: FocusEvent<HTMLTextAreaElement>) {
  const el = event.currentTarget;
  // Hide the action bar and give the page room below so it can actually scroll
  // the textarea above the keyboard (the page was already at its max scroll).
  document.body.classList.add("typing");
  const reveal = () => {
    const vv = window.visualViewport;
    const visibleTop = (vv?.offsetTop ?? 0) + 12;
    void visibleTop;
    let visibleBottom = (vv ? vv.offsetTop + vv.height : window.innerHeight) - 12;
    const barTop = document.querySelector(".bar")?.getBoundingClientRect().top;
    if (barTop !== undefined && barTop < visibleBottom) visibleBottom = barTop - 12; // bar visible above keyboard
    const rect = el.getBoundingClientRect();
    void rect;
    // Align the textarea's bottom with the bottom of the visible area (scrolling
    // back up if iOS overshot), but never push its top out of view.
    // const delta = Math.min(rect.bottom - visibleBottom, rect.top - visibleTop);
    const delta = 50;
    if (Math.abs(delta) > 4) window.scrollBy({ top: delta, behavior: "smooth" });
  };
  // iOS keeps adjusting the scroll while the keyboard animates in, so correct
  // once the viewport has resized and again after the animation settles.
  const vv = window.visualViewport;
  const onResize = () => requestAnimationFrame(reveal);
  vv?.addEventListener("resize", onResize, { once: true });
  window.setTimeout(reveal, 300);
}
