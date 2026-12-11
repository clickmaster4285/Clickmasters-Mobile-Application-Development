import {
  checkLongformLinks,
  type LongformHead,
  type LongformPage,
} from "./longform";
import { qualityTestingSections } from "./category-quality-testing";
import {
  appLifecycleFaqs,
  appLifecycleSections,
} from "./category-app-lifecycle";

/**
 * Service category pages: a hub for one group of services, with the
 * services nested under its URL (/services/<category>/<service>). Rendered
 * by the services catch-all route with LongformTemplate.
 *
 * App Design & Engineering: content from the App Design & Engineering
 * section package (December 11, 2026), published as its own page. Cards
 * stay at summary level and link out, so the three service pages remain
 * the ranking pages for their own keywords. No FAQs, prices or invented
 * claims. Backend stacks, "your own cloud account", REST and GraphQL come
 * from the live backend and API pages.
 */
export type ServiceCategoryPage = {
  path: string;
  title: string;
  description: string;
  og: {
    title: string;
    description: string;
    image: { url: string; width: number; height: number; alt: string };
  };
  head: LongformHead;
  content: LongformPage;
};

const BASE = "/services/app-design-engineering";

const photo = (src: string, alt: string) => ({
  src,
  alt,
  width: 1200,
  height: 675,
});
const diagram = (name: string, alt: string) => ({
  src: `/assets/services/design-engineering/${name}.webp`,
  alt,
  width: 1600,
  height: 900,
});

