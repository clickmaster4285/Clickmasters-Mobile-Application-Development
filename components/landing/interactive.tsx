"use client";

/**
 * Small, framer-motion-free client islands for the homepage. The sections
 * themselves are server components; only these pieces ship JavaScript.
 */

import {
  useEffect,
  useRef,
  type AnchorHTMLAttributes,
  type ReactNode,
} from "react";

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Reveals `[data-reveal]` elements as they scroll into view (CSS in
 * app/styles.css). Elements already on screen when this runs are left
 * alone, so nothing visible is hidden and re-shown.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -60px 0px" },
    );
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const viewportBottom = window.innerHeight;
    // Read all positions first, then write classes (one layout pass).
    const below = Array.from(nodes).filter(
      (node) => node.getBoundingClientRect().top > viewportBottom,
    );
    for (const node of below) {
      node.classList.add("reveal-pending");
      observer.observe(node);
    }
    return () => observer.disconnect();
  }, []);
  return null;
}

/** Lenis smooth wheel scrolling, loaded after the page is idle. */
export function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let cancelled = false;
    let frame = 0;
    let destroy: (() => void) | undefined;
    const start = () => {
      import("lenis").then(({ default: Lenis }) => {
        if (cancelled) return;
        const lenis = new Lenis({
          duration: 1.15,
          smoothWheel: true,
          touchMultiplier: 1.2,
        });
        const raf = (time: number) => {
          lenis.raf(time);
          frame = window.requestAnimationFrame(raf);
        };
        frame = window.requestAnimationFrame(raf);
        destroy = () => lenis.destroy();
      });
    };
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(start, { timeout: 3000 })
      : window.setTimeout(start, 1500);
    return () => {
      cancelled = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      window.cancelAnimationFrame(frame);
      destroy?.();
    };
  }, []);
  return null;
}

/** Link that drifts slightly toward the pointer (was useMagnetic). */
export function MagneticLink({
  intensity = 0.22,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  intensity?: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion()) return;
    const onMove = (event: MouseEvent) => {
      const rect = node.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * intensity;
      const y = (event.clientY - rect.top - rect.height / 2) * intensity;
      node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const onLeave = () => {
      node.style.transform = "translate3d(0, 0, 0)";
    };
    node.addEventListener("mousemove", onMove);
    node.addEventListener("mouseleave", onLeave);
    return () => {
      node.removeEventListener("mousemove", onMove);
      node.removeEventListener("mouseleave", onLeave);
    };
  }, [intensity]);
  return (
    <a ref={ref} {...props}>
      {children}
    </a>
  );
}

/** Layer that shifts with the mouse position (was framer MouseParallax). */
export function MouseParallax({
  children,
  className,
  strength = 16,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion()) return;
    let frame = 0;
    const onMove = (event: MouseEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = ((event.clientX / window.innerWidth) * 2 - 1) * strength;
        const y = ((event.clientY / window.innerHeight) * 2 - 1) * strength;
        node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
    };
  }, [strength]);
  return (
    <div
      ref={ref}
      className={className}
      style={{ transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)" }}
    >
      {children}
    </div>
  );
}
