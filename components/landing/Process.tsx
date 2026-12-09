import Link from "next/link";
import Image from "next/image";
import { RevealText, ScrollFloat } from "./scroll-effects";
import { revealDelay } from "./reveal";
import {
  Search,
  Layers,
  Smartphone,
  Globe,
  ShieldCheck,
  GitBranch,
  type LucideIcon,
} from "lucide-react";
const agencyReel = "/assets/marketing/agency-reel.webp";

const cols: {
  name: string;
  color: string;
  items: { label: string; icon: LucideIcon }[];
}[] = [
  {
    name: "Understand",
    color: "bg-hot-pink",
    items: [
      { label: "UX Research & Strategy", icon: Search },
      { label: "Product Architecture", icon: Layers },
      { label: "Stakeholder alignment", icon: ShieldCheck },
    ],
  },
  {
    name: "Analyze",
    color: "bg-electric",
    items: [
      { label: "Market & competitive research", icon: Search },
      { label: "Data architecture", icon: Layers },
      { label: "Risk assessment", icon: ShieldCheck },
    ],
  },
  {
    name: "Build",
    color: "bg-ink",
    items: [
      { label: "Native iOS & Android", icon: Smartphone },
      { label: "Cross-Platform Development", icon: Globe },
      { label: "DevOps & CI/CD", icon: GitBranch },
    ],
  },
  {
    name: "Ship",
    color: "bg-whatsapp",
    items: [
      { label: "QA & Automated Testing", icon: ShieldCheck },
      { label: "Release management", icon: GitBranch },
      { label: "Post-launch support", icon: Smartphone },
    ],
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="relative px-6 lg:px-10 py-24 border-t border-border overflow-clip"
    >
      <div className="max-w-[85vw] mx-auto relative">
        <div className="mb-16 max-w-2xl">
          <p className="font-script text-3xl text-pink-strong">
            our studio path
          </p>
          <RevealText
            as="h2"
            className="tracking-normal font-display font-extrabold text-5xl md:text-7xl text-ink leading-none mt-2"
          >
            Our app development process
          </RevealText>
          <p className="mt-6 text-ink/70 text-lg">
            A transparent workflow from discovery to App Store and Google Play
            release, with working builds you can install along the way.{" "}
            <Link
              href="/resources/app-development-process"
              className="font-semibold text-ink underline decoration-hot-pink/60 underline-offset-4 hover:text-hot-pink"
            >
              See the full mobile app development process
            </Link>
            .
          </p>
        </div>

        <div
          data-reveal
          className="mb-16 relative rounded-3xl overflow-hidden border border-ink/10 shadow-[0_24px_60px_-25px_rgba(0,0,0,0.35)]"
        >
          <Image
            src={agencyReel}
            alt="Studio wall with the words design, code, collaborate, launch, analyze, and optimize"
            width={1600}
            height={900}
            className="w-full h-auto block"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/35 via-transparent to-ink/20" />
        </div>

        <ScrollFloat className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-0 relative">
          {cols.map((c, i) => (
            <div
              key={c.name}
              data-reveal
              style={revealDelay(i * 100)}
              className={`relative lg:px-8 ${i < cols.length - 1 ? "lg:border-r lg:border-dashed lg:border-ink/15" : ""}`}
            >
              {/* Step names are ink for contrast (pink/green on cream fail
                  WCAG); the brand colour is a decorative dot. */}
              <div className="flex items-baseline gap-3">
                <span
                  aria-hidden="true"
                  className={`size-2.5 shrink-0 self-center rounded-full ${c.color}`}
                />
                <span className="font-script text-xl text-ink/30">
                  0{i + 1}
                </span>
                <h3 className="font-display font-extrabold text-3xl md:text-4xl text-ink">
                  {c.name}
                </h3>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-ink/75">
                {c.items.map((it) => (
                  <li key={it.label} className="flex items-start gap-3">
                    <span className="mt-0.5 size-7 rounded-lg bg-electric/10 text-electric grid place-items-center flex-shrink-0">
                      <it.icon className="size-3.5" />
                    </span>
                    <span className="leading-6">{it.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </ScrollFloat>
      </div>
    </section>
  );
}
