import type { ReactNode } from "react";

/*
 * Server-rendered versions of the scroll-linked effects in ./motion.tsx.
 * They are driven by CSS scroll-driven animations (app/styles.css), so they
 * ship no JavaScript; browsers without support show the finished state.
 */

/**
 * Section heading. It used to fill a gradient in as it scrolled (starting
 * at 25% opacity), which left headings faded grey and pink/blue on cream
 * (audit CMD-02, WCAG contrast). It now renders solid ink text; only
 * decorations animate.
 */
export function RevealText({
  children,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "h2";
}) {
  const Tag = as;
  return <Tag className={`text-ink ${className}`}>{children}</Tag>;
}

/** Block that drifts 20px against the scroll direction. */
export function ScrollFloat({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`scroll-float ${className}`}>{children}</div>;
}

/** Soft colour blobs behind the page that move with page scroll. */
export function ParallaxBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="backdrop-back absolute -top-32 -left-32 h-[42rem] w-[42rem] rounded-full bg-electric/10 blur-3xl" />
      <div className="backdrop-back absolute top-1/3 -right-40 h-[36rem] w-[36rem] rounded-full bg-hot-pink/10 blur-3xl" />
      <div className="backdrop-mid absolute top-2/3 left-1/4 h-[28rem] w-[28rem] rounded-full bg-sun/15 blur-3xl" />
    </div>
  );
}