const appDesignEngineering: ServiceCategoryPage = {
  path: BASE,
  title: "Mobile App Design & Engineering Services | ClickMasters",
  description:
    "Mobile app design and engineering services: UI/UX design, backend development and API integration, planned together for reliable iOS and Android apps.",
  og: {
    title: "App Design & Engineering Services | ClickMasters",
    description:
      "From intuitive interfaces to reliable backends and API integrations: the design and engineering behind mobile apps that work.",
    image: {
      url: "/assets/services/design-engineering/app-design-engineering-og.jpg",
      width: 1200,
      height: 630,
      alt: "Diagram showing how UI/UX design, backend engineering and API integration work together",
    },
  },
  head: {
    section: "services",
    navLabel: "App Design & Engineering",
    eyebrow: "App Design & Engineering",
    h1: "App Design & Engineering Services for Powerful Mobile Experiences",
    intro: [
      "A mobile app succeeds or fails on two things users rarely see separately: how it feels to use, and how reliably it works underneath. Our app design and engineering services cover both, from the screens people tap to the servers and integrations that make each tap do something.",
    ],
  },
  content: {
    path: BASE,
    breadcrumbName: "App Design & Engineering",
    hero: {
      image: diagram(
        "design-backend-api-how-they-work-together",
        "Diagram of a shopping app showing how UI/UX design, backend engineering and API integration connect, with requests flowing from the app to the backend and out to services",
      ),
      cta: {
        primaryLabel: "Discuss Your Project",
        secondaryLabel: "Explore the Services",
        secondaryHref: "#services",
      },
      trust: [
        "NDA before you share details",
        "Reply within 24 hours",
        "Backends built in your own cloud account",
      ],
    },
    sections: [
      {
        id: "overview",
        kicker: "Overview",
        heading: "Design and Engineering, Planned Together",
        tone: "cream",
        blocks: [
          {
            type: "p",
            lead: true,
            text: "Design decides whether people can find what they need, finish a task and come back. A clear interface reduces support requests and abandoned sign-ups. Backend engineering keeps accounts, data and business rules secure and consistent as usage grows. APIs connect the app to everything else it depends on: payments, sign-in providers, CRMs, shipping and analytics.",
          },
          {
            type: "p",
            text: "These parts depend on each other. A checkout screen is only as good as the order logic behind it and the payment integration it calls. Planning them together means fewer surprises late in the project, and an app that is easier to maintain and extend after launch.",
          },
        ],
      },
      {
        id: "services",
        kicker: "Services",
        heading: "Our App Design & Engineering Services",
        tone: "white",
        blocks: [
          {
            type: "cards",
            columns: 3,
            items: [
              {
                title: "Mobile App UI/UX Design",
                image: photo(
                  "/assets/services/design/mobile-app-design-services-hero.webp",
                  "Person holding a smartphone showing a travel app design in front of a laptop displaying app screens",
                ),
                body: [
                  "Good mobile design starts with how people actually use your app, not how a screen looks in isolation. We research users and tasks, map the key user journeys, and turn them into wireframes and clickable prototypes you can test before development begins.",
                  "From there we design the interface: navigation built for thumbs and small screens, a reusable design system that keeps every screen consistent, and layouts that respect iOS and Android conventions. Usability and accessibility are built in from the start: readable text, sufficient contrast, clear labels and support for larger text sizes.",
                ],
                link: "Learn more about our [Mobile App UI/UX Design Services](/services/app-design-engineering/mobile-app-design).",
              },
              {
                title: "Mobile Backend Development",
                image: photo(
                  "/assets/services/backend/mobile-backend-development-services-hero.webp",
                  "Developer writing backend code on a laptop at a bright workspace",
                ),
                body: [
                  "The backend is where an app's data and rules live. We design backend architecture around what the app needs to do: a database structured for your data, user authentication and role-based authorization, and server-side business logic for orders, bookings or balances, kept off the device where it can't be tampered with.",
                  "We plan data synchronization so the app works sensibly on weak connections, and choose a cloud setup that fits current usage and can scale as it grows. Security is part of the design: encrypted connections, careful handling of secrets and access limited to what each user needs. Backends are built in your own cloud account, using stacks such as Node.js, Python, Kotlin and Go.",
                ],
                link: "Learn more about our [Mobile Backend Development Services](/services/app-design-engineering/backend-development).",
              },
              {
                title: "API Development & Integration",
                image: photo(
                  "/assets/services/api/api-development-integration-services-hero.webp",
                  "Two developers working on API code at desktop monitors in a bright office",
                ),
                body: [
                  "APIs are how an app talks to its own backend and to the outside world. We build custom APIs, usually REST and GraphQL where it suits the data, with clear contracts so the app and server teams can work in parallel.",
                  "We connect the third-party services your business relies on, including payment gateways, sign-in and identity providers, CRM and ERP systems, maps and messaging. Behind each connection is careful request and response handling: authentication, input validation, sensible timeouts and retries, and clear error messages, so a slow or failing service doesn't break the user's experience.",
                ],
                link: "Learn more about our [API Development & Integration Services](/services/app-design-engineering/api-development).",
              },
            ],
          },
        ],
      },
      {
        id: "how-they-connect",
        kicker: "How it fits together",
        heading: "Connecting Design, Backend Engineering and API Integration",
        tone: "cream",
        blocks: [
          {
            type: "p",
            lead: true,
            text: "Consider a customer-facing shopping app. To let someone browse, sign in and pay, it typically needs:",
          },
          {
            type: "list",
            items: [
              {
                label: "UI/UX design",
                text: "to create the product, cart and checkout screens, and a user journey that makes buying quick and clear.",
              },
              {
                label: "Backend engineering",
                text: "to manage user accounts, the product catalog, orders and the business rules behind prices, stock and promotions.",
              },
              {
                label: "API integration",
                text: "to connect payments, sign-in, shipping updates and analytics.",
              },
            ],
          },
          {
            type: "p",
            text: "Each layer shapes the others. A design that shows real-time stock needs a backend that can provide it and an API that delivers it quickly. A payment provider's requirements affect both the checkout screens and the order logic. Planning these together avoids redesigns late in the project and keeps responsibilities clear: the app handles presentation, the backend owns data and rules, and integrations sit behind well-defined APIs.",
          },
          {
            type: "p",
            text: "Not every app needs the same architecture. A simple content app may use a managed backend service and a few integrations; a marketplace or fintech app may need custom services, background jobs and many external connections. The right setup depends on what the app must do, how many people use it and what systems it has to work with.",
          },
        ],
      },
      {
        id: "benefits",
        kicker: "Benefits",
        heading:
          "Building Better Mobile Applications Through Design and Engineering",
        tone: "white",
        blocks: [
          {
            type: "p",
            lead: true,
            text: "When design and engineering are planned together, businesses typically get:",
          },
          {
            type: "list",
            columns: 2,
            items: [
              {
                label: "Better user experiences:",
                text: "flows designed around real tasks and backed by data that loads when users need it.",
              },
              {
                label: "Consistent interfaces:",
                text: "a shared design system keeps screens, components and behavior uniform across the app.",
              },
              {
                label: "Reliable data management:",
                text: "a well-structured database and server-side rules keep information accurate across devices.",
              },
              {
                label: "Stronger integration capabilities:",
                text: "clean APIs make it easier to add payment methods, partners or internal systems later.",
              },
              {
                label: "Maintainable architecture:",
                text: "clear separation between app, backend and integrations makes changes safer.",
              },
              {
                label: "Room for changing requirements:",
                text: "a system designed in modules can grow with new features instead of being rebuilt.",
              },
              {
                label: "Better planning:",
                text: "designing screens and data together exposes gaps and costs early, when they're cheapest to fix.",
              },
              {
                label: "More structured engineering:",
                text: "shared contracts, documented decisions and testable components.",
              },
            ],
          },
        ],
      },
      {
        id: "approach",
        kicker: "Approach",
        heading: "Our Design & Engineering Approach",
        tone: "dark",
        blocks: [
          {
            type: "image",
            photo: diagram(
              "design-engineering-approach-steps",
              "Eight-step design and engineering approach from requirements to deployment and support",
            ),
          },
          {
            type: "steps",
            items: [
              {
                title: "Understand business and user requirements",
                body: "We learn who the app serves, what they need to do and how the business measures success.",
              },
              {
                title: "Plan application architecture",
                body: "We decide what runs on the device, what runs on the server and which outside services are involved.",
              },
              {
                title: "Design user interfaces and journeys",
                body: "Wireframes, prototypes and final screens, tested with real tasks before code is written.",
              },
              {
                title: "Plan backend and database requirements",
                body: "Data models, user roles, business rules, hosting and expected growth.",
              },
              {
                title: "Develop APIs and integrations",
                body: "API contracts are agreed first, then the endpoints and third-party connections are built.",
              },
              {
                title: "Connect application components",
                body: "The app, backend and integrations are wired together and checked end to end.",
              },
              {
                title: "Test functionality and user experience",
                body: "Features, data flows, error handling and usability are tested across devices.",
              },
              {
                title: "Prepare for deployment and ongoing support",
                body: "Store release, monitoring and a plan for updates after launch.",
              },
            ],
          },
        ],
      },
      {
        id: "related",
        kicker: "Related services",
        heading: "Related Services",
        tone: "cream",
        blocks: [
          {
            type: "p",
            lead: true,
            text: "Design and engineering are part of every app we build. Explore the services they support:",
          },
          {
            type: "list",
            columns: 2,
            items: [
              {
                text: "[Mobile app development services](/services/mobile-app-development), from planning to launch",
              },
              {
                text: "[Custom app development](/services/mobile-app-development/custom-app-development) for products built around your workflows",
              },
              {
                text: "[iOS app development](/services/mobile-app-development/ios-app-development) and [Android app development](/services/mobile-app-development/android-app-development) for native apps",
              },
              {
                text: "[Cross-platform development](/services/mobile-app-development/cross-platform-app-development), including [Flutter](/services/mobile-app-development/flutter-app-development) and [React Native](/services/mobile-app-development/react-native-app-development)",
              },
              {
                text: "[Mobile app testing and QA](/services/quality-testing/mobile-app-testing) to validate every layer before release",
              },
              {
                text: "[App maintenance and support](/services/app-lifecycle/app-maintenance) to keep the design, backend and integrations current after launch",
              },
            ],
          },
        ],
      },
    ],
    faqHeading: "",
    faqs: [],
    finalCta: {
      primaryLabel: "Discuss Your Project",
      heading: "Need Design and Engineering for Your Mobile Application?",
      body: "From intuitive mobile interfaces to reliable backend architecture and seamless API integrations, explore the capabilities needed to bring your application together.",
      points: [
        "Share your requirements under NDA",
        "Get a recommended design and architecture approach",
        "Hear back within 24 hours",
      ],
      secondaryLabel: "Explore All Services",
      secondaryHref: "/services",
    },
    schema: {
      name: "App Design & Engineering Services",
      serviceType: "Mobile app design and engineering",
      description:
        "Mobile app UI/UX design, backend development and API development and integration, planned together for reliable iOS and Android applications.",
      image:
        "/assets/services/design-engineering/design-backend-api-how-they-work-together.webp",
      parent: { name: "Mobile App Development Services", path: "/services" },
      itemList: [
        { name: "Mobile App UI/UX Design", path: `${BASE}/mobile-app-design` },
        {
          name: "Mobile Backend Development",
          path: `${BASE}/backend-development`,
        },
        {
          name: "API Development & Integration",
          path: `${BASE}/api-development`,
        },
      ],
    },
  },
};

