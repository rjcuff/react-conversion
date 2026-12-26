"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Conversion } from "react-conversion";

import Demo from "./demo";

const ICONS = ["arrow", "chevron", "custom", "none"] as const;
const EFFECTS = ["blur", "slide", "fade"] as const;

// Every option is 64px wide, so the highlight can move by index * 100%.
const optionClass =
  "relative w-16 cursor-pointer rounded-[2px] py-1 pointer-coarse:py-3 text-center text-[0.8125rem] text-muted transition-[color,scale] duration-150 ease-out hover:text-ink active:scale-[0.96] aria-pressed:text-ink motion-reduce:active:scale-100";

const glide =
  "duration-250 ease-[cubic-bezier(0.32,0.72,0,1)]";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={label} className="flex items-center">
      <span className="w-14 text-[0.8125rem] text-muted">{label}</span>
      {children}
    </div>
  );
}

/** Pick one. The highlight glides to the option you click. */
function Tabs<T extends string>({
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
    <Row label={label}>
      <div className="relative flex">
        <span
          aria-hidden="true"
          className={`absolute inset-y-0 left-0 w-16 rounded-[2px] bg-surface transition-transform motion-reduce:transition-none ${glide}`}
          style={{ transform: `translateX(${options.indexOf(value) * 100}%)` }}
        />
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
    </Row>
  );
}

/** On or off. The highlight grows in behind the word. */
function Toggle({
  label,
  on,
  onChange,
}: {
  label: string;
  on: boolean;
  onChange: (on: boolean) => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => onChange(!on)}
      className={optionClass}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-0 rounded-[2px] bg-surface transition-[opacity,scale] motion-reduce:transition-opacity ${glide} ${
          on ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
      />
      <span className="relative">{label}</span>
    </button>
  );
}

/** One line of code that opens when its prop is used and closes when it isn't. */
function PropLine({ show, children }: { show: boolean; children: string }) {
  return (
    <span
      className={`grid transition-[grid-template-rows,opacity,visibility] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-[opacity,visibility] ${
        show
          ? "visible grid-rows-[1fr] opacity-100 duration-250"
          : "invisible grid-rows-[0fr] opacity-0 duration-150"
      }`}
    >
      <span className="overflow-hidden">{`  ${children}`}</span>
    </span>
  );
}

export default function Playground() {
  const [icon, setIcon] = useState<(typeof ICONS)[number]>("arrow");
  const [effect, setEffect] = useState<(typeof EFFECTS)[number]>("blur");
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);
  const demoRef = useRef<HTMLDivElement>(null);

  // Switch the effect first, then click the demo so you see it right away.
  function playEffect(next: (typeof EFFECTS)[number]) {
    flushSync(() => setEffect(next));
    demoRef.current?.querySelector("button")?.click();
  }

  return (
    <div className="flex flex-col gap-4">
      <div ref={demoRef}>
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
      </div>

      <div className="flex flex-col gap-1.5">
        <Tabs label="Icon" options={ICONS} value={icon} onChange={setIcon} />
        <Tabs label="Effect" options={EFFECTS} value={effect} onChange={playEffect} />
        <Row label="Text">
          <Toggle label="bold" on={bold} onChange={setBold} />
          <Toggle label="italic" on={italic} onChange={setItalic} />
        </Row>
      </div>

      {/* Only the props that are different from the defaults are open. The box is
          tall enough for all of them, so the page below never moves. */}
      <pre className="min-h-48 overflow-x-auto rounded-[2px] bg-surface px-5 py-4 font-mono text-[0.8125rem] leading-[1.7]">
        <span className="block">{"<Conversion"}</span>
        <PropLine show>{"labels={labels}"}</PropLine>
        <PropLine show={icon !== "arrow"}>
          {icon === "custom" ? "icon={<span>✦</span>}" : `icon="${icon}"`}
        </PropLine>
        <PropLine show={effect !== "blur"}>{`effect="${effect}"`}</PropLine>
        <PropLine show={bold}>bold</PropLine>
        <PropLine show={italic}>italic</PropLine>
        <span className="block">{"/>"}</span>
      </pre>
    </div>
  );
}
