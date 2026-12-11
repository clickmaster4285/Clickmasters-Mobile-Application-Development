import type { LongformFaq, LongformSection, Photo } from "./longform";

/**
 * Body and FAQs of the App Lifecycle Services category page
 * (/services/app-lifecycle). Content from the App Lifecycle Services section
 * package (December 11, 2026). It summarizes and links out: scope, pricing
 * factors and the long FAQs stay on the maintenance and modernization pages.
 * The only first-person claims (support after launch, apps built by other
 * teams, support terms agreed in writing) come from those pages.
 */
const BASE = "/services/app-lifecycle";
const MAINTENANCE = `${BASE}/app-maintenance`;
const MODERNIZATION = `${BASE}/app-modernization`;

const asset = (name: string, alt: string, width: number, height: number) =>
  ({
    src: `/assets/services/lifecycle/${name}.webp`,
    alt,
    width,
    height,
  }) satisfies Photo;

export const appLifecycleSections: LongformSection[] = [
  {
    id: "app-lifecycle-services",
    kicker: "App Lifecycle Services",
    heading:
      "App Lifecycle Services to Maintain, Improve, and Modernize Your Mobile Applications",
    tone: "white",
    blocks: [
      {
        type: "p",
        lead: true,
        text: "Launching an app is the start of its life, not the end of the project. Apple and Google release major OS versions every year, app stores raise their requirements, and the SDKs and libraries inside your app keep changing. Your business changes too: new products, new integrations, new kinds of users. An app that nobody looks after slowly stops fitting the devices it runs on and the business it serves.",
      },
      {
        type: "p",
        text: "App lifecycle services keep a live app healthy and moving forward. Maintenance and support keeps the app stable, compatible and secure from one release to the next. Modernization upgrades the parts that hold it back, such as aging architecture, outdated frameworks or a dated interface, without throwing away what still works. ClickMasters supports apps after launch, whether we built them or another team did, alongside our [mobile app development](/services/mobile-app-development) work.",
      },
      {
        type: "cards",
        columns: 2,
        items: [
          {
            title: "Mobile App Maintenance and Support Services",
            image: asset(
              "card-app-maintenance-support",
              "Developer typing on a laptop with code open in an editor, maintaining a mobile app",
              1200,
              675,
            ),
            body: [
              "Maintenance is the planned, ongoing work that keeps an app working as intended. It covers four kinds of work: fixing defects, adapting to OS and platform changes, keeping dependencies current, and making small improvements based on how people use the app. Planned, regular work costs less and disrupts users less than emergency fixes after something breaks.",
            ],
            bullets: [
              {
                label: "Bug investigation and fixes:",
                text: "reproducing reported issues, finding the root cause and releasing tested fixes.",
              },
              {
                label: "iOS and Android compatibility updates:",
                text: "preparing for new OS versions, devices and store policy changes.",
              },
              {
                label: "Dependency and framework updates:",
                text: "keeping SDKs, libraries and frameworks current before they become security or compatibility risks.",
              },
              {
                label: "Performance and stability monitoring:",
                text: "reviewing crash reports and slow screens, then fixing the causes.",
              },
              {
                label: "Existing feature improvements:",
                text: "small, well-tested changes to features users already rely on.",
              },
              {
                text: "Response times and coverage hours are agreed in writing for each support plan; there are no one-size-fits-all promises.",
              },
            ],
            link: `Learn more about our [mobile app maintenance and support services](${MAINTENANCE}).`,
          },
          {
            title:
              "Mobile App Modernization Services for Evolving Business Needs",
            image: asset(
              "card-app-modernization",
              "Two developers reviewing code on multiple monitors while planning an app modernization",
              1200,
              675,
            ),
            body: [
              "Modernization upgrades an existing app when its foundation no longer supports what the business needs: features take too long to build, old frameworks block OS updates, or the design feels dated next to competitors. It starts with an assessment of the code, architecture and backend, so the decision is based on evidence rather than frustration.",
            ],
            bullets: [
              {
                label: "Legacy app assessment:",
                text: "what to keep, what to refactor and what to replace.",
              },
              {
                label: "Architecture improvements and code refactoring:",
                text: "making the codebase easier to change, test and scale.",
              },
              {
                label: "Framework and technology migration:",
                text: "for example, older native code to Swift or Kotlin, or a move to a cross-platform framework where it fits.",
              },
              {
                label: "Backend and API modernization:",
                text: "replacing fragile [backend](/services/app-design-engineering/backend-development) services and [API integrations](/services/app-design-engineering/api-development) that limit the app.",
              },
              {
                label: "UI/UX and feature updates:",
                text: "a [UI/UX redesign](/services/app-design-engineering/mobile-app-design) and updated features where the current experience holds users back.",
              },
              {
                label:
                  "Performance, scalability and maintainability improvements",
                text: "that make future work faster.",
              },
            ],
            link: `Learn more about our [mobile app modernization services](${MODERNIZATION}).`,
          },
        ],
      },
      {
        type: "p",
        text: "Modernization rarely means a complete rebuild. Most projects keep the parts that work and upgrade the rest in phases, so the app stays live and users keep their data throughout. A rebuild makes sense only when the assessment shows that most of the code would have to change anyway.",
      },
    ],
  },
  {
    id: "maintenance-vs-modernization",
    kicker: "Compare",
    heading: "Maintenance or Modernization: Which Does Your App Need?",
    tone: "cream",
    blocks: [
      {
        type: "p",
        lead: true,
        text: "Both services work on apps that are already in use, but they solve different problems.",
      },
      {
        type: "table",
        caption: "App maintenance and support compared with app modernization",
        columns: ["", "App Maintenance & Support", "App Modernization"],
        rows: [
          [
            "Goal",
            "Keep the app updated, stable and working as intended",
            "Upgrade the app when its architecture, technology or design no longer fits",
          ],
          [
            "Typical work",
            "Bug fixes, OS updates, dependency updates, monitoring, small improvements",
            "Assessment, refactoring, framework migration, backend and UI/UX upgrades",
          ],
          [
            "Rhythm",
            "Ongoing, release by release",
            "A planned project, usually delivered in phases",
          ],
          [
            "Changes to the app",
            "Small, low-risk changes",
            "Larger structural changes, made step by step",
          ],
          [
            "Good sign you need it",
            "The app works but needs regular care",
            "The app works, but it is getting harder and slower to change",
          ],
        ],
      },
      {
        type: "image",
        photo: asset(
          "app-maintenance-vs-modernization",
          "Comparison of app maintenance and support with app modernization",
          1600,
          900,
        ),
      },
      {
        type: "p",
        text: "The two complement each other. Maintenance often reveals when modernization is due: fixes take longer, the same issues keep returning, or an OS update can't be supported without major changes. After modernization, regular maintenance keeps the improved app from aging the same way.",
      },
    ],
  },
  {
    id: "when-to-use",
    kicker: "When it fits",
    heading: "When Businesses Turn to App Lifecycle Services",
    tone: "white",
    blocks: [
      {
        type: "p",
        lead: true,
        text: "These are common situations where an existing app needs lifecycle support:",
      },
      {
        type: "list",
        columns: 2,
        items: [
          {
            label: "The app is falling behind:",
            text: "it looks and behaves like an app from several years ago.",
          },
          {
            label: "OS updates cause problems:",
            text: "screens break, permissions stop working or store submissions are rejected after a new iOS or Android release.",
          },
          {
            label: "The same issues keep coming back:",
            text: "crashes and bugs are fixed, then reappear in another form.",
          },
          {
            label: "The codebase is slow to work with:",
            text: "small changes take weeks, and developers avoid parts of the code.",
          },
          {
            label: "The interface feels dated:",
            text: "users compare it with newer apps and expect more.",
          },
          {
            label: "Legacy technology blocks progress:",
            text: "an unsupported framework or old backend makes new features impractical.",
          },
          {
            label: "New requirements don't fit:",
            text: "the app was not designed for the integrations, users or volume the business now needs.",
          },
          {
            label: "Older features are hard to keep alive:",
            text: "nobody on the team fully understands how they work.",
          },
        ],
      },
      {
        type: "p",
        text: "Lifecycle services suit businesses that run established mobile apps, startups that need support after launch, companies with outdated mobile platforms, and teams planning to expand an existing app instead of starting over. They also suit apps built by another agency or by developers who are no longer available.",
      },
    ],
  },
  {
    id: "engagement",
    kicker: "Process",
    heading: "How an App Lifecycle Engagement Works",
    tone: "dark",
    blocks: [
      {
        type: "p",
        lead: true,
        text: "A typical engagement follows these stages, adapted to the app and its condition.",
      },
      {
        type: "image",
        photo: asset(
          "app-lifecycle-process",
          "Six-step app lifecycle engagement process from application review to ongoing review",
          1600,
          900,
        ),
      },
      {
        type: "steps",
        items: [
          {
            title: "Application review and requirement assessment",
            body: "Understand the app's purpose, users, known issues, business goals and constraints, including what must not change.",
          },
          {
            title: "Technical evaluation",
            body: "Review the code, architecture, dependencies, crash and performance data, and the backend the app relies on.",
          },
          {
            title: "Maintenance or modernization planning",
            body: "Decide whether the app needs ongoing maintenance, targeted modernization or both, then prioritize the work and plan the phases and risks.",
          },
          {
            title: "Implementation and improvements",
            body: "Make the fixes, updates, refactoring or migration in small, reviewable releases.",
          },
          {
            title: "Testing and validation",
            body: "Run regression and device testing before every release, so changes don't break what already works. See [testing and QA](/services/quality-testing/mobile-app-testing).",
          },
          {
            title: "Ongoing review and future recommendations",
            body: "Monitor the app after release, plan for upcoming OS changes and recommend the next priorities.",
          },
        ],
      },
    ],
  },
  {
    id: "benefits",
    kicker: "Benefits",
    heading: "What Lifecycle Support Does for Your App",
    tone: "cream",
    blocks: [
      {
        type: "p",
        lead: true,
        text: "Maintenance and modernization don't guarantee specific results, but done well they typically lead to:",
      },
      {
        type: "list",
        columns: 2,
        items: [
          {
            label: "Improved reliability,",
            text: "with fewer crashes and recurring issues.",
          },
          {
            label: "Better compatibility",
            text: "with new OS versions, devices and store requirements.",
          },
          {
            label: "A better user experience,",
            text: "through faster screens and a more current interface.",
          },
          {
            label: "Easier future updates,",
            text: "because the code is cleaner and better documented.",
          },
          {
            label: "Less technical debt,",
            text: "with fewer workarounds building up over time.",
          },
          {
            label: "Closer alignment with the business,",
            text: "as the app keeps pace with new requirements.",
          },
          {
            label: "Room to grow,",
            text: "with an architecture that can take on new features and more users.",
          },
        ],
      },
      {
        type: "cta",
        text: "Keep your app reliable, current and ready for what's next. Tell us about your app, and we'll recommend whether maintenance, modernization or both make sense.",
        primaryLabel: "Discuss Your App Requirements",
        secondaryLabel: "Explore App Maintenance & Support",
        secondaryHref: MAINTENANCE,
      },
    ],
  },
];

