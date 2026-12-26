"use client";

import {
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type MouseEvent,
} from "react";

export type ConvertTextProps = Omit<
  ComponentPropsWithoutRef<"button">,
  "children" | "type"
> & {
  /** The same value written different ways. Each click shows the next one. */
  labels: readonly string[];
  /** Height of one row in px. Match it to the line height of your text. */
  rowHeight?: number;
  /** Show the small arrow above the button. */
  showArrow?: boolean;
  /** Runs after each click with the label that is now showing. */
  onLabelChange?: (label: string) => void;
};

export function ConvertText({
  labels,
  rowHeight = 24,
  showArrow = true,
  onLabelChange,
  onClick,
  className = "",
  style,
  ...buttonProps
}: ConvertTextProps) {
  // Counts up forever. It never resets, so the strip never slides backward.
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState<number>();
  const sizerRef = useRef<HTMLSpanElement>(null);

  // 0, 1, 2, 3, 4... becomes 0, 1, 2, 0, 1... when there are three labels.
  const labelAt = (i: number) => labels[i % labels.length];

  // Follow the width of the current label. contentRect ignores transforms, so
  // the number is right even while the button is scaled down by a press.
  useEffect(() => {
    const sizer = sizerRef.current;
    if (!sizer) return;

    const observer = new ResizeObserver(([entry]) => {
      setWidth(entry.contentRect.width);
    });
    observer.observe(sizer);
    return () => observer.disconnect();
  }, []);

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    onClick?.(event);
    if (event.defaultPrevented) return;

    setIndex(index + 1);
    onLabelChange?.(labelAt(index + 1));
  }

  // Only four rows exist at a time: two that are leaving, the current one, and
  // the next one, which has to be there already so it can fade in.
  const rows = [index - 2, index - 1, index, index + 1].filter((i) => i >= 0);

  return (
    <button
      {...buttonProps}
      type="button"
      className={`convert-text ${className}`.trim()}
      style={{ "--row-height": `${rowHeight}px`, ...style } as CSSProperties}
      onClick={handleClick}
    >
      {showArrow ? (
        <svg className="convert-text-arrow" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 19V5" />
          <path d="m5 12 7-7 7 7" />
        </svg>
      ) : null}

      {/* The window: one row tall, hides everything outside it. */}
      <span className="convert-text-window" style={{ width }}>
        {/* Invisible copy of the label. It gives the window its size. */}
        <span ref={sizerRef} className="convert-text-sizer" aria-hidden="true">
          {labelAt(index)}
        </span>

        {/* The strip: moves up one row per click. */}
        <span
          className="convert-text-strip"
          style={{ transform: `translateY(${index * -rowHeight}px)` }}
        >
          {rows.map((i) => (
            <span
              key={i}
              className="convert-text-row"
              data-active={i === index}
              aria-hidden={i !== index}
              style={{ top: i * rowHeight }}
            >
              {labelAt(i)}
            </span>
          ))}
        </span>
      </span>
    </button>
  );
}
