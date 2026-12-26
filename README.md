# react-convert-text

Inline text that converts to the next label when you click it. 5 miles, 8 kilometers, 26,400 feet, and back around.

## Use it

```bash
npm install react-convert-text
```

Import the styles once, for example in your root layout:

```tsx
import "react-convert-text/styles.css";
```

```tsx
import { ConvertText } from "react-convert-text";

<p>
  The trail is <ConvertText labels={["5 miles", "8 kilometers", "26,400 feet"]} /> long.
</p>
```

It does not do any math. You write the labels, and it moves between them.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `labels` | `string[]` | required | The labels to move through, in order. Pass at least one. |
| `rowHeight` | `number` | `24` | Height of one row in px. Match it to your line height. |
| `showArrow` | `boolean` | `true` | Shows the arrow above the button. |
| `onLabelChange` | `(label: string) => void` | | Runs after each click with the new label. |

Every other `<button>` prop works too, such as `className`, `disabled` and `aria-label`.

## Styling

The colors come from the text around it, so it works on light and dark pages. Change it with CSS variables:

```css
.convert-text {
  --convert-text-background: #e5e7eb;
  --convert-text-background-hover: #d1d5db;
  --convert-text-radius: 4px;
  --convert-text-duration: 300ms;
  --convert-text-ease: cubic-bezier(0.23, 1, 0.32, 1);
}
```

With reduced motion on, nothing slides or scales. The new label only fades in.

## Work on it

```bash
npm install
npm run build
```

## Credit

Inspired by "Inline Conversion" on [Rauno Freiberg's craft page](https://rauno.me/craft).
