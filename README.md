# react-conversion

Inline text that converts when you click it. 5 miles becomes 8 kilometers, then 26,400 feet, then 5 miles again.

One small React component with no dependencies. You write the labels, and it handles the movement between them.

[See it live](https://conversion.ryancuff.com)

## Install

```bash
npm install react-conversion
```

It needs React 18 or newer.

## Quick start

Import the styles once, for example in your root layout.

```tsx
import "react-conversion/styles.css";
```

Then use it inside a sentence.

```tsx
import { Conversion } from "react-conversion";

export function Trail() {
  return (
    <p>
      The trail is{" "}
      <Conversion labels={["5 miles", "8 kilometers", "26,400 feet"]} /> long.
    </p>
  );
}
```

It does not do any math, so it works for anything you can write more than one way: distances, temperatures, prices, times or languages.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `labels` | `string[]` | required | The labels to move through, in order. Pass at least one. |
| `icon` | `"arrow"`, `"chevron"`, `"none"` or an element | `"arrow"` | What sits above the text. |
| `effect` | `"blur"`, `"slide"` or `"fade"` | `"blur"` | How one label becomes the next. |
| `bold` | `boolean` | `false` | Makes the label bold. |
| `italic` | `boolean` | `false` | Makes the label italic. |
| `rowHeight` | `number` | `24` | Height of one row in px. Match it to your line height. |
| `onLabelChange` | `(label: string) => void` | | Runs after each click with the new label. |

It renders a real `<button>`, so every other button prop works too, such as `className`, `disabled` and `aria-label`.

## Examples

Pick an icon.

```tsx
<Conversion labels={labels} icon="chevron" />
<Conversion labels={labels} icon="none" />
<Conversion labels={labels} icon={<span>✦</span>} />
```

Pick an effect.

```tsx
<Conversion labels={labels} effect="blur" />  // slides out of focus and back in
<Conversion labels={labels} effect="slide" /> // rolls past like a reel
<Conversion labels={labels} effect="fade" />  // fades out and in without moving
```

Use it in bigger text. The font size comes from the text around it, so you only raise the row height.

```tsx
<h1 style={{ fontSize: 32 }}>
  Back in <Conversion labels={["1 hour", "60 minutes"]} rowHeight={44} />
</h1>
```

Know which label is showing.

```tsx
<Conversion labels={labels} onLabelChange={(label) => console.log(label)} />
```

## Styling

The font and colors come from the text around it, so it works on light and dark pages. Use `className` to change the text, for example `className="italic text-blue-600"` with Tailwind. You do not need Tailwind to use the package.

For everything else there are CSS variables.

```css
.conversion {
  --conversion-background: #e5e7eb;
  --conversion-background-hover: #d1d5db;
  --conversion-radius: 0.25em;
  --conversion-duration: 300ms;
  --conversion-ease: cubic-bezier(0.23, 1, 0.32, 1);
  --conversion-slide-ease: cubic-bezier(0.32, 0.72, 0, 1);
}
```

## Accessibility

- It works with the keyboard. Tab to it, then press Enter or Space.
- Screen readers only get the label that is showing.
- With reduced motion on, nothing slides or scales. The new label fades in.

## How it works

The labels sit in a tall strip behind a window that is one row tall. Each click moves the strip up one row.

The index counts up forever and `labels[index % labels.length]` picks the label, so the strip never has to rewind. Only four rows are on the page at a time.

A `ResizeObserver` measures the current label so the button can animate to its width.

## Work on it

```bash
npm install
npm run build   # builds the package into dist
npm run site    # runs the website at localhost:3000
```

The component is in `src`. The website is in `site`, and it imports the component straight from `src`.

To deploy the website on Vercel, import this repo and set the Root Directory to `site`.

## Credit

Inspired by "Inline Conversion" on [Rauno Freiberg's craft page](https://rauno.me/craft). Made by [Ryan Cuff](https://ryancuff.com).

MIT License
