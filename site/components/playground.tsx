"use client";

import { useState } from "react";
import { Conversion } from "react-conversion";

import Demo from "./demo";

const ICONS = ["arrow", "chevron", "custom", "none"] as const;
const EFFECTS = ["blur", "slide", "fade"] as const;

const optionClass =
  "cursor-pointer rounded-[2px] px-2.5 py-1 text-[0.8125rem] text-muted transition-colors duration-150 hover:text-ink aria-pressed:bg-surface aria-pressed:text-ink";

function Options<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (option: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex items-center gap-1">
      <span className="w-14 text-[0.8125rem] text-muted">{label}</span>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === value}
          onClick={() => onChange(option)}
          className={optionClass}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default function Playground() {
  const [icon, setIcon] = useState<(typeof ICONS)[number]>("arrow");
  const [effect, setEffect] = useState<(typeof EFFECTS)[number]>("blur");
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);

  // Only show the props that are different from the defaults.
  const props = [
    "labels={labels}",
    icon === "custom" && "icon={<span>✦</span>}",
    icon !== "custom" && icon !== "arrow" && `icon="${icon}"`,
    effect !== "blur" && `effect="${effect}"`,
    bold && "bold",
    italic && "italic",
  ].filter(Boolean);

  return (
    <div className="flex flex-col gap-4">
      <Demo>
        Back in{" "}
        <Conversion
          labels={["1 hour", "60 minutes", "3,600 seconds"]}
          rowHeight={40}
          icon={icon === "custom" ? <span>✦</span> : icon}
          effect={effect}
          bold={bold}
          italic={italic}
        />
      </Demo>

      <div className="flex flex-col gap-1.5">
        <Options label="Icon" options={ICONS} value={icon} onChange={setIcon} />
        <Options label="Effect" options={EFFECTS} value={effect} onChange={setEffect} />
        <div role="group" aria-label="Text" className="flex items-center gap-1">
          <span className="w-14 text-[0.8125rem] text-muted">Text</span>
          <button
            type="button"
            aria-pressed={bold}
            onClick={() => setBold(!bold)}
            className={optionClass}
          >
            bold
          </button>
          <button
            type="button"
            aria-pressed={italic}
            onClick={() => setItalic(!italic)}
            className={optionClass}
          >
            italic
          </button>
        </div>
      </div>

      <pre className="overflow-x-auto rounded-[2px] bg-surface px-5 py-4 font-mono text-[0.8125rem] leading-[1.7]">
        {`<Conversion\n  ${props.join("\n  ")}\n/>`}
      </pre>
    </div>
  );
}