export const appLifecycleFaqs: LongformFaq[] = [
  {
    q: "What are mobile app maintenance services?",
    a: "Mobile app maintenance services are the ongoing work that keeps a live app stable, compatible and secure: fixing bugs, updating for new iOS and Android versions, keeping SDKs and libraries current, monitoring crashes and performance, and making small improvements to existing features.",
  },
  {
    q: "Why does a mobile application need ongoing maintenance?",
    a: "Because everything around the app keeps changing. New OS versions, devices, store rules and third-party SDK updates can break features that worked at launch. Regular maintenance catches these changes early, when they are cheaper to fix and before users notice.",
  },
  {
    q: "What is the difference between app maintenance and app modernization?",
    a: "Maintenance keeps an existing app working as intended through fixes and updates. Modernization makes larger, planned changes to its architecture, technology, design or features when the current foundation no longer meets business needs.",
  },
  {
    q: "When should a business consider modernizing an existing mobile app?",
    a: "Consider modernization when small changes take too long, the same problems keep returning, an outdated framework blocks OS or store updates, the interface feels dated, or the app can't support new features and integrations the business needs.",
  },
  {
    q: "Can an existing mobile application be upgraded without rebuilding it?",
    a: "Usually, yes. Most modernization projects keep the parts that work and upgrade the rest in phases, for example refactoring one module, migrating a framework or replacing a backend service. A full rebuild is worth it only when an assessment shows most of the code would have to change anyway.",
  },
  {
    q: "Do mobile app maintenance services include updates and bug fixes?",
    a: "Yes. Bug fixes and updates are the core of maintenance, along with OS compatibility work, dependency updates and performance monitoring. The exact scope, response times and hours are agreed in each support plan.",
  },
  {
    q: "How can app modernization improve an existing application?",
    a: "It can make the app faster and more stable, easier and cheaper to change, compatible with current platforms, and better looking and easier to use. It also lets the app support features, integrations and user volumes the original design couldn't.",
  },
];