const QA = "/services/quality-testing";

const qualityTesting: ServiceCategoryPage = {
  path: QA,
  title: "Mobile App Quality & Testing Services | ClickMasters",
  description:
    "Mobile app quality assurance and testing: functional, compatibility, performance and regression testing on real devices for reliable iOS and Android apps.",
  og: {
    title: "Quality & Testing Services | ClickMasters",
    description:
      "Structured QA for iOS and Android apps: manual and automated testing on real devices and emulators, with release readiness reviews.",
    image: {
      url: "/assets/services/testing/quality-testing-og.jpg",
      width: 1200,
      height: 630,
      alt: "Person tapping through an app on a smartphone, checking a build before release",
    },
  },
  head: {
    section: "services",
    navLabel: "Quality & Testing",
    eyebrow: "Quality & Testing",
    h1: "Mobile App Quality Assurance and Testing Services",
    intro: [
      "Quality assurance is how you find crashes, broken flows and device problems before your users do. Our QA services cover functional, compatibility, performance, usability and regression testing for iOS and Android apps, on real devices and emulators, from requirements review to the final release check.",
    ],
  },
  content: {
    path: QA,
    breadcrumbName: "Quality & Testing",
    hero: {
      image: {
        src: "/assets/services/testing/mobile-app-quality-testing-overview.webp",
        alt: "Person tapping through an app on a smartphone with a laptop on the desk behind, checking a build before release",
        width: 1200,
        height: 675,
      },
      cta: {
        primaryLabel: "Discuss Your Testing Requirements",
        secondaryLabel: "Explore Mobile App Testing",
        secondaryHref: `${QA}/mobile-app-testing`,
      },
      trust: [
        "NDA before you share details",
        "Reply within 24 hours",
        "We also test apps built by other teams",
      ],
    },
    sections: qualityTestingSections,
    faqHeading: "",
    faqs: [],
    finalCta: {
      primaryLabel: "Discuss Your Testing Requirements",
      heading: "Ready to Test Your Mobile Application?",
      body: "Tell us about your app and release plans, and we'll recommend a testing approach that fits your risk and schedule.",
      points: [
        "Share your app details under NDA",
        "Get a recommended test plan and device matrix",
        "Hear back within 24 hours",
      ],
      secondaryLabel: "Explore All Services",
      secondaryHref: "/services",
    },
    schema: {
      name: "Mobile App Quality & Testing Services",
      serviceType: "Mobile app quality assurance and testing",
      description:
        "Functional, compatibility, performance, usability, integration and regression testing for iOS and Android apps, on real devices and emulators.",
      image:
        "/assets/services/testing/mobile-app-quality-testing-overview.webp",
      parent: { name: "Mobile App Development Services", path: "/services" },
      itemList: [
        { name: "Mobile App Testing & QA", path: `${QA}/mobile-app-testing` },
      ],
    },
  },
};

