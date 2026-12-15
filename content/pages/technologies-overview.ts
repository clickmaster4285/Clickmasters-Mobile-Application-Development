import {
  checkLongformLinks,
  type Card,
  type LabelText,
  type LongformHead,
  type LongformPage,
} from "./longform";
import { techStack, type TechCategory } from "./tech-stack";

/**
 * Technology Stack pillar (/technologies). Built from the Technology Stack
 * pillar SEO brief (December 15, 2026). It targets "technology stack for
 * mobile app development" and introduces seven categories.
 *
 * The technology lists come from content/pages/tech-stack.ts, the same data
 * the Technologies mega menu uses, so the two never drift apart. Each
 * category card keeps the anchor id the menu links to (/technologies#languages
 * and so on).
 *
 * The brief proposes seven future category pillar pages
 * (/technologies/programming-languages, /technologies/mobile-frameworks, ...).
 * They do not exist yet, so the cards name the planned guide without a link;
 * see CATEGORY_PAGES to switch the links on once each page is live.
 *
 * Images: public/assets/technologies (see ./CREDITS.md). No claim that every
 * listed technology is used on every project; no clients, statistics or
 * certifications.
 */

const A = "/assets/technologies";

const photo = (name: string, alt: string) => ({
  src: `${A}/${name}.webp`,
  alt,
  width: 1376,
  height: 768,
});

const illustration = (name: string, alt: string) => ({
  src: `${A}/${name}.webp`,
  alt,
  width: 960,
  height: 640,
});

export const technologiesOverviewHead: LongformHead = {
  section: "technologies",
  navLabel: "Technologies",
  eyebrow: "Technology stack",
  h1: "Technology Stack for Modern Mobile App Development",
  intro: [
    "Every mobile app runs on a technology stack: the programming languages, mobile frameworks, frontend and backend technologies, cloud infrastructure, databases and, increasingly, emerging technologies such as AI that together turn an idea into a working product.",
    "Choosing that stack well affects how fast you can launch, how the app performs, how secure it is and what it costs to maintain for years. This page explains each layer and how ClickMasters chooses the right combination for your app.",
  ],
};

/**
 * Planned category pillar pages from the brief. Set `live: true` once a page
 * exists (and is in paths.ts) to turn the card's closing line into a link.
 */
const CATEGORY_PAGES: Record<string, { path: string; live: boolean }> = {
  languages: { path: "/technologies/programming-languages", live: true },
  "mobile-frameworks": {
    path: "/technologies/mobile-frameworks",
    live: true,
  },
  frontend: { path: "/technologies/frontend-technologies", live: true },
  backend: { path: "/technologies/backend-technologies", live: true },
  cloud: { path: "/technologies/cloud-infrastructure", live: true },
  databases: { path: "/technologies/databases", live: true },
  emerging: { path: "/technologies/emerging-technologies", live: false },
};

/** Where a category heading links: its own page when live, else its hub card. */
export function techCategoryHref(id: string) {
  const page = CATEGORY_PAGES[id];
  return page?.live ? page.path : `/technologies#${id}`;
}

/** Anchor text for technologies that already have a page of their own. */
const ITEM_ANCHORS: Record<string, string> = {
  Swift: "Swift app development",
  Java: "Java for Android and enterprise",
  JavaScript: "JavaScript for mobile apps",
  TypeScript: "TypeScript for app development",
  Kotlin: "Kotlin development",
  Dart: "Flutter and Dart development",
  Flutter: "Flutter app development",
  "React Native": "React Native app development",
  Ionic: "hybrid app development",
  ".NET MAUI": ".NET MAUI overview",
  "React.js": "React.js overview",
  "Next.js": "Next.js overview",
  Angular: "Angular overview",
  "Vue.js": "Vue.js overview",
  Laravel: "Laravel overview",
  ".NET": ".NET overview",
  "Microsoft Azure": "Microsoft Azure overview",
  "Google Cloud": "Google Cloud overview",
  Docker: "Docker overview",
  Kubernetes: "Kubernetes overview",
  PostgreSQL: "PostgreSQL overview",
  MySQL: "MySQL overview",
  MongoDB: "MongoDB overview",
  Redis: "Redis overview",
  "Native iOS": "iOS app development",
  "Native Android": "Android app development",
  "Node.js": "Node.js development",
  Django: "Python and Django development",
  AWS: "AWS development",
  Firebase: "Firebase development",
  "Firebase Firestore": "Firestore with Firebase",
  "Artificial Intelligence": "AI-powered mobile apps",
};

