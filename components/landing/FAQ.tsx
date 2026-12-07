import { Plus } from "lucide-react";
import { FaqJsonLd } from "@/components/seo/StructuredData";
import { revealDelay } from "./reveal";

const faqs = [
  {
    q: "How long does it take to build an app?",
    a: "A first release is often planned across 8–20 weeks, depending on how many platforms and integrations are in scope. We confirm a timeline after the flows are listed. That range is a planning habit, not a measured average from a portfolio.",
  },
  {
    q: "Do you only build mobile apps?",
    a: "Mobile is our specialty, but we routinely ship web dashboards, admin panels, and APIs that power them. One team, one stack, zero handoff friction.",
  },
  {
    q: "What does your design process look like?",
    a: "Discovery → wireframes → hi-fi UI → interactive prototype → engineering. You're in the loop at every gate with async Loom walkthroughs.",
  },
  {
    q: "Do you offer post-launch support?",
    a: "Yes. Every launch includes 30 days of free hypercare. After that, choose a monthly maintenance plan with guaranteed response times.",
  },
  {
    q: "What technologies do you use?",
    a: "Native Swift & Kotlin when performance matters. Flutter or React Native when speed-to-market wins. Backend: Node, Go, Postgres, Supabase.",
  },
  {
    q: "Can you sign an NDA?",
    a: "Absolutely — it's standard practice before we see anything sensitive. We can sign yours or send ours.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="px-6 lg:px-10 py-24 bg-cream">
      <div className="max-w-4xl mx-auto">
        <div className="mb-14 text-center">
          <p className="font-script text-3xl text-pink-strong">questions?</p>
          <h2 className="font-display font-extrabold text-4xl md:text-5xl text-ink">
            Frequently asked questions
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
              <p className="px-6 pb-6 text-ink/70 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      {/* Same questions/answers as rendered above (answers stay in the DOM
          when collapsed), so the schema matches the visible FAQ. */}
      <FaqJsonLd items={faqs} />
    </section>
  );
}
