import { useEffect, useRef, type CSSProperties } from "react";

type ToastProps = {
  message: string;
  error: boolean;
  onDone: () => void;
  duration?: number;
};

export default function Toast({ message, error, onDone, duration = 2_000 }: ToastProps) {
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const timeout = window.setTimeout(() => onDoneRef.current(), duration);
    return () => window.clearTimeout(timeout);
  }, [duration, message]);

  const toastStyle = { "--toast-ms": `${duration}ms` } as CSSProperties;

  return (
    <div className="save-toast-layer" aria-live="polite" aria-atomic="true">
      <div className={`save-toast${error ? " err" : ""}`} role="status" style={toastStyle}>
        <span className="save-toast-icon" aria-hidden="true">
          <svg viewBox="0 0 20 20" focusable="false">
            {error ? <><path d="M10 5.5v5" /><circle cx="10" cy="13.7" r=".35" fill="currentColor" stroke="none" /></> : <path d="m6.2 10.2 2.5 2.5 5.2-5.4" />}
          </svg>
        </span>
        <span>{message}</span>
      </div>
    </div>
  );
}