/** Category copy: what the layer does and where it is used. */
const CATEGORY_COPY: Record<
  string,
  { role: string; useCases: string; image: { name: string; alt: string } }
> = {
  languages: {
    role: "Programming languages are how application logic, business rules and platform features are written. The language follows the platform and the job: Swift and Kotlin for native mobile, Dart for Flutter, JavaScript and TypeScript across React Native, web and Node.js, and Python for data-heavy services.",
    useCases:
      "Typical uses: native app features, shared cross-platform code, backend services, data processing and automation scripts.",
    image: {
      name: "technology-stack-programming-languages-illustration",
      alt: "Illustration for programming languages: code brackets and lines of code",
    },
  },
  "mobile-frameworks": {
    role: "Mobile frameworks decide how the app is built and rendered on each device. Native development uses each platform's own tools; cross-platform frameworks share one codebase across iOS and Android, with different trade-offs in performance, device access and maintenance.",
    useCases:
      "Typical uses: consumer apps, internal business apps, MVPs that need both stores quickly and apps with heavy device or hardware features.",
    image: {
      name: "technology-stack-mobile-frameworks-illustration",
      alt: "Illustration for mobile frameworks: two smartphones sharing one set of interface components",
    },
  },
  frontend: {
    role: "Frontend technologies build what people use in a browser. Around a mobile product, that usually means admin dashboards, customer portals, marketing sites and web versions of the app that share the same backend.",
    useCases:
      "Typical uses: admin and operations dashboards, customer and partner portals, web apps and server-rendered marketing pages.",
    image: {
      name: "technology-stack-frontend-technologies-illustration",
      alt: "Illustration for frontend technologies: a browser window with a dashboard layout",
    },
  },
  backend: {
    role: "Backend technologies run the server side: APIs the apps call, authentication and permissions, business logic, background jobs and integrations with payment, CRM, ERP and other systems.",
    useCases:
      "Typical uses: REST and GraphQL APIs, user accounts and roles, notifications, integrations, reporting and real-time features.",
    image: {
      name: "technology-stack-backend-technologies-illustration",
      alt: "Illustration for backend technologies: stacked servers connected to an API",
    },
  },
  cloud: {
    role: "Cloud and infrastructure technologies host and run the backend: compute, storage, networking, deployment pipelines and containers. They determine how the app scales under load, recovers from failure and is monitored in production.",
    useCases:
      "Typical uses: hosting APIs and databases, file and media storage, autoscaling, managed backend services, containerized deployments and CI/CD.",
    image: {
      name: "technology-stack-cloud-infrastructure-illustration",
      alt: "Illustration for cloud and infrastructure: a cloud connected to containers and servers",
    },
  },
  databases: {
    role: "Databases store and retrieve the app's data. Relational databases such as PostgreSQL and MySQL suit structured data and transactions; document and NoSQL stores such as MongoDB and Firestore suit flexible or real-time data; in-memory stores such as Redis handle caching and fast lookups.",
    useCases:
      "Typical uses: user and order records, content, offline sync, real-time updates, search, caching and analytics.",
    image: {
      name: "technology-stack-databases-illustration",
      alt: "Illustration for databases: stacked database cylinders with a fast cache layer",
    },
  },
  emerging: {
    role: "Emerging technologies add capabilities on top of the core stack: AI and machine learning for predictions and personalization, generative AI for assistants and content, IoT for connected devices and blockchain where a shared, tamper-evident record is genuinely needed.",
    useCases:
      "Typical uses: recommendations, smart search, assistants, document processing, device control apps and, in specific cases, digital asset or provenance features.",
    image: {
      name: "technology-stack-emerging-technologies-illustration",
      alt: "Illustration for emerging technologies: a chip with connected nodes and a spark symbol",
    },
  },
};

