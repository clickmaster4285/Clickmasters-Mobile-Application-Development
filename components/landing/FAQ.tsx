import { Plus } from "lucide-react";
import { FaqJsonLd } from "@/components/seo/StructuredData";
import { revealDelay } from "./reveal";
import { faqs } from "./home-content";
import { RichText, plainText } from "./rich-text";

// Copy lives in ./home-content.ts. Answers may hold [anchor](/path) links;
// the schema gets the same text without the markup.
const schemaItems = faqs.map((f) => ({ q: f.q, a: plainText(f.a) }));

export function FAQ() {
  return (
    <section id="faq" className="px-6 lg:px-10 py-24 bg-cream">
      <div className="max-w-4xl mx-auto">
        <div className="mb-14 text-center">
          <p className="font-script text-3xl text-pink-strong">questions?</p>
          <h2 className="font-display font-extrabold text-4xl md:text-5xl text-ink">
            Frequently Asked Questions About Mobile App Development
          </h2>
        </div>
        {/* Native <details> (no JS). The shared `name` makes it an
            accordion: opening one closes the others. */}
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              name="home-faq"
              open={i === 0}
              data-reveal
              style={revealDelay(i * 40)}
              className="group rounded-2xl border-2 border-ink/10 bg-white overflow-hidden"
            >
              <summary className="w-full flex cursor-pointer list-none items-center justify-between p-6 text-left hover:bg-ink/[0.02] transition-colors [&::-webkit-details-marker]:hidden">
                <span className="font-display font-bold text-lg text-ink pr-4">
                  {f.q}
                </span>
                <Plus className="size-5 text-pink-strong shrink-0 transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <p className="px-6 pb-6 text-ink/70 leading-relaxed">
                <RichText text={f.a} />
              </p>
            </details>
          ))}
        </div>
      </div>
      {/* Same questions/answers as rendered above (answers stay in the DOM
          when collapsed), so the schema matches the visible FAQ. */}
      <FaqJsonLd items={schemaItems} />
    </section>
  );
}
