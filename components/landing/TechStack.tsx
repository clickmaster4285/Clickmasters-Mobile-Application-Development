import Link from "next/link";
import { techGroups } from "./home-content";

/** Technologies the site already lists; linked where a technology page exists. */
export function TechStack() {
  return (
    <section
      aria-labelledby="tech-heading"
      className="px-6 lg:px-10 py-24 border-t border-border"
    >
      <div className="max-w-[85vw] mx-auto grid lg:grid-cols-[1fr_1.5fr] gap-16">
        <div data-reveal="left">
          <p className="font-script text-3xl text-pink-strong">our stack</p>
          <h2
            id="tech-heading"
            className="font-display font-extrabold text-4xl md:text-5xl text-ink"
          >
            Mobile App Development Technologies and Platforms
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/70">
            We choose technology to fit the product, not the other way around.
            The right stack depends on the platforms you need, performance
            expectations, integrations, expected scale and who will maintain the
            app in the years after launch.
          </p>
          <Link
            href="/technologies"
            className="mt-6 inline-flex font-semibold text-ink underline decoration-hot-pink/60 underline-offset-4 hover:text-pink-strong"
          >
            Explore the technologies we work with
          </Link>
        </div>
        <div data-reveal="right" className="grid gap-5 sm:grid-cols-2">
          {techGroups.map((g, i) => (
            <div
              key={g.name}
              className={`rounded-2xl border border-border bg-white p-6 ${i === techGroups.length - 1 && techGroups.length % 2 ? "sm:col-span-2" : ""}`}
            >
              <h3 className="font-display text-lg font-bold text-ink">
                {g.name}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li key={item.label}>
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="inline-block rounded-full border border-pink-strong/40 bg-hot-pink/10 px-3 py-1.5 text-sm font-medium text-ink hover:bg-ink hover:text-cream"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <span className="inline-block rounded-full border border-border bg-cream px-3 py-1.5 text-sm font-medium text-ink/75">
                        {item.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
