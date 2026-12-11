import Link from "next/link";
import Image from "next/image";
import { RevealText, ScrollFloat } from "./scroll-effects";
import { revealDelay } from "./reveal";
import { RichText } from "./rich-text";
import { processSteps } from "./home-content";
const agencyReel = "/assets/marketing/agency-reel.webp";

// Brand colours for the step dots, in turn (decorative only).
const dots = ["bg-hot-pink", "bg-electric", "bg-ink", "bg-whatsapp"];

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
            className="tracking-normal font-display font-extrabold text-4xl md:text-6xl text-ink leading-none mt-2"
          >
            Our Mobile App Development Process
          </RevealText>
          <p className="mt-6 text-ink/70 text-lg">
            A structured process keeps scope, budget and quality visible from
            the first workshop to every release after launch. The stages below
            are typical; we adapt the workflow to each project&apos;s size, risk
            and starting point.{" "}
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

        <ScrollFloat>
          <ol className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li
                key={step.title}
                data-reveal
                style={revealDelay((i % 4) * 100)}
                className="relative border-t border-dashed border-ink/20 pt-6"
              >
                {/* Step titles are ink for contrast (pink/green on cream fail
                    WCAG); the brand colour is a decorative dot. */}
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className={`size-2.5 shrink-0 rounded-full ${dots[i % dots.length]}`}
                  />
                  <span className="font-script text-xl text-ink/40">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-ink/75">
                  <RichText text={step.text} />
                </p>
              </li>
            ))}
          </ol>
        </ScrollFloat>
      </div>
    </section>
  );
}
