"use client";

import { InfoIcon, XIcon } from "lucide-react";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";

// ── Types ──────────────────────────────────────────────────────────────────────

interface Toast {
  id: number;
  message: string;
  icon?: ReactNode;
}

interface ToastContextValue {
  show: (message: string, icon?: ReactNode) => void;
}

// ── Context ────────────────────────────────────────────────────────────────────

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within <ToastProvider>");
  return ctx;
}

// ── Provider ───────────────────────────────────────────────────────────────────

let nextId = 0;

export function ToastProvider({
  children,
  maxToasts = 3,
}: Readonly<{ children: ReactNode; maxToasts?: number }>) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const show = useCallback(
    (message: string, icon?: ReactNode) => {
      const id = nextId++;
      setToasts((prev) => [...prev, { id, message, icon }].slice(-maxToasts));
    },
    [maxToasts],
  );

  const remove = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const value = useMemo(() => ({ show }), [show]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {/* Toast stack — fixed top-center, newest at bottom */}
      <div className="fixed inset-x-0 top-0 z-50 flex flex-col items-center pointer-events-none">
        {toasts.map((toast, index) => (
          <ToastItem
            key={toast.id}
            toast={toast}
            index={index}
            onRemove={() => remove(toast.id)}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

// ── ToastItem ──────────────────────────────────────────────────────────────────

function ToastItem({
  toast,
  index,
  onRemove,
  duration = 2500,
}: Readonly<{
  toast: Toast;
  index: number;
  onRemove: () => void;
  duration?: number;
}>) {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const onRemoveRef = useRef(onRemove);
  onRemoveRef.current = onRemove;

  function dismiss() {
    setExiting(true);
    setTimeout(() => {
      setVisible(false);
      onRemoveRef.current();
    }, 300);
  }

  // Enter animation on mount
  useEffect(() => {
    const raf = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  // Auto-dismiss timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setExiting(true);
      setTimeout(() => {
        setVisible(false);
        onRemoveRef.current();
      }, 300);
    }, duration);
    return () => clearTimeout(timer);
  }, [duration]);

  // Each toast is ~52px tall (py-3 + text + gap), stack with 8px gap
  const topOffset = index * 60;

  return (
    <div
      className={cn(
        "absolute flex items-center gap-2 rounded-lg border px-4 py-3 text-sm shadow-lg backdrop-blur-xl pointer-events-auto",
        "bg-background/80 text-foreground",
        "transition-all duration-300 ease-out",
        visible && !exiting
          ? "opacity-100 translate-y-0 scale-100 blur-0"
          : "opacity-0 -translate-y-2 scale-95 blur-[2px]",
      )}
      style={{ top: `calc(1.5rem + ${topOffset}px)` }}
    >
      {toast.icon ?? (
        <InfoIcon className="size-4 shrink-0 text-muted-foreground" />
      )}
      <span>{toast.message}</span>
      <button
        type="button"
        onClick={dismiss}
        className="ml-2 rounded p-0.5 text-muted-foreground hover:text-foreground transition-colors"
      >
        <XIcon className="size-3.5 cursor-pointer" />
      </button>
    </div>
  );
}
