"use client";

import { Copy } from "lucide-react";
import { useCopyToast } from "./CopyToastProvider";

interface CopyActionProps {
  value: string;
  label?: string;
  buttonText?: string;
  className?: string;
}

export function CopyAction({ value, label, buttonText, className = "" }: CopyActionProps) {
  const { copyText } = useCopyToast();

  return (
    <button
      type="button"
      onClick={() => copyText(value, label)}
      title={`Copy ${label ?? value}`}
      aria-label={`Copy ${label ?? value}`}
      className={className}
    >
      <Copy className="h-3.5 w-3.5" />
      {buttonText ? <span>{buttonText}</span> : null}
    </button>
  );
}
