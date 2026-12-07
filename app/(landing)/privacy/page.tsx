import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { RouteBreadcrumbJsonLd } from "@/components/seo/StructuredData";
import { withEditedSeo } from "@/lib/cms/metadata";
import { site } from "@/lib/site";

const title = "Privacy Policy | ClickMasters Mobile App Development";
const description =
  "How ClickMasters handles what you send us, the contact form, the analytics this site can use, and how to ask about or delete your data.";

const baseMetadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/privacy" },
  openGraph: { title, description, type: "website" },
};

export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo("/privacy", baseMetadata);
}

const updated = "7 December 2026";

function Email() {
  return (
    <a
      href={`mailto:${site.email}`}
      className="text-ink underline [overflow-wrap:anywhere]"
    >
      {site.email}
    </a>
  );
}

// Keep this page accurate to the code: the contact form (app/(landing)/
// contact), the optional analytics in components/analytics, and the
// dataLayer events in lib/analytics.ts. Update it when any of those change.
export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main className="px-6 lg:px-10 pt-36 pb-20">
        <article className="mx-auto max-w-3xl">
          <p className="font-script text-4xl text-pink-strong">legal</p>
          <h1 className="mt-2 font-display font-extrabold text-5xl md:text-6xl leading-[0.95]">
            Privacy policy
          </h1>
          <p className="mt-4 text-sm text-ink/60">Last updated {updated}</p>

          <div className="mt-10 space-y-8 break-words text-base leading-8 text-ink/80 [&_h2]:font-display [&_h2]:font-bold [&_h2]:text-2xl [&_h2]:text-ink [&_h2]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2">
            <section>
              <p>
                This policy explains what information ClickMasters receives
                through {site.url.replace("https://", "")}, why we receive it,
                and what you can ask us to do with it. It covers this website
                only. If we work together on a project, the written agreement
                for that project also applies. If anything here is unclear,
                email <Email />.
              </p>
            </section>

            <section>
              <h2>Information you send us</h2>
              <p>
                When you contact us by email, phone, or WhatsApp, we receive
                what you choose to share: usually your name, contact details,
                and a description of your project. We use it to reply, prepare
                an estimate, and manage any work you ask us to do. Please do not
                send passwords, health records, or payment card details through
                these channels.
              </p>
            </section>

            <section>
              <h2>The contact form</h2>
              <p>
                The form on the{" "}
                <Link href="/contact" className="text-ink underline">
                  contact page
                </Link>{" "}
                asks for your name, email address, project type, budget range,
                and a message. The website does not store these fields and does
                not send them to a server. When you press send, the site opens
                your own email app with a message addressed to us, and nothing
                reaches us until you send that email yourself. The email is then
                handled like any other email you send us.
              </p>
            </section>

            <section>
              <h2>Analytics and tag tools</h2>
              <p>
                The site is built so that the following tools can be switched
                on. Each one loads only when it is configured for this website,
                and they are not loaded otherwise:
              </p>
              <ul className="mt-3">
                <li>
                  Google Analytics 4, to count visits and see which pages are
                  read and how people find the site. It records pages viewed,
                  device and browser type, approximate location, and the
                  referring website, and it sets cookies such as{" "}
                  <code>_ga</code>.
                </li>
                <li>
                  Google Tag Manager, which loads and manages the tags above
                  from one place. Tag Manager itself does not build a profile of
                  you, but the tags it loads may set cookies.
                </li>
                <li>
                  Microsoft Clarity, to see how pages are used. It records
                  clicks, scrolling, and mouse movement, and can replay a visit
                  as a session recording and summarise it as a heatmap. Clarity
                  masks text you type into form fields by default, and it sets
                  cookies such as <code>_clck</code> and <code>_clsk</code>.
                </li>
              </ul>
              <p className="mt-3">
                We use these reports in aggregate to improve the site, not to
                identify individual visitors.
              </p>
            </section>

            <section>
              <h2>Events we record</h2>
              <p>
                When analytics is on, the site records a few named events so we
                can see which ways of contacting us are used: a valid contact
                form send, and clicks on our phone number, email address, or
                WhatsApp link. These events contain the event name, the page,
                and which link or form was used. They do not contain your name,
                your email address, or the text of your message.
              </p>
            </section>

            <section>
              <h2>Server logs</h2>
              <p>
                Like most websites, our web server records standard request
                details, such as IP address, browser type, the page requested,
                and the time, to operate and secure the site. The site itself
                does not store anything in your browser; cookies come only from
                the analytics tools above when they are on.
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
                  Google (Analytics and Tag Manager) and Microsoft (Clarity),
                  when enabled, process data under their own privacy policies
                  and may process it outside your country.
                </li>
                <li>
                  Your email or phone provider handles anything you send through
                  them.
                </li>
              </ul>
            </section>

            <section>
              <h2>Your choices</h2>
              <p>
                You can block or delete cookies in your browser settings,
                install Google&apos;s opt-out browser add-on for Google
                Analytics, or use a content blocker. The site still works
                without analytics. You can also ask us what information we hold
                about you, ask us to correct it, or ask us to delete it by
                emailing <Email />.
              </p>
            </section>

            <section>
              <h2>Sharing, retention and security</h2>
              <p>
                We do not sell your personal information. We share it only with
                the service providers needed to run the site and our
                communication, or where the law requires it. We keep project
                correspondence for as long as we need it to respond to you and
                to manage any work that follows. The site is served only over
                HTTPS.
              </p>
            </section>

            <section>
              <h2>Changes to this policy</h2>
              <p>
                If we change how we handle information, for example by turning
                on a new tool, we will update this page and the date at the top.
                Our{" "}
                <Link href="/terms" className="text-ink underline">
                  terms of use
                </Link>{" "}
                cover the rest of the site.
              </p>
            </section>
          </div>
        </article>
      </main>
      <RouteBreadcrumbJsonLd path="/privacy" />
      <Footer />
    </div>
  );
}
