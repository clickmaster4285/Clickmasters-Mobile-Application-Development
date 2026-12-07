import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { RouteBreadcrumbJsonLd } from "@/components/seo/StructuredData";
import { withEditedSeo } from "@/lib/cms/metadata";
import { site } from "@/lib/site";

const title = "Terms of Use | ClickMasters Mobile App Development";
const description =
  "The terms for using the ClickMasters website, including how to read our guides, cost ranges, and links to other sites.";

const baseMetadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/terms" },
  openGraph: { title, description, type: "website" },
};

export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo("/terms", baseMetadata);
}

const updated = "7 December 2026";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main className="px-6 lg:px-10 pt-36 pb-20">
        <article className="mx-auto max-w-3xl">
          <p className="font-script text-4xl text-pink-strong">legal</p>
          <h1 className="mt-2 font-display font-extrabold text-5xl md:text-6xl leading-[0.95]">
            Terms of use
          </h1>
          <p className="mt-4 text-sm text-ink/60">Last updated {updated}</p>

          <div className="mt-10 space-y-8 break-words text-base leading-8 text-ink/80 [&_h2]:font-display [&_h2]:font-bold [&_h2]:text-2xl [&_h2]:text-ink [&_h2]:mb-3">
            <section>
              <p>
                These terms apply to your use of this website. By using the site
                you agree to them. They do not cover app development work; any
                project we take on is governed by a separate written agreement.
              </p>
            </section>

            <section>
              <h2>Using the site</h2>
              <p>
                You may read, share, and link to the pages on this site. Please
                do not try to break or overload the site, get around its
                security, scrape it in a way that slows it down for other
                people, or use it to send spam or harmful code. We may block
                traffic that does these things.
              </p>
            </section>

            <section>
              <h2>Contacting us and estimates</h2>
              <p>
                Sending us a message through the contact form, email, phone, or
                WhatsApp does not create a contract or an obligation for either
                side. The contact form opens your own email app; nothing reaches
                us until you send that email. Any estimate we reply with is
                based on what you have told us so far and may change once the
                scope is clearer. Work starts only after we both agree to it in
                writing.
              </p>
            </section>

            <section>
              <h2>Guides and cost ranges</h2>
              <p>
                The guides on this site are general planning information about
                mobile app development. They are not a quote, a test report, or
                professional advice for your specific situation. Any cost range
                or timeline mentioned is a way to discuss scope, not an offer. A
                quote starts when you send us the flows, the platforms, and the
                systems your app must call.
              </p>
            </section>

            <section>
              <h2>Content and branding</h2>
              <p>
                The text, design, logo, and images on this site belong to
                ClickMasters or are used with permission. You may link to our
                pages and quote short passages with attribution. Please do not
                republish whole pages or use our name or logo in a way that
                suggests we endorse you.
              </p>
            </section>

            <section>
              <h2>Links to other websites</h2>
              <p>
                Some pages link to other websites and services, such as app
                store documentation or WhatsApp. We do not control those sites
                and are not responsible for their content or policies.
              </p>
            </section>

            <section>
              <h2>No warranty</h2>
              <p>
                We work to keep the site accurate and available, but it is
                provided as is. Platform rules, store policies, and prices
                change, so check current requirements before relying on any page
                for a decision. To the extent the law allows, ClickMasters is
                not liable for losses arising from use of this website.
              </p>
            </section>

            <section>
              <h2>Availability</h2>
              <p>
                We may change, move, or remove pages at any time, and the site
                may be unavailable during maintenance. Old guide addresses may
                redirect to newer pages or return a removed status.
              </p>
            </section>

            <section>
              <h2>Privacy</h2>
              <p>
                How we handle information you send us, and the analytics the
                site can use, is described in our{" "}
                <Link href="/privacy" className="text-ink underline">
                  privacy policy
                </Link>
                .
              </p>
            </section>

            <section>
              <h2>Changes and contact</h2>
              <p>
                We may update these terms and will change the date at the top
                when we do. Questions:{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="text-ink underline [overflow-wrap:anywhere]"
                >
                  {site.email}
                </a>
                .
              </p>
            </section>
          </div>
        </article>
      </main>
      <RouteBreadcrumbJsonLd path="/terms" />
      <Footer />
    </div>
  );
}