const LIFECYCLE = "/services/app-lifecycle";

const appLifecycle: ServiceCategoryPage = {
  path: LIFECYCLE,
  title: "App Lifecycle Services: Maintenance & Modernization | ClickMasters",
  description:
    "App lifecycle services for live mobile apps: maintenance and support, OS compatibility updates, and modernization of legacy iOS and Android apps.",
  og: {
    title: "App Lifecycle Services | ClickMasters",
    description:
      "Keep a live app stable with maintenance and support, and upgrade what holds it back with phased app modernization.",
    image: {
      url: "/assets/services/lifecycle/app-lifecycle-og.jpg",
      width: 1200,
      height: 630,
      alt: "Comparison of app maintenance and support with app modernization",
    },
  },
  head: {
    section: "services",
    navLabel: "App Lifecycle Services",
    eyebrow: "App Lifecycle Services",
    h1: "App Lifecycle Services: Mobile App Maintenance and Modernization",
    intro: [
      "Keep a live app stable, compatible and secure, and upgrade the parts that hold it back. Our app lifecycle services cover ongoing maintenance and support and phased modernization for iOS and Android apps, whether we built them or another team did.",
    ],
  },
  content: {
    path: LIFECYCLE,
    breadcrumbName: "App Lifecycle Services",
    hero: {
      image: {
        src: "/assets/services/lifecycle/app-maintenance-vs-modernization.webp",
        alt: "Diagram comparing app maintenance and support, which keeps an app working, with app modernization, which changes what no longer fits",
        width: 1600,
        height: 900,
      },
      cta: {
        primaryLabel: "Discuss Your App Requirements",
        secondaryLabel: "Compare the Services",
        secondaryHref: "#maintenance-vs-modernization",
      },
      trust: [
        "NDA before you share details",
        "Reply within 24 hours",
        "We support apps built by other teams",
      ],
    },
    sections: appLifecycleSections,
    faqHeading: "App Lifecycle Services: Frequently Asked Questions",
    faqs: appLifecycleFaqs,
    finalCta: {
      primaryLabel: "Discuss Your App Requirements",
      heading: "Keep Your App Reliable, Current and Ready for What's Next",
      body: "Tell us about your app, and we'll recommend whether maintenance, modernization or both make sense.",
      points: [
        "Share your app details under NDA",
        "Get a recommendation: maintenance, modernization or both",
        "Hear back within 24 hours",
      ],
      secondaryLabel: "Explore App Modernization",
      secondaryHref: `${LIFECYCLE}/app-modernization`,
    },
    schema: {
      name: "App Lifecycle Services",
      serviceType: "Mobile app maintenance and modernization",
      description:
        "Ongoing maintenance and support and phased modernization for live iOS and Android apps.",
      image: "/assets/services/lifecycle/app-maintenance-vs-modernization.webp",
      parent: { name: "Mobile App Development Services", path: "/services" },
      itemList: [
        {
          name: "App Maintenance & Support",
          path: `${LIFECYCLE}/app-maintenance`,
        },
        { name: "App Modernization", path: `${LIFECYCLE}/app-modernization` },
      ],
    },
  },
};

export const serviceCategoryPages: ServiceCategoryPage[] = [
  appDesignEngineering,
  qualityTesting,
  appLifecycle,
];

export function getServiceCategoryPage(path: string) {
  return serviceCategoryPages.find((page) => page.path === path);
}

for (const page of serviceCategoryPages) checkLongformLinks(page.content);
