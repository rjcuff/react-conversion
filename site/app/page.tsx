import { Conversion } from "react-conversion";

import Code from "@/components/code";
import CopyInstall from "@/components/copy-install";
import Demo from "@/components/demo";
import Playground from "@/components/playground";
import ThemeToggle from "@/components/theme-toggle";

const PROPS = [
  ["labels", "The text to move through, in order. This is the only one you need."],
  ["icon", "What sits above the text. Use arrow, chevron, none or your own element."],
  ["effect", "How the text changes. Blur goes out of focus and back, slide rolls past like a reel, and fade stays in place."],
  ["bold", "Makes the text bold."],
  ["italic", "Makes the text italic."],
  ["rowHeight", "The height of one row in pixels. It starts at 24, so raise it for bigger text."],
  ["onLabelChange", "Runs after each click and gives you the new label."],
];

const linkClass =
  "rounded-sm underline decoration-muted decoration-1 underline-offset-[3px] transition-colors duration-150 hover:text-muted";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-5">
      <h2 className="font-serif text-[1.125rem] font-semibold tracking-[-0.01em]">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-[38rem] flex-col gap-14 px-6 pt-16 pb-24 sm:pt-24">
      <header className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h1 className="text-[1rem] font-medium tracking-[-0.015em]">
            Conversion
          </h1>
          <ThemeToggle />
        </div>
        <p className="text-pretty">
          Conversion is a small React component for text that can be said more
          than one way. Click it and the next version slides in, right inside
          the sentence.
        </p>
        <Demo caption="Click the distance.">
          The trail is{" "}
          <Conversion
            labels={["5 miles", "8 kilometers", "26,400 feet"]}
            rowHeight={40}
          />{" "}
          long.
        </Demo>
      </header>

      <Section title="Getting started">
        <CopyInstall />
        <p>Import the styles once, then use it in any sentence.</p>
        <Code>{`
import { Conversion } from "react-conversion";
import "react-conversion/styles.css";

<p>
  The trail is{" "}
  <Conversion labels={["5 miles", "8 kilometers"]} /> long.
</p>
`}</Code>
        <p className="text-pretty">
          It does not do any math. You write the labels, so it works for
          distances, prices, times or anything else.
        </p>
      </Section>

      <Section title="Try it">
        <p>Change the icon, the effect and the text. Each effect plays when you pick it.</p>
        <Playground />
      </Section>

      <Section title="Use it anywhere">
        <p className="text-pretty">
          The font, size and color come from the text around it. It fits in a
          paragraph like this one, where it might be{" "}
          <Conversion labels={["72°F", "22°C", "295 K"]} icon="none" effect="fade" />{" "}
          outside and lunch costs{" "}
          <Conversion labels={["twelve dollars", "$12"]} icon="none" />{" "}
          today.
        </p>
        <Demo caption="A chevron with a fade.">
          Say{" "}
          <Conversion
            labels={["hello", "hola", "bonjour", "ciao"]}
            rowHeight={40}
            icon="chevron"
            effect="fade"
          />
        </Demo>
      </Section>

      <Section title="Props">
        <dl className="divide-y divide-border border-y border-border">
          {PROPS.map(([name, description]) => (
            <div key={name} className="flex flex-col gap-x-6 gap-y-1 py-3 sm:flex-row sm:items-baseline">
              <dt className="w-32 shrink-0">
                <code>{name}</code>
              </dt>
              <dd className="text-muted">{description}</dd>
            </div>
          ))}
        </dl>
        <p className="text-pretty">
          It is a real button, so every other button prop works too, including{" "}
          <code>className</code> and <code>disabled</code>.
        </p>
      </Section>

      <Section title="How it works">
        <p className="text-pretty">
          The labels sit in a tall strip behind a window that is one row tall.
          Each click moves the strip up by one row. The count never resets, so
          the strip never slides backward, even after the last label.
        </p>
        <p className="text-pretty">
          An invisible copy of the current label is measured so the button can
          grow or shrink to fit. It works with the keyboard, and with reduced
          motion on nothing slides.
        </p>
        <p>
          I wrote more about{" "}
          <a href="https://ryancuff.com/posts/building-conversion" className={linkClass}>
            how I built it
          </a>{" "}
          on my blog.
        </p>
      </Section>

      <footer className="flex flex-col gap-1 text-[0.875rem] text-muted">
        <p>
          Made by{" "}
          <a href="https://ryancuff.com" className={linkClass}>
            Ryan Cuff
          </a>
          . The code is on{" "}
          <a href="https://github.com/rjcuff/react-conversion" className={linkClass}>
            GitHub
          </a>
          .
        </p>
        <p>
          Inspired by Inline Conversion on{" "}
          <a href="https://rauno.me/craft" className={linkClass}>
            Rauno Freiberg&apos;s craft page
          </a>
          .
        </p>
      </footer>
    </main>
  );
}
