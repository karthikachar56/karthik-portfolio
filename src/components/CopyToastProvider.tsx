"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";

interface ToastContextValue {
  copyText: (text: string, label?: string) => Promise<void>;
}

const ToastContext = createContext<ToastContextValue>({
  copyText: async () => {},
});

export function useCopyToast() {
  return useContext(ToastContext);
}

export function CopyToastProvider({ children }: { children: React.ReactNode }) {
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMsg) return;
    const timer = setTimeout(() => setToastMsg(null), 2600);
    return () => clearTimeout(timer);
  }, [toastMsg]);

  const copyText = useCallback(async (text: string, label?: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const el = document.createElement("textarea");
        el.value = text;
        el.style.position = "fixed";
        el.style.opacity = "0";
        document.body.appendChild(el);
        el.focus();
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      }
      setToastMsg(`Copied ${label ?? text} to clipboard`);
    } catch {
      setToastMsg("Could not copy to clipboard");
    }
  }, []);

  return (
    <ToastContext.Provider value={{ copyText }}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className={`no-print fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-2xl transition-all duration-300 dark:border-emerald-400/30 dark:bg-slate-800 ${
          toastMsg ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
        <span>{toastMsg}</span>
      </div>
    </ToastContext.Provider>
  );
}
