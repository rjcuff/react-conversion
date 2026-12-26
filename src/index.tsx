"use client";

import {
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type MouseEvent,
  type ReactElement,
} from "react";

export type ConversionProps = Omit<
  ComponentPropsWithoutRef<"button">,
  "children" | "type"
> & {
  /** The same value written different ways. Each click shows the next one. */
  labels: readonly string[];
  /** Height of one row in px. Match it to the line height of your text. */
  rowHeight?: number;
  /** What sits above the button. Pass your own element for a custom icon. */
  icon?: "arrow" | "chevron" | "none" | ReactElement;
  /**
   * How one label becomes the next.
   * "blur" slides out of focus and back in, "slide" rolls past like a reel,
   * and "fade" fades out and in without moving.
   */
  effect?: "blur" | "slide" | "fade";
  bold?: boolean;
  italic?: boolean;
  /** Runs after each click with the label that is now showing. */
  onLabelChange?: (label: string) => void;
};

const ICON_PATHS = {
  arrow: "M12 19V5M5 12l7-7 7 7",
  chevron: "M6 15l6-6 6 6",
};

export function Conversion({
  labels,
  rowHeight = 24,
  icon = "arrow",
  effect = "blur",
  bold = false,
  italic = false,
  onLabelChange,
  onClick,
  className = "",
  style,
  ...buttonProps
}: ConversionProps) {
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
      className={`conversion ${className}`.trim()}
      data-effect={effect}
      style={
        {
          "--row-height": `${rowHeight}px`,
          fontWeight: bold ? 700 : undefined,
          fontStyle: italic ? "italic" : undefined,
          ...style,
        } as CSSProperties
      }
      onClick={handleClick}
    >
      {icon !== "none" ? (
        <span className="conversion-icon" aria-hidden="true">
          {typeof icon === "string" ? (
            <svg viewBox="0 0 24 24">
              <path d={ICON_PATHS[icon]} />
            </svg>
          ) : (
            icon
          )}
        </span>
      ) : null}

      {/* The window: one row tall, hides everything outside it. */}
      <span className="conversion-window" style={{ width }}>
        {/* Invisible copy of the label. It gives the window its size. */}
        <span ref={sizerRef} className="conversion-sizer" aria-hidden="true">
          {labelAt(index)}
        </span>

        {/* The strip: moves up one row per click. */}
        <span
          className="conversion-strip"
          style={{ transform: `translateY(${index * -rowHeight}px)` }}
        >
          {rows.map((i) => (
            <span
              key={i}
              className="conversion-row"
              data-active={i === index}
              aria-hidden={i !== index}
              // For a fade, every row sits in the same spot and they cross over.
              style={{ top: (effect === "fade" ? index : i) * rowHeight }}
            >
              {labelAt(i)}
            </span>
          ))}
        </span>
      </span>
    </button>
  );
}
