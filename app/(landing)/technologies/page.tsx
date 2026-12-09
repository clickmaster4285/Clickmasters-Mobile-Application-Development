import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHub } from "@/components/pages/SectionHub";
import { Container } from "@/components/pages/blocks";
import { techStack } from "@/content/pages/tech-stack";
import { pageMetadata } from "@/lib/page-metadata";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(
    "/technologies",
    "Mobile App Development Technologies | ClickMasters",
    "The languages, frameworks, cloud platforms and databases ClickMasters uses to build iOS, Android and cross-platform apps, and how we choose between them.",
  );
}

export default function TechnologiesPage() {
  return (
    <SectionHub
      section="technologies"
      h1="Mobile app development technologies"
      intro={[
        "A mobile product is more than the app in the store. It is the app, the API and database behind it, the admin tools the business uses, and the cloud it runs on. These are the technologies we use across that whole stack.",
        "We recommend a stack after we understand the product: which device features it needs, who will maintain it, and which systems it must connect to. The pages below go deeper on the technologies we use most.",
      ]}
      cta={{
        heading: "Not sure which stack fits your app?",
        body: "Tell us about the product, your existing systems and your team. We will recommend a platform and backend approach and explain the trade-offs.",
      }}
    >
      {techStack.map((category, index) => (
        <section
          key={category.id}
          id={category.id}
          aria-labelledby={`${category.id}-heading`}
          className={`scroll-mt-28 py-16 ${index % 2 === 0 ? "bg-white" : ""}`}
        >
          <Container>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-strong">
                Tech stack
              </p>
              <h2
                id={`${category.id}-heading`}
                className="mt-2 font-display text-3xl font-extrabold leading-tight tracking-tight md:text-4xl"
              >
                {category.label}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-ink/70">
                {category.intro}
              </p>
            </div>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {category.items.map((item) => {
                const ownPage = !item.href.startsWith("/technologies#");
                const body = (
                  <>
                    <span className="flex items-start justify-between gap-3 font-display text-lg font-bold text-ink">
                      {item.name}
                      {ownPage ? (
                        <ArrowUpRight
                          aria-hidden="true"
                          className="mt-1 size-4 shrink-0 text-ink/40 transition-colors group-hover:text-pink-strong"
                        />
                      ) : null}
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-ink/65">
                      {item.blurb}
                    </span>
                  </>
                );
                return (
                  <li key={item.name}>
                    {ownPage ? (
                      <Link
                        href={item.href}
                        className="group block h-full rounded-2xl border border-ink/10 bg-cream p-6 transition-colors hover:border-pink-strong/60"
                      >
                        {body}
                      </Link>
                    ) : (
                      <div className="h-full rounded-2xl border border-ink/10 bg-cream p-6">
                        {body}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Container>
        </section>
      ))}
    </SectionHub>
  );
}
