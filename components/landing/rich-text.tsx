import Link from "next/link";
import { Fragment } from "react";

/**
 * Renders homepage copy with inline [anchor](/path) links as crawlable
 * <Link>s. Server component. Use `plainText` for structured data, so
 * schema text matches what readers see without the markup.
 */
const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

export function plainText(text: string) {
  return text.replace(LINK, "$1");
}

/** Every internal path linked from a piece of copy, for link checks. */
export function linkedPaths(text: string) {
  return [...text.matchAll(LINK)].map((m) => m[2]);
}

export function RichText({
  text,
  linkClassName = "font-semibold text-ink underline decoration-hot-pink/60 underline-offset-4 hover:text-pink-strong",
}: {
  text: string;
  linkClassName?: string;
}) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    const i = m.index ?? 0;
    if (i > last) parts.push(text.slice(last, i));
    parts.push(
      <Link key={i} href={m[2]} className={linkClassName}>
        {m[1]}
      </Link>,
    );
    last = i + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return (
    <>
      {parts.map((p, i) => (
        <Fragment key={i}>{p}</Fragment>
      ))}
    </>
  );
}
