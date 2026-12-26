"use client";

import { useEffect, useState } from "react";

const COMMAND = "npm install react-conversion";

export default function CopyInstall() {
  const [copied, setCopied] = useState(false);

  // Go back to "Copy" after a moment.
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(COMMAND);
      setCopied(true);
    } catch {
      // The browser said no. The command is still there to select.
    }
  }

  return (
    <div className="flex items-center justify-between gap-4 rounded-[2px] bg-surface py-2 pr-2 pl-5">
      <code className="overflow-x-auto bg-transparent! p-0! text-[0.8125rem]! whitespace-nowrap">
        {COMMAND}
      </code>
      <button
        type="button"
        onClick={copy}
        className="min-w-16 cursor-pointer rounded-[2px] px-2 py-1.5 text-[0.8125rem] text-muted transition-[color,scale] duration-150 hover:text-ink active:scale-[0.97] motion-reduce:active:scale-100 pointer-coarse:py-3"
      >
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}
