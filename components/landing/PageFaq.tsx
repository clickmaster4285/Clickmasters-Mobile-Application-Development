import { Plus } from "lucide-react";
import { FaqJsonLd, type FaqItem } from "@/components/seo/StructuredData";

/**
 * Visible "Frequently asked questions" block plus matching FAQPage schema.
 * Uses native <details> so answers are in the HTML and readable without JS.
 */
export function PageFaq({
  items,
  heading = "Frequently asked questions",
  className = "",
}: {
  items: FaqItem[];
  /** Page-specific heading, so H2 text is not duplicated across pages. */
  heading?: string;
  className?: string;
}) {
  if (items.length === 0) return null;
  return (
    <section className={className} aria-labelledby="page-faq-heading">
      <h2
        id="page-faq-heading"
        className="font-display font-extrabold text-3xl text-ink"
      >
        {heading}
      </h2>
      <div className="mt-6 space-y-3">
        {items.map((item) => (
          <details
            key={item.q}
            className="group rounded-2xl border-2 border-ink/10 bg-white"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-left font-display font-bold text-lg text-ink [&::-webkit-details-marker]:hidden">
              {item.q}
              <Plus className="size-5 shrink-0 text-pink-strong transition-transform duration-300 group-open:rotate-45" />
            </summary>
            <p className="px-5 pb-5 leading-relaxed text-ink/70">{item.a}</p>
          </details>
        ))}
      </div>
      <FaqJsonLd items={items} />
    </section>
  );
}