const itemBullets = (category: TechCategory): LabelText[] =>
  category.items.map((item) => {
    const anchor = ITEM_ANCHORS[item.name];
    const ownPage = !item.href.startsWith("/technologies#") && anchor;
    return {
      label: `${item.name}.`,
      text: ownPage
        ? `${item.blurb} See [${anchor}](${item.href}).`
        : item.blurb,
    };
  });

const categoryCards: Card[] = techStack.map((category) => {
  const copy = CATEGORY_COPY[category.id];
  const page = CATEGORY_PAGES[category.id];
  if (!copy || !page) {
    throw new Error(`technologies-overview: no copy for ${category.id}`);
  }
  return {
    id: category.id,
    title: category.label,
    image: illustration(copy.image.name, copy.image.alt),
    body: [copy.role, copy.useCases],
    bullets: itemBullets(category),
    href: page.live ? page.path : undefined,
    hrefLabel: `Explore ${category.label}`,
    link: page.live
      ? undefined
      : `A dedicated ${category.label} guide is coming soon.`,
  };
});

const DEV = "/services/mobile-app-development";

export const technologiesOverview: LongformPage = {
  path: "/technologies",
  breadcrumbName: "Technologies",
  hero: {
    image: photo(
      "technology-stack-code-on-screen",
      "Close-up of colorful source code on a developer's monitor",
    ),
    cta: {
      primaryLabel: "Discuss Your App Project",
      secondaryLabel: "Explore the Technology Stack",
      secondaryHref: "#technology-stack",
    },
    trust: [
      "NDA before you share details",
      "Reply within 24 hours",
      "You own the code and app store accounts",
    ],
  },
  sections: [
    {
      id: "technology-stack",
      kicker: "Technology stack",
      heading: "Explore Our Technology Stack",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "A technology stack for mobile app development is layered. The app on the phone talks to a backend through APIs; the backend runs in the cloud and stores data in databases; web dashboards and portals share the same backend; and emerging technologies plug in where they add real value.",
        },
        {
          type: "image",
          photo: {
            src: `${A}/technology-stack-layers-diagram.webp`,
            alt: "Diagram of a mobile app technology stack in layers: mobile apps built with native or cross-platform frameworks and web frontends at the top, connected through APIs to backend services, running on cloud infrastructure with databases and caching, with programming languages spanning every layer and emerging technologies such as AI, IoT and blockchain connecting where needed",
            width: 1600,
            height: 900,
          },
          caption:
            "How the seven technology categories fit together in a typical mobile product.",
        },
        {
          type: "p",
          text: "The right choices depend on your business requirements, the app's functionality, target platforms, performance needs, scalability, security, integrations and who will maintain it long term. The seven categories below explain each layer and the technologies within it.",
        },
        { type: "cards", columns: 2, items: categoryCards },
      ],
    },
    {
      id: "how-we-choose",
      kicker: "Technology selection",
      heading: "How We Choose the Right Technology Stack",
      tone: "cream",
      aside: photo(
        "technology-stack-team-planning-whiteboard",
        "Two people sketching an app plan and screen layouts on a whiteboard",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "We recommend a stack after we understand the product, not before. These are the questions that drive the decision:",
        },
        {
          type: "list",
          columns: 1,
          items: [
            {
              label: "Project goals.",
              text: "Speed to market, long-term ownership or a specific technical capability.",
            },
            {
              label: "Application type.",
              text: "Consumer app, internal tool, marketplace, SaaS product or connected-device app.",
            },
            {
              label: "Platform requirements.",
              text: "iOS, Android, web or all three, and which devices and OS versions.",
            },
            {
              label: "Development complexity.",
              text: "How much logic is shared, how many roles and screens, how much offline work.",
            },
            {
              label: "Performance.",
              text: "Animations, media, maps, real-time updates and heavy data on the device.",
            },
            {
              label: "Security.",
              text: "Sensitive data, regulated industries and authentication needs.",
            },
            {
              label: "Scalability.",
              text: "Expected users, traffic peaks and data growth.",
            },
            {
              label: "Integration requirements.",
              text: "Existing systems, APIs, identity providers and third-party services.",
            },
            {
              label: "Budget and maintenance.",
              text: "Build cost, hosting cost and the skills of the team that will maintain it.",
            },
          ],
        },
        {
          type: "p",
          text: "One stack does not fit every application. A small internal tool, a video-heavy consumer app and a regulated banking app have different priorities, and the right stack for each reflects those priorities rather than a default.",
        },
      ],
    },
    {
      id: "stack-by-app-type",
      kicker: "By application type",
      heading: "Technology Stack for Different Types of Applications",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Common starting points by application type. Each is adjusted to the specific product.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "iOS Applications",
              body: [
                "Swift with SwiftUI or UIKit when the app depends on Apple frameworks, Apple Watch or the newest iOS features.",
              ],
              link: `See [iOS app development](${DEV}/ios-app-development).`,
            },
            {
              title: "Android Applications",
              body: [
                "Kotlin with Jetpack Compose for apps that need deep Android integration or must run well across many devices.",
              ],
              link: `See [Android app development](${DEV}/android-app-development).`,
            },
            {
              title: "Cross-Platform Applications",
              body: [
                "Flutter or React Native when one codebase for iOS and Android fits the features, team and budget.",
              ],
              link: `See [cross-platform app development](${DEV}/cross-platform-app-development).`,
            },
            {
              title: "Enterprise Applications",
              body: [
                "Single sign-on, role-based access, integration with ERP and CRM systems and cloud platforms your IT team already supports.",
              ],
              link: "See [enterprise app development](/solutions/enterprise-app-development).",
            },
            {
              title: "SaaS Platforms",
              body: [
                "Multi-tenant backends, subscription billing, web dashboards with React or Next.js and mobile clients that share the same APIs.",
              ],
              link: "See [SaaS app development](/solutions/saas-app-development).",
            },
            {
              title: "E-commerce Applications",
              body: [
                "Product catalogs, search, carts and payments, often connected to an existing commerce platform, with caching for fast browsing.",
              ],
              link: "See [e-commerce app development](/industries/ecommerce-app-development).",
            },
            {
              title: "AI-Powered Applications",
              body: [
                "Python services or managed AI APIs behind the app, with on-device models where privacy or offline use matters.",
              ],
              link: "See [AI-powered mobile applications](/solutions/ai-mobile-app-development).",
            },
            {
              title: "On-Demand Applications",
              body: [
                "Real-time backends, maps and location services, push notifications and marketplace payments for customer and provider apps.",
              ],
              link: "See [on-demand app development](/solutions/on-demand-app-development).",
            },
          ],
        },
      ],
    },
    {
      id: "native-vs-cross-platform",
      kicker: "Approach",
      heading: "Native vs Cross-Platform Development",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Native development builds a separate app for each platform with Apple's and Google's own languages and tools. Cross-platform development shares one codebase across iOS and Android with a framework such as Flutter or React Native. Neither is always better.",
        },
        {
          type: "table",
          caption: "Native and cross-platform development compared",
          columns: [
            "",
            "Native (Swift, Kotlin)",
            "Cross-platform (Flutter, React Native)",
          ],
          rows: [
            [
              "Codebase",
              "Two codebases, one per platform",
              "One shared codebase, with native code where needed",
            ],
            [
              "Platform features",
              "Immediate access to new OS features and APIs",
              "Through plugins or custom native modules",
            ],
            [
              "Performance",
              "Best-case for graphics, sensors and heavy processing",
              "Well suited to most business and consumer apps",
            ],
            [
              "Development effort",
              "More effort to build and keep two apps in step",
              "Less duplicated work for shared features",
            ],
            [
              "Maintenance",
              "Two sets of updates, tests and releases",
              "One main codebase plus framework upgrades",
            ],
            [
              "Team",
              "iOS and Android specialists",
              "One team with native support when needed",
            ],
          ],
        },
        {
          type: "list",
          columns: 1,
          items: [
            {
              label: "Choose native",
              text: "when the app relies heavily on platform features, wearables, advanced graphics or the latest OS capabilities, or when you already have native teams.",
            },
            {
              label: "Choose cross-platform",
              text: "when both stores matter, features are largely shared and you want one team and codebase to maintain.",
            },
            {
              label: "Mix them",
              text: "when most of the app is shared but a few features need native code, which both Flutter and React Native support.",
            },
          ],
        },
        {
          type: "p",
          text: "Compare the frameworks in our [Flutter vs React Native guide](/resources/flutter-vs-react-native), or the platforms in [iOS vs Android](/resources/ios-vs-android).",
        },
      ],
    },
    {
      id: "scalable-secure",
      kicker: "Architecture",
      heading: "Building Scalable and Secure Applications",
      tone: "dark",
      aside: photo(
        "technology-stack-server-rack",
        "Rack of network servers and cables in a server room",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "The stack shapes long-term reliability. Good technology choices only help if the architecture around them is sound.",
        },
        {
          type: "list",
          columns: 1,
          items: [
            {
              label: "Application architecture.",
              text: "Clear separation between app, API and data layers so each can change without breaking the others.",
            },
            {
              label: "API security.",
              text: "Authenticated, rate-limited APIs that validate every request on the server.",
            },
            {
              label: "Authentication and authorization.",
              text: "Secure sign-in, token handling and permissions enforced by the backend.",
            },
            {
              label: "Data protection.",
              text: "Encryption in transit and at rest, and minimal sensitive data stored on devices.",
            },
            {
              label: "Cloud infrastructure.",
              text: "Managed services, autoscaling, backups and separate environments for testing and production.",
            },
            {
              label: "Database architecture.",
              text: "The right data model, indexes and caching for how the app reads and writes.",
            },
            {
              label: "Performance optimization.",
              text: "Fast startup, efficient network use and responsive screens on older devices.",
            },
            {
              label: "Monitoring and maintenance.",
              text: "Crash reporting, logs, alerts and regular dependency and OS updates.",
            },
          ],
        },
        {
          type: "p",
          text: "Backend structure is the focus of our [mobile backend development](/services/app-design-engineering/backend-development) and [API development and integration](/services/app-design-engineering/api-development) services.",
        },
      ],
    },
    {
      id: "process",
      kicker: "Process",
      heading: "Our Technology Selection and Development Process",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Technology decisions are made early and revisited as the product grows.",
        },
        {
          type: "steps",
          items: [
            {
              title: "Business and Technical Requirements",
              body: "Goals, users, platforms, data, integrations and constraints.",
              output: "Requirements summary",
            },
            {
              title: "Application Architecture Planning",
              body: "How the app, backend, data and integrations fit together.",
              output: "Architecture outline",
            },
            {
              title: "Technology Evaluation",
              body: "Compare options against requirements, cost and maintainability.",
              output: "Recommended stack with trade-offs",
            },
            {
              title: "UI/UX and Application Planning",
              body: "Design the experience and confirm it is feasible with the chosen stack.",
              output: "Designs and feature plan",
            },
            {
              title: "Development and Integration",
              body: "Build the apps, APIs and integrations in short iterations.",
              output: "Working builds",
            },
            {
              title: "Testing and Quality Assurance",
              body: "Functional, device, performance and security testing.",
              output: "Tested release candidate",
            },
            {
              title: "Deployment",
              body: "Cloud setup, CI/CD and app store releases.",
              output: "Live product",
            },
            {
              title: "Maintenance and Optimization",
              body: "Updates, monitoring and stack upgrades as needs change.",
              output: "Ongoing improvement plan",
            },
          ],
        },
        {
          type: "p",
          text: "Read more in our [app development process guide](/resources/app-development-process).",
        },
      ],
    },
    {
      id: "why-clickmasters",
      kicker: "Why ClickMasters",
      heading: "Why Choose ClickMasters for Technology-Driven App Development?",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "We choose technology to serve the product, and we explain the trade-offs so you can make informed decisions.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              title: "Technical planning",
              body: [
                "Architecture and stack recommendations grounded in your requirements.",
              ],
              link: `See [custom mobile app development](${DEV}/custom-app-development).`,
            },
            {
              title: "Development flexibility",
              body: ["Native, cross-platform or a mix, chosen per product."],
              link: `See [Flutter](${DEV}/flutter-app-development) and [React Native](${DEV}/react-native-app-development).`,
            },
            {
              title: "Integrations",
              body: [
                "Secure connections to the systems your business runs on.",
              ],
              link: "See [API development](/services/app-design-engineering/api-development).",
            },
            {
              title: "Testing",
              body: [
                "Device, performance and security testing before release.",
              ],
              link: "See [mobile app testing](/services/quality-testing/mobile-app-testing).",
            },
            {
              title: "Ongoing support",
              body: ["Updates, monitoring and fixes after launch."],
              link: "See [app maintenance and support](/services/app-lifecycle/app-maintenance).",
            },
            {
              title: "Stack upgrades",
              body: [
                "Moving older apps to current frameworks and infrastructure in stages.",
              ],
              link: "See [app modernization](/services/app-lifecycle/app-modernization).",
            },
          ],
        },
        {
          type: "p",
          text: "Every project starts with an NDA, a reply within 24 hours and full ownership of your code and app store accounts.",
        },
        {
          type: "cta",
          text: "Not sure which stack fits your app? Tell us about the product and we will recommend an approach.",
        },
      ],
    },
    {
      id: "related",
      kicker: "Related pages",
      heading: "Related Services, Solutions and Technology Pages",
      tone: "white",
      blocks: [
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Services.",
              text: "Everything from design to maintenance in our [mobile app development services](/services).",
            },
            {
              label: "Solutions.",
              text: "Business models and product types in our [mobile app development solutions](/solutions).",
            },
            {
              label: "Startups.",
              text: "Choosing a lean stack for a first release with [MVP development](/solutions/mvp-development).",
            },
            {
              label: "Business tools.",
              text: "Internal apps and workflows in [custom business applications](/solutions/business-app-development).",
            },
            {
              label: "Technology guides.",
              text: "[Kotlin](/technologies/kotlin-development), [Node.js](/technologies/nodejs-development), [Python](/technologies/python-development), [AWS](/technologies/aws-development) and [Firebase](/technologies/firebase-development) development.",
            },
            {
              label: "Industries.",
              text: "How stack choices change by sector in [mobile app development for different industries](/industries).",
            },
          ],
        },
      ],
    },
  ],
  faqHeading: "Technology Stack FAQs",
  faqs: [
    {
      q: "What is a technology stack?",
      a: "A technology stack is the set of programming languages, frameworks, databases, cloud services and tools used to build and run an application, from the app on the device to the backend and infrastructure behind it.",
    },
    {
      q: "Which technologies are used in mobile app development?",
      a: "Common choices include Swift and Kotlin for native apps, Flutter and React Native for cross-platform apps, Node.js or Python for backends, cloud platforms such as AWS, Azure, Google Cloud or Firebase, and databases such as PostgreSQL, MongoDB and Redis. The right mix depends on the app.",
    },
    {
      q: "What is the difference between frontend and backend technologies?",
      a: "Frontend technologies build what users see and interact with, such as web dashboards and portals. Backend technologies run on servers and handle data, business logic, authentication and integrations that the mobile and web frontends call through APIs.",
    },
    {
      q: "Which programming languages are used to develop mobile applications?",
      a: "Swift for native iOS, Kotlin (and older Java code) for native Android, Dart for Flutter, and JavaScript or TypeScript for React Native. Backends often use TypeScript with Node.js or Python.",
    },
    {
      q: "What is the difference between native and cross-platform development?",
      a: "Native development builds a separate app for each platform with its own language and tools. Cross-platform development shares one codebase across iOS and Android. Native offers the deepest platform access; cross-platform reduces duplicated work. Neither is right for every app.",
    },
    {
      q: "How do you choose the right technology stack for an application?",
      a: "We look at goals, app type, platforms, complexity, performance, security, scalability, integrations, budget and who will maintain the app, then recommend a stack and explain the trade-offs before development starts.",
    },
    {
      q: "Which databases are commonly used in mobile applications?",
      a: "Relational databases such as PostgreSQL and MySQL for structured, transactional data; document databases such as MongoDB and Firebase Firestore for flexible or real-time data; Redis for caching; and on-device storage for offline use.",
    },
    {
      q: "What role does cloud infrastructure play in app development?",
      a: "The cloud hosts the backend, databases and files, scales with demand, runs deployment pipelines and provides monitoring and backups. Managed services such as Firebase can also provide authentication, storage and messaging without running your own servers.",
    },
    {
      q: "Can different programming languages and frameworks work together?",
      a: "Yes. A Flutter or Swift app can call a Node.js or Python backend through APIs, web dashboards in React can share that backend, and cross-platform apps can include native code for specific features. Clear APIs are what make mixed stacks work.",
    },
    {
      q: "Can an existing application's technology stack be upgraded?",
      a: "Yes. Apps can be moved to newer framework versions, migrated from Java to Kotlin or to a cross-platform framework, or moved to new infrastructure, usually in stages while the app stays live. See [app modernization](/services/app-lifecycle/app-modernization).",
    },
  ],
  finalCta: {
    primaryLabel: "Discuss Your App Project",
    heading: "Choose the Right Technology Stack for Your App",
    body: "Tell us about your product, your users, the systems it needs to connect to and who will maintain it. We will recommend a platform, backend and infrastructure approach, explain the trade-offs and outline a practical plan for building it.",
    points: [
      "Share your idea under NDA",
      "Get a recommended stack with trade-offs",
      "Hear back within 24 hours",
    ],
    secondaryLabel: "Explore Our Development Services",
    secondaryHref: "/services",
  },
  schema: {
    name: "Technology Stack for Mobile App Development",
    serviceType: "Mobile application development",
    description:
      "The technology stack ClickMasters works with for mobile app development: programming languages, mobile frameworks, frontend and backend technologies, cloud and infrastructure, databases and emerging technologies, and how the right stack is chosen for each app.",
    image: `${A}/technology-stack-code-on-screen.webp`,
    itemList: [
      { name: "Kotlin Development", path: "/technologies/kotlin-development" },
      { name: "Node.js Development", path: "/technologies/nodejs-development" },
      { name: "Python Development", path: "/technologies/python-development" },
      { name: "AWS Development", path: "/technologies/aws-development" },
      {
        name: "Firebase Development",
        path: "/technologies/firebase-development",
      },
    ],
  },
};

checkLongformLinks(technologiesOverview);
