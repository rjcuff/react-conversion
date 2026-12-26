import { codeToHtml } from "shiki";

/** Highlighted when the site is built, so no highlighter reaches the browser. */
export default async function Code({ children }: { children: string }) {
  const html = await codeToHtml(children.trim(), {
    lang: "tsx",
    themes: { light: "github-light", dark: "github-dark" },
    defaultColor: false,
  });

  return (
    <div
      className="overflow-x-auto rounded-[2px] bg-surface px-5 py-4 font-mono text-[0.8125rem] leading-[1.7]"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
