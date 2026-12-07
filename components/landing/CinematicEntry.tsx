"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { Zap } from "lucide-react";

// One-time intro screen. All animation is CSS (intro-* keyframes in
// app/styles.css), so this ships no animation library; only the overlay
// itself is rendered from the client, after the session check.

const easeOut = "cubic-bezier(0, 0, 0.58, 1)";

function ParticleSystem() {
  const particles = useMemo(
    () =>
      Array.from({ length: 80 }, (_, i) => {
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const size = Math.random() * 3 + 1;
        const color = Math.random() > 0.7 ? "#FF007F" : "#00E5FF";
        return {
          id: i,
          style: {
            left: `${x}%`,
            top: `${y}%`,
            width: size,
            height: size,
            background: color,
            boxShadow: `0 0 ${size * 4}px ${color}`,
            opacity: 0,
            "--dx": `${(x - 50) * 2}px`,
            "--dy": `${(y - 50) * 2}px`,
            animation: `intro-particle ${Math.random() * 0.6 + 0.9}s ${easeOut} ${Math.random() * 0.5}s both`,
          } as CSSProperties,
        };
      }),
    [],
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <span key={p.id} className="absolute rounded-full" style={p.style} />
      ))}
    </div>
  );
}

function GlowRings() {
  const rings = [0, 1, 2, 3];
  return (
    <div className="absolute inset-0 grid place-items-center pointer-events-none">
      {/* Fixed-size rings grown with transform: scale. Animating width/height
          here relaid out every frame and was the source of the homepage's
          ~0.7 mobile CLS. */}
      {rings.map((i) => (
        <span
          key={i}
          className="absolute rounded-full border"
          style={{
            width: 1400,
            height: 1400,
            borderColor: i % 2 === 0 ? "#00E5FF" : "#FF007F",
            animation: `intro-ring 1.3s ${easeOut} ${0.1 + i * 0.15}s both`,
          }}
        />
      ))}
    </div>
  );
}

export function CinematicEntry({ onComplete }: { onComplete?: () => void }) {
  const [show, setShow] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem("clickmasters_entry_seen");
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (seen || reduce) {
      onComplete?.();
      return;
    }
    sessionStorage.setItem("clickmasters_entry_seen", "true");
    setShow(true);
    // Short intro that never locks scrolling: toggling body overflow
    // added/removed the scrollbar and reflowed the page. Any interaction
    // dismisses it immediately.
    const skipEvents = ["pointerdown", "keydown", "wheel", "touchstart"];
    let done = false;
    let removeTimer: ReturnType<typeof setTimeout> | undefined;
    const finish = () => {
      if (done) return;
      done = true;
      setLeaving(true);
      removeTimer = setTimeout(() => setShow(false), 350);
      onComplete?.();
      skipEvents.forEach((e) => window.removeEventListener(e, finish));
    };
    skipEvents.forEach((e) =>
      window.addEventListener(e, finish, { passive: true }),
    );
    const t = setTimeout(finish, 1500);
    return () => {
      clearTimeout(t);
      clearTimeout(removeTimer);
      skipEvents.forEach((e) => window.removeEventListener(e, finish));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!show) return null;

  return (
    <div
      aria-hidden
      className={`intro-overlay fixed inset-0 z-[100] grid place-items-center overflow-hidden ${leaving ? "is-leaving pointer-events-none" : ""}`}
      style={{
        background:
          "radial-gradient(ellipse at center, #0A0A0F 0%, #000000 70%)",
      }}
    >
      <ParticleSystem />
      <GlowRings />

      {/* Light sweep */}
      <div
        className="absolute inset-y-0 -left-1/3 w-1/3 pointer-events-none"
        style={{
          background:
            "linear-gradient(120deg, transparent 0%, rgba(0,229,255,0.18) 50%, transparent 100%)",
          filter: "blur(20px)",
          animation: "intro-sweep 0.8s ease-in-out 0.5s both",
        }}
      />

      {/* Corner logo */}
      <div
        className="absolute top-6 left-6 flex items-center gap-2 text-white"
        style={{ animation: `intro-logo 0.5s ${easeOut} 0.2s both` }}
      >
        <Zap className="size-5 text-[#00E5FF]" fill="#00E5FF" />
        <span className="font-display font-bold tracking-tight text-sm">
          CLICKMASTERS
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <p
          className="text-white/80 uppercase"
          style={
            {
              letterSpacing: "0.25em",
              fontSize: "clamp(14px, 2vw, 24px)",
              "--intro-opacity": 0.8,
              animation: "intro-up 0.4s ease 0.05s both",
            } as CSSProperties
          }
        >
          WELCOME TO
        </p>

        <p
          className="relative font-display font-extrabold text-white mt-4"
          style={{
            fontSize: "clamp(44px, 8vw, 72px)",
            letterSpacing: "-0.02em",
            lineHeight: 1,
            animation:
              "intro-title 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.2s both",
          }}
        >
          CLICKMASTERS
        </p>

        <div
          className="mt-6 inline-block relative"
          style={{ animation: "intro-up 0.4s ease 0.5s both" }}
        >
          <p
            className="text-[#A0A0B0] uppercase"
            style={{
              letterSpacing: "0.18em",
              fontSize: "clamp(13px, 1.5vw, 20px)",
            }}
          >
            WHERE YOUR JOURNEY BEGINS
          </p>
          <span
            className="block h-px w-full bg-[#00E5FF] mt-2 mx-auto"
            style={{
              boxShadow: "0 0 12px #00E5FF",
              animation: "grow-x 0.4s ease-in-out 0.7s both",
            }}
          />
        </div>

        <p
          className="mt-6 italic"
          style={{
            color: "#00E5FF",
            fontSize: "clamp(13px, 1.2vw, 16px)",
            animation: `intro-tagline 0.5s ${easeOut} 0.8s both`,
          }}
        >
          BEYOND THE CODE — BEYOND THE ORDINARY
        </p>
      </div>
    </div>
  );
}
