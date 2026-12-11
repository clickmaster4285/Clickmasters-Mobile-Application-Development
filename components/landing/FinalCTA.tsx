import Image from "next/image";
import { ArrowRight, Mail, Phone, MessageCircle } from "lucide-react";
import { site } from "@/lib/site";
import { MagneticLink, MouseParallax } from "./interactive";
import { RevealText } from "./scroll-effects";
import {
  DoodleCircle,
  PaperAirplane,
  RocketSketch,
  Sparkle,
  Squiggle,
  Drift,
  DottedTrail,
} from "./decor";
import { revealDelay } from "./reveal";

const growthEngine = "/assets/marketing/growth-engine.webp";

function MagneticCard({
  href,
  className,
  children,
  rel,
}: {
  href: string;
  className: string;
  children: React.ReactNode;
  rel?: string;
}) {
  return (
    <MagneticLink
      intensity={0.18}
      href={href}
      rel={rel}
      className={`group relative rounded-3xl p-7 will-change-transform overflow-hidden ${className}`}
    >
      {children}
    </MagneticLink>
  );
}

export function FinalCTA() {
  return (
    <section
      id="contact"
      className="relative px-6 lg:px-10 py-32 bg-cream overflow-clip"
    >
      <MouseParallax
        strength={12}
        className="absolute inset-0 pointer-events-none"
      >
        <Drift className="absolute top-16 left-10 size-36 opacity-40">
          <DoodleCircle tone="pink" className="size-full" />
        </Drift>
        <Drift
          delay={1}
          className="absolute top-24 right-16 size-40 opacity-50"
        >
          <PaperAirplane tone="electric" className="size-full" />
        </Drift>
        <Drift
          delay={2}
          className="absolute bottom-32 left-1/4 size-24 opacity-60"
        >
          <RocketSketch tone="sun" className="size-full" />
        </Drift>
        <Sparkle className="absolute top-32 left-1/3 size-6 opacity-70" />
        <Sparkle className="absolute bottom-44 right-1/3 size-4 opacity-70" />
      </MouseParallax>

      <svg
        aria-hidden
        viewBox="0 0 1200 200"
        className="absolute bottom-0 inset-x-0 w-full text-ink/5"
        fill="currentColor"
      >
        <path d="M0 200 L100 120 L180 180 L260 80 L340 160 L420 90 L500 170 L580 100 L660 180 L740 110 L820 170 L900 90 L980 160 L1060 100 L1140 180 L1200 130 L1200 200 Z" />
      </svg>

      <div className="max-w-4xl mx-auto text-center relative">
        <div data-reveal="scale" className="relative inline-block">
          <p className="font-script text-5xl md:text-7xl text-ink -rotate-2">
            grow your app idea
          </p>
          <Squiggle
            className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-48 text-hot-pink"
            tone="pink"
          />
        </div>

        <RevealText
          as="h2"
          className="mt-6 font-display font-extrabold text-4xl sm:text-5xl md:text-7xl tracking-tight leading-[0.98] text-balance"
        >
          Ready to Build Your Next Mobile Application?
        </RevealText>

        <p
          data-reveal
          style={revealDelay(300)}
          className="mt-6 text-ink/70 text-lg max-w-xl mx-auto"
        >
          Tell us about your idea. ClickMasters can take it from a first concept
          to a planned, designed and developed app on the App Store and Google
          Play. We reply within 24 hours.
        </p>

        <div
          data-reveal
          style={revealDelay(400)}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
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
            Explore Our Development Services
          </MagneticLink>
        </div>

        <div
          data-reveal
          className="mt-16 relative rounded-3xl overflow-hidden border border-ink/10 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.3)]"
        >
          <Image
            src={growthEngine}
            alt="Diagram of a product path from strategy and design through development"
            width={1600}
            height={900}
            className="w-full h-auto block"
            loading="lazy"
          />
          <div className="absolute top-4 left-4 rounded-full bg-ink/85 text-cream text-[10px] font-semibold uppercase tracking-[0.25em] px-3 py-1.5">
            Your end-to-end tech partner
          </div>
        </div>

        <div className="mt-16 grid sm:grid-cols-3 gap-5 max-w-3xl mx-auto">
          <MagneticCard
            href={`mailto:${site.email}`}
            className="bg-pink-strong text-cream shadow-[0_20px_50px_-20px_rgba(255,71,127,0.7)]"
          >
            <Mail className="size-6 mb-3 mx-auto transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-8deg]" />
            <p className="text-xs uppercase tracking-[0.3em]">Email</p>
            <p className="mt-1 font-semibold text-sm break-all">
              sales@clickmasters…
            </p>
            <DottedTrail className="absolute -bottom-1 left-4 w-24 text-cream/40" />
          </MagneticCard>
          <MagneticCard
            href={`tel:${site.phoneTel}`}
            className="border-2 border-ink text-ink bg-cream hover:bg-ink hover:text-cream transition-colors duration-500"
          >
            <Phone className="size-6 mb-3 mx-auto transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[8deg]" />
            <p className="text-xs uppercase tracking-[0.3em] opacity-70">
              Call
            </p>
            <p className="mt-1 font-semibold">+1 325 202 4074</p>
          </MagneticCard>
          <MagneticCard
            href={site.whatsapp}
            rel={site.whatsappRel}
            className="bg-whatsapp text-ink shadow-[0_20px_50px_-20px_rgba(37,211,102,0.7)]"
          >
            <MessageCircle className="size-6 mb-3 mx-auto transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-8deg]" />
            <p className="text-xs uppercase tracking-[0.3em]">WhatsApp</p>
            <p className="mt-1 font-semibold">+1 325 202 4074</p>
          </MagneticCard>
        </div>
      </div>
    </section>
  );
}
