import { ArrowRight, Check } from "lucide-react";
import { heroValuePoints } from "@/components/landing/home-content";
import Image from "next/image";
import { MagneticLink } from "@/components/landing/interactive";

const digitalCity = "/assets/marketing/digital-city.webp";

// Floating loops are CSS (animate-float-*, app/styles.css), which also
// handles prefers-reduced-motion; this file renders on the server.
function PhoneMockup() {
  return (
    <div className="animate-float-front absolute inset-0">
      <div className="relative mx-auto h-full w-[68%] rounded-[2.6rem] bg-ink p-2.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.5)] border-[6px] border-ink">
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 h-5 w-24 rounded-b-2xl bg-ink z-10" />
        <div className="h-full w-full rounded-[2rem] bg-gradient-to-br from-electric via-hot-pink to-sun overflow-hidden relative">
          <div className="absolute inset-0 bg-ink/10" />
          <div className="relative p-5 pt-8 text-white h-full flex flex-col">
            <p className="text-[10px] uppercase tracking-widest opacity-80">
              Today
            </p>
            <p className="font-display font-extrabold text-2xl leading-tight mt-1">
              Good morning, Alex
            </p>
            <div className="mt-5 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 p-3">
              <p className="text-[10px] opacity-80 uppercase tracking-wider">
                Status
              </p>
              <p className="font-display font-extrabold text-3xl">Draft</p>
              <div className="mt-2 h-1.5 rounded-full bg-white/20 overflow-hidden">
                {/* scaleX instead of width: composited, no layout work */}
                <div className="animate-grow-x h-full w-[82%] origin-left bg-white" />
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-white/15 backdrop-blur-sm p-2.5 border border-white/20">
                <p className="text-[9px] opacity-80 uppercase tracking-wider">
                  Sprint
                </p>
                <p className="font-display font-bold text-lg">Build</p>
              </div>
              <div className="rounded-xl bg-white/15 backdrop-blur-sm p-2.5 border border-white/20">
                <p className="text-[9px] opacity-80 uppercase tracking-wider">
                  Queue
                </p>
                <p className="font-display font-bold text-lg">3 items</p>
              </div>
            </div>
            <div className="mt-auto rounded-2xl bg-white text-ink p-3">
              <p className="font-semibold text-xs">Ship v2.1 to TestFlight</p>
              <p className="text-[10px] text-ink/60 mt-0.5">Tap to deploy →</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PhoneMockupBack() {
  return (
    <div className="animate-float-back absolute inset-0">
      <div className="relative ml-auto mr-[6%] h-[88%] mt-[6%] w-[55%] rounded-[2.2rem] bg-ink/90 p-2 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.4)] border-[5px] border-ink/80">
        <div className="h-full w-full rounded-[1.8rem] bg-gradient-to-br from-ink via-electric/60 to-ink overflow-hidden p-4 text-white">
          <p className="text-[9px] uppercase tracking-widest opacity-60">
            Analytics
          </p>
          <p className="font-display font-bold text-base mt-1">Notes</p>
          <p className="text-[9px] opacity-60">open questions</p>
          <svg
            viewBox="0 0 100 50"
            className="mt-4 w-full text-sun"
            fill="none"
          >
            <path
              d="M0 40 L20 32 L35 36 L55 18 L75 22 L100 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M0 40 L20 32 L35 36 L55 18 L75 22 L100 6 L100 50 L0 50 Z"
              fill="url(#g1)"
              opacity="0.35"
            />
            <defs>
              <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="currentColor" />
                <stop offset="1" stopColor="currentColor" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-6 pt-28 md:pt-36 pb-24 lg:px-10"
    >
      <div className="max-w-[85vw] mx-auto grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center relative">
        <div>
          {/* Header, H1, copy and CTAs are plain server HTML at full
              opacity with no entrance animation (audit CMD-02); only the
              decorative visual on the right animates. */}
          <p className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-ink/65 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-hot-pink" /> iOS · Android
            · Flutter · React Native
          </p>

          <h1 className="mt-6 font-display font-extrabold text-ink text-4xl sm:text-5xl xl:text-[3.4rem] leading-[1.02] tracking-tight">
            Mobile App Development Company Building Custom iOS and Android
            Applications
          </h1>
          {/* Professional sub-line under the H1 (replaces the earlier
              "powerful friendly tech products" brand line). */}
          <p className="mt-3 md:mt-4 font-display font-bold text-ink text-xl sm:text-2xl md:text-[1.7rem] leading-tight">
            Strategy, design, engineering and launch, delivered by{" "}
            <span className="text-pink-strong">one accountable team</span>.
          </p>

          <p className="mt-5 md:mt-8 text-lg text-ink/70 max-w-xl leading-relaxed">
            ClickMasters helps startups, growing businesses and established
            organizations turn ideas into reliable mobile apps. We plan, design
            and build custom iOS and Android applications, native or
            cross-platform with Flutter and React Native, together with the
            backend and API integrations behind them. Product strategy, UI/UX
            design, testing, App Store and Google Play launch and post-launch
            support are all part of the same engagement.
          </p>

          <div className="mt-6 md:mt-10 flex flex-wrap items-center gap-4">
            <MagneticLink
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-pink-strong text-white px-7 py-4 font-semibold shadow-[0_18px_50px_-18px_color-mix(in_oklab,var(--color-hot-pink)_70%,transparent)] transition-transform duration-300"
            >
              Discuss Your App Project
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
            </MagneticLink>
            <MagneticLink
              href="/services"
              className="rounded-full border-2 border-ink text-ink px-7 py-4 font-semibold bg-white/70 backdrop-blur-sm transition-colors hover:bg-ink hover:text-cream"
            >
              Explore Our Services
            </MagneticLink>
          </div>

          <ul className="mt-8 grid gap-3 text-sm font-semibold text-ink/80 sm:grid-cols-3 sm:gap-4">
            {heroValuePoints.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-hot-pink/15 text-pink-strong">
                  <Check aria-hidden="true" className="size-3.5" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* aspect-[4/5] reserves the visual's box before the image loads */}
        <div className="animate-hero-slide-in [animation-delay:120ms] relative aspect-[4/5] max-w-lg mx-auto w-full">
          <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-electric/20 via-hot-pink/15 to-sun/30 blur-2xl" />

          {/* Digital city visualization */}
          <div className="animate-float-y absolute top-2 left-0 right-0 mx-auto w-[92%] aspect-[16/10] rounded-3xl overflow-hidden border-2 border-ink/10 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.45)] rotate-[-3deg]">
            <Image
              src={digitalCity}
              alt="Abstract city skyline used as a visual for connected mobile products"
              width={960}
              height={536}
              sizes="(min-width: 1024px) 470px, 85vw"
              loading="eager"
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
              <p className="text-[10px] uppercase tracking-[0.25em] opacity-90">
                Connected ecosystem
              </p>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/15 backdrop-blur">
                LIVE
              </span>
            </div>
          </div>

          <div className="absolute bottom-0 right-0 w-[58%] aspect-[3/5]">
            <PhoneMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
