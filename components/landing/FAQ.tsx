import { Plus } from "lucide-react";
import { FaqJsonLd } from "@/components/seo/StructuredData";
import { revealDelay } from "./reveal";

const faqs = [
  {
    q: "Which are the best mobile app development agencies for iOS and Android?",
    a: "The best mobile app development agencies offer iOS and Android development, custom application design, backend integration, and ongoing maintenance. When comparing agencies in the USA, evaluate their technical expertise, previous projects, client testimonials, and ability to deliver secure, scalable mobile applications.",
  },
  {
    q: "What services does a mobile app development company typically offer?",
    a: "A professional mobile app development company typically offers custom mobile app development, iOS and Android development, cross-platform development, UI/UX design, backend development, API integration, quality assurance, app deployment, and ongoing maintenance.",
  },
  {
    q: "What should I look for in a mobile app development company's portfolio?",
    a: "Look for relevant industry experience, strong UI/UX design, technical expertise, application performance, real client projects, and documented results. Review published applications, case studies, integrations, and previous projects to assess whether the company can meet your requirements.",
  },
  {
    q: "What questions should I ask before hiring a mobile development company?",
    a: "Ask about previous projects, technical expertise, development methodology, pricing, timelines, and post-launch support. Clarify source code ownership, application security, quality assurance, communication, and how changes to project scope are handled.",
  },
  {
    q: "Should I hire freelance mobile developers or a digital development agency?",
    a: "Freelancers may suit smaller projects with limited requirements. Agencies typically provide designers, developers, project managers, and QA specialists, making them useful for complex applications requiring coordinated skills, ongoing support, and broader delivery capacity.",
  },
  {
    q: "How can I find verified mobile app development partners with proven track records?",
    a: "Review independent client ratings, published case studies, completed projects, and live apps in official app stores. Evaluate technical expertise, delivery history, communication, and customer feedback to assess whether a partner has a credible track record.",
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
