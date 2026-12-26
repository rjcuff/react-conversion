/** A big centered box with a caption under it. */
export default function Demo({
  caption,
  children,
}: {
  caption?: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="flex flex-col gap-3">
      <div className="flex min-h-52 items-center justify-center rounded-[2px] bg-surface px-4 text-center text-[1.25rem] leading-10 sm:min-h-64 sm:text-[1.75rem]">
        <p>{children}</p>
      </div>
      {caption ? (
        <figcaption className="text-center text-[0.8125rem] text-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
