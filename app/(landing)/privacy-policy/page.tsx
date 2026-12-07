import type { Metadata } from "next";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { BreadcrumbJsonLd } from "@/components/seo/StructuredData";
import { withEditedSeo } from "@/lib/cms/metadata";
import { site } from "@/lib/site";

const title = "Privacy Policy | ClickMasters Mobile App Development";
const description =
  "How ClickMasters handles the information you send us, the analytics this website uses, and how to ask about or delete your data.";

const baseMetadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/privacy-policy" },
  openGraph: { title, description, type: "website" },
};

export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo("/privacy-policy", baseMetadata);
}

const updated = "7 December 2026";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main className="px-6 lg:px-10 pt-36 pb-20">
        <article className="mx-auto max-w-3xl">
          <p className="font-script text-4xl text-hot-pink">legal</p>
          <h1 className="mt-2 font-display font-extrabold text-5xl md:text-6xl leading-[0.95]">
            Privacy policy
          </h1>
          <p className="mt-4 text-sm text-ink/60">Last updated {updated}</p>

          <div className="mt-10 space-y-8 text-base leading-8 text-ink/80 [&_h2]:font-display [&_h2]:font-bold [&_h2]:text-2xl [&_h2]:text-ink [&_h2]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2">
            <section>
              <p>
                This policy explains what information ClickMasters receives
                through {site.url.replace("https://", "")}, why, and what you
                can ask us to do with it. If anything here is unclear, email{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="text-hot-pink underline"
                >
                  {site.email}
                </a>
                .
              </p>
            </section>

            <section>
              <h2>Information you send us</h2>
              <p>
                When you contact us by email, phone, or WhatsApp, we receive
                what you choose to share: usually your name, contact details,
                and a description of your project. We use it to reply, prepare
                an estimate, and manage any work you ask us to do.
              </p>
              <p className="mt-3">
                The form on the contact page does not store or send your message
                itself. It opens your own email app with the message addressed
                to us, and nothing reaches us until you send that email.
              </p>
            </section>

            <section>
              <h2>Analytics</h2>
              <p>
                We may use Google Analytics 4 to understand which pages are
                visited and how people find the site. Google Analytics uses
                cookies and collects information such as pages viewed, device
                and browser type, approximate location, and referring website.
                We use these reports in aggregate to improve the site, not to
                identify individual visitors. You can block analytics cookies in
                your browser settings or with Google&apos;s opt-out browser
                add-on.
              </p>
            </section>

            <section>
              <h2>Server logs and browser storage</h2>
              <p>
                Like most websites, our web server records standard request
                details, such as IP address, browser type, the page requested,
                and the time, to operate and secure the site. The homepage also
                stores a small flag in your browser&apos;s session storage so
                its intro animation plays only once per visit; it contains no
                personal information.
              </p>
            </section>

            <section>
              <h2>Third-party services</h2>
              <ul>
                <li>
                  WhatsApp, if you choose to message us there, processes your
                  messages under its own privacy policy.
                </li>
                <li>
                  Google Analytics, when enabled, processes analytics data under
                  Google&apos;s privacy policy.
                </li>
              </ul>
            </section>

            <section>
              <h2>Sharing and retention</h2>
              <p>
                We do not sell your personal information. We share it only with
                the service providers needed to run the site and our
                communication, or where the law requires it. We keep project
                correspondence for as long as we need it to respond to you and
                to manage any work that follows.
              </p>
            </section>

            <section>
              <h2>Your choices</h2>
              <p>
                You can ask us what information we hold about you, ask us to
                correct it, or ask us to delete it by emailing{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="text-hot-pink underline"
                >
                  {site.email}
                </a>
                .
              </p>
            </section>

            <section>
              <h2>Changes to this policy</h2>
              <p>
                If we change how we handle information, we will update this page
                and the date at the top.
              </p>
            </section>
          </div>
        </article>
      </main>
      <BreadcrumbJsonLd
        trail={[{ name: "Privacy policy", path: "/privacy-policy" }]}
      />
      <Footer />
    </div>
  );
}
