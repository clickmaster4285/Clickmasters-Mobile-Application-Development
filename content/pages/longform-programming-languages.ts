import {
  checkLongformLinks,
  type Card,
  type LongformHead,
  type LongformPage,
} from "./longform";

/**
 * /technologies/programming-languages: Programming Languages pillar, the first
 * category pillar under the Technology Stack page (/technologies). Built from
 * the Programming Languages pillar SEO brief (December 15, 2026). Targets
 * "programming languages for mobile app development".
 *
 * The seven child pages under /technologies/programming-languages/<language>
 * live in ./longform-language-pages.ts. Each card links to its page and to the
 * closest service page; set `live: false` in LANGUAGE_PAGES to unlink one.
 *
 * Cannibalization note: Swift, Kotlin and Python already have commercial
 * pages (/ios-development/swift-app-development,
 * /technologies/kotlin-development, /technologies/python-development). The
 * future language pages need a distinct, language-focused intent or should
 * consolidate with those pages.
 *
 * Images: public/assets/technologies/programming-languages (see
 * ../CREDITS.md). Language tiles are original typographic illustrations, not
 * official logos. No clients, statistics, certifications or claims that a
 * language makes an app faster or secure by itself.
 */

const A = "/assets/technologies/programming-languages";

const photo = (name: string, alt: string) => ({
  src: `${A}/${name}.webp`,
  alt,
  width: 1376,
  height: 768,
});

const tile = (name: string, alt: string) => ({
  src: `${A}/${name}.webp`,
  alt,
  width: 960,
  height: 540,
});

const DEV = "/services/mobile-app-development";

export const programmingLanguagesHead: LongformHead = {
  section: "technologies",
  navLabel: "Programming Languages",
  eyebrow: "Technology stack · Programming languages",
  h1: "Programming Languages for Mobile App Development",
  intro: [
    "The programming language behind an app shapes how it performs, which platform features it can reach, how easy it is to hire for and how much it costs to maintain. Choosing well starts with knowing what each language is for.",
    "This guide covers the seven languages most used in modern mobile and software development: Swift and Kotlin for native apps, Java for Android and enterprise systems, Dart for Flutter, JavaScript and TypeScript across React Native, web and Node.js, and Python for backends, data and AI.",
  ],
};

/** Child pages. `live: false` shows "coming soon" instead of a link. */
const LANGUAGE_PAGES: Record<string, { path: string; live: boolean }> = {
  swift: { path: "/technologies/programming-languages/swift", live: true },
  kotlin: { path: "/technologies/programming-languages/kotlin", live: true },
  java: { path: "/technologies/programming-languages/java", live: true },
  dart: { path: "/technologies/programming-languages/dart", live: true },
  javascript: {
    path: "/technologies/programming-languages/javascript",
    live: true,
  },
  typescript: {
    path: "/technologies/programming-languages/typescript",
    live: true,
  },
  python: { path: "/technologies/programming-languages/python", live: true },
};

type Language = {
  key: keyof typeof LANGUAGE_PAGES;
  name: string;
  alt: string;
  overview: string;
  purpose: string;
  useCases: string;
  capabilities: string;
  advantages: string;
  considerations: string;
  /** Closest related service or technology page. */
  related?: string;
};

const languages: Language[] = [
  {
    key: "swift",
    name: "Swift",
    alt: "Illustration tile for Swift: monogram Sw with the label iOS and Apple platforms",
    overview:
      "Swift is Apple's modern, open-source language for building apps on iPhone, iPad, Mac, Apple Watch, Apple TV and Vision Pro. It replaced Objective-C as the default for new Apple-platform work.",
    purpose:
      "Native iOS and Apple-platform apps, using SwiftUI for declarative interfaces or UIKit for mature, fine-grained control. The two can be mixed in one app.",
    useCases:
      "consumer and business iPhone apps, Apple Watch and widget experiences, apps that depend on HealthKit, Apple Pay, ARKit or the newest iOS features.",
    capabilities:
      "strong static typing, optionals that make missing values explicit, value types, async/await and actors for concurrency, automatic reference counting for memory.",
    advantages:
      "first access to new Apple APIs, excellent tooling in Xcode, and a type system that catches many errors at compile time.",
    considerations:
      "iOS-only in practice for app UIs, so Android needs a separate codebase or a cross-platform approach.",
    related: `See [Swift app development](/ios-development/swift-app-development) and [iOS app development](${DEV}/ios-app-development).`,
  },
  {
    key: "kotlin",
    name: "Kotlin",
    alt: "Illustration tile for Kotlin: monogram Kt with the label Modern Android",
    overview:
      "Kotlin is a concise, statically typed language from JetBrains that runs on the JVM and beyond. Google made Android development Kotlin-first, and most new Android code and documentation use it.",
    purpose:
      "Native Android apps, typically with Jetpack Compose for UI, plus server-side services and shared business logic through Kotlin Multiplatform.",
    useCases:
      "Android consumer and enterprise apps, apps with deep Android integration, backends on the JVM, and shared logic between Android and iOS.",
    capabilities:
      "null safety in the type system, coroutines and Flow for asynchronous work, extension functions, data classes and full interoperability with Java.",
    advantages:
      "less boilerplate than Java, safer handling of nulls, and the ability to adopt it file by file in an existing Java codebase.",
    considerations:
      "Android UIs remain platform-specific unless paired with a shared-UI approach; build times and team familiarity are worth planning for.",
    related: `See [Kotlin development](/technologies/kotlin-development) and [Android app development](${DEV}/android-app-development).`,
  },
  {
    key: "java",
    name: "Java",
    alt: "Illustration tile for Java: monogram Jv with the label Android and enterprise",
    overview:
      "Java is a mature, object-oriented language that runs on the Java Virtual Machine. It was Android's original language and remains one of the most widely used languages for enterprise backends.",
    purpose:
      "Maintaining and extending existing Android apps, and building server-side systems with frameworks such as Spring. Kotlin is now the preferred language for new Android work, and the two interoperate fully.",
    useCases:
      "established Android codebases, enterprise APIs and integrations, banking and back-office systems, and large JVM services.",
    capabilities:
      "object-oriented design, a vast library ecosystem, strong tooling, long-term support releases and mature performance tuning on the JVM.",
    advantages:
      "stability, a deep talent pool and decades of libraries for enterprise integration.",
    considerations:
      "more verbose than Kotlin for Android, so many teams migrate gradually, writing new Android code in Kotlin alongside existing Java.",
    related: `See [app modernization](/services/app-lifecycle/app-modernization) for migrating older Java apps.`,
  },
  {
    key: "dart",
    name: "Dart",
    alt: "Illustration tile for Dart: monogram Dt with the label Flutter",
    overview:
      "Dart is Google's client-optimized language and the language Flutter apps are written in. Dart is the language; Flutter is the UI framework built with it.",
    purpose:
      "Cross-platform apps with Flutter that share one codebase across iOS and Android, and optionally web and desktop.",
    useCases:
      "consumer apps with custom, branded interfaces, MVPs that need both stores, and business apps where most features are shared across platforms.",
    capabilities:
      "sound null safety, async/await, just-in-time compilation for hot reload during development and ahead-of-time compilation to native code for release builds.",
    advantages:
      "fast UI iteration with hot reload and consistent rendering across platforms from one codebase.",
    considerations:
      "used almost entirely with Flutter, and platform-specific features may need native Swift or Kotlin code through platform channels.",
    related: `See [Flutter app development](${DEV}/flutter-app-development).`,
  },
  {
    key: "javascript",
    name: "JavaScript",
    alt: "Illustration tile for JavaScript: monogram JS with the label Web, React Native and Node.js",
    overview:
      "JavaScript is the programming language of the web. React Native and Node.js are not languages: React Native is a framework that uses JavaScript to build native mobile apps, and Node.js is a runtime that runs JavaScript on servers.",
    purpose:
      "Interactive web frontends, cross-platform mobile apps with React Native, and backend services and APIs with Node.js.",
    useCases:
      "admin dashboards and portals, React Native apps, real-time features, API layers and integrations between services.",
    capabilities:
      "runs in every browser, event-driven asynchronous programming, JSON-native data handling and a very large package ecosystem.",
    advantages:
      "one language across web, mobile and backend, and a large developer community.",
    considerations:
      "dynamic typing makes large codebases harder to maintain, which is why most teams now write JavaScript projects in TypeScript; dependency hygiene needs attention.",
    related: `See [React Native app development](${DEV}/react-native-app-development) and [Node.js development](/technologies/nodejs-development).`,
  },
  {
    key: "typescript",
    name: "TypeScript",
    alt: "Illustration tile for TypeScript: monogram TS with the label Typed JavaScript",
    overview:
      "TypeScript is a superset of JavaScript from Microsoft that adds static types. Its type annotations are checked during development and removed when the code is transformed into JavaScript to run.",
    purpose:
      "Large, long-lived JavaScript codebases: React and Next.js frontends, React Native apps, Angular applications and Node.js backends.",
    useCases:
      "SaaS dashboards, React Native apps, Node.js APIs, and shared type definitions between frontend and backend.",
    capabilities:
      "static type checking, interfaces and generics, editor autocompletion and safe refactoring across large projects.",
    advantages:
      "catches many errors before runtime, documents data shapes in code, and makes teams more productive on large codebases.",
    considerations:
      "types do not exist at runtime, so data from APIs still needs validation; it adds a build step and type definitions to maintain.",
    related: `See [React Native app development](${DEV}/react-native-app-development).`,
  },
  {
    key: "python",
    name: "Python",
    alt: "Illustration tile for Python: monogram Py with the label Backend, data and AI",
    overview:
      "Python is a readable, general-purpose language widely used for backends, data processing, automation and machine learning. It is not a standard language for native iOS or Android user interfaces.",
    purpose:
      "Supporting mobile products from the server side: APIs with Django or FastAPI, data pipelines, AI and machine learning services, and integrations.",
    useCases:
      "backend APIs for mobile apps, recommendation and prediction services, document and image processing, reporting and automation scripts.",
    capabilities:
      "a large standard library, mature web frameworks, and leading libraries for data analysis and machine learning.",
    advantages:
      "fast to write and read, and the most common choice for AI and data work.",
    considerations:
      "not used for native mobile UIs, and CPU-heavy services may need careful design or other languages for hot paths.",
    related: `See [Python development](/technologies/python-development) and [AI-powered mobile applications](/solutions/ai-mobile-app-development).`,
  },
];

const languageCards: Card[] = languages.map((lang) => {
  const page = LANGUAGE_PAGES[lang.key];
  return {
    id: lang.key,
    title: lang.name,
    image: tile(`programming-languages-${lang.key}-illustration`, lang.alt),
    body: [lang.overview, lang.purpose],
    bullets: [
      { label: "Use cases:", text: lang.useCases },
      { label: "Key capabilities:", text: lang.capabilities },
      { label: "Advantages:", text: lang.advantages },
      { label: "Considerations:", text: lang.considerations },
    ],
    href: page.live ? page.path : undefined,
    hrefLabel: `Explore ${lang.name}`,
    link: page.live
      ? (lang.related ?? "")
      : `A dedicated ${lang.name} page is coming soon. ${lang.related ?? ""}`.trim(),
  };
});

export const programmingLanguagesLongform: LongformPage = {
  path: "/technologies/programming-languages",
  breadcrumbName: "Programming Languages",
  hero: {
    image: photo(
      "programming-languages-code-on-monitor",
      "Close-up of a monitor showing colorful source code in a code editor",
    ),
    cta: {
      primaryLabel: "Discuss Your App Development Project",
      secondaryLabel: "Explore the Languages",
      secondaryHref: "#languages",
    },
    trust: [
      "NDA before you share details",
      "Reply within 24 hours",
      "You own the code and app store accounts",
    ],
  },
  sections: [
    {
      id: "languages",
      kicker: "Seven languages",
      heading: "Explore Programming Languages Used in App Development",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Programming languages for mobile app development fall into a few roles: native languages for each platform, languages for cross-platform frameworks, and languages for the web frontends and backends that every app depends on.",
        },
        {
          type: "image",
          photo: {
            src: `${A}/programming-languages-across-the-stack-diagram.webp`,
            alt: "Diagram mapping programming languages to the parts of a mobile product: Swift for native iOS, Kotlin and Java for native Android, Dart with Flutter and JavaScript or TypeScript with React Native for cross-platform apps, JavaScript and TypeScript for web frontends, and TypeScript, Python, Java and Kotlin for backends and APIs, with Python for data and AI",
            width: 1600,
            height: 900,
          },
          caption:
            "Where each language typically fits in a mobile product. Most products use more than one.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Programming language.",
              text: "The syntax and rules you write code in, such as Swift, Kotlin or Python.",
            },
            {
              label: "Framework.",
              text: "A structure built with a language that shapes how an app is built, such as SwiftUI, Flutter or Django.",
            },
            {
              label: "Library.",
              text: "Reusable code you call for a specific job, such as networking or image loading.",
            },
            {
              label: "Platform, runtime and tools.",
              text: "Where code runs and how it is built: iOS, Android, Node.js, the JVM, Xcode or Android Studio.",
            },
          ],
        },
        { type: "cards", columns: 2, items: languageCards },
      ],
    },
    {
      id: "how-to-choose",
      kicker: "Choosing a language",
      heading: "How to Choose the Right Programming Language",
      tone: "cream",
      aside: photo(
        "programming-languages-developers-reviewing-code",
        "Two developers working on code at their monitors in a bright office",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "When choosing programming languages for mobile app development, no language is universally best. The right one follows from the product and the people who will build and maintain it.",
        },
        {
          type: "list",
          columns: 1,
          items: [
            {
              label: "Target operating system.",
              text: "iOS points to Swift, Android to Kotlin; both stores may point to a cross-platform language.",
            },
            {
              label: "Native or cross-platform.",
              text: "Native uses Swift and Kotlin; cross-platform uses Dart with Flutter or JavaScript and TypeScript with React Native.",
            },
            {
              label: "Application functionality.",
              text: "Heavy device features, graphics or wearables favor native languages.",
            },
            {
              label: "Backend requirements.",
              text: "APIs, real-time features, data processing and AI shape the server language.",
            },
            {
              label: "Existing infrastructure.",
              text: "A Java or .NET estate, or an existing Node.js or Python backend, often decides the server side.",
            },
            {
              label: "Third-party integrations.",
              text: "Available SDKs and client libraries differ by language.",
            },
            {
              label: "Developer ecosystem.",
              text: "Hiring, community support and long-term tooling.",
            },
            {
              label: "Performance and security.",
              text: "What the app must do quickly and which data it must protect.",
            },
            {
              label: "Maintenance.",
              text: "Who will maintain the code, and how long the app must live.",
            },
          ],
        },
      ],
    },
    {
      id: "native-vs-cross-platform",
      kicker: "Approach",
      heading: "Native vs Cross-Platform Programming",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "The development approach decides which languages a mobile team writes most of the time.",
        },
        {
          type: "table",
          caption: "Languages by development approach",
          columns: ["Approach", "Languages", "UI toolkit", "Typical fit"],
          rows: [
            [
              "Native iOS",
              "Swift",
              "SwiftUI or UIKit",
              "Apple-first apps and deep iOS features",
            ],
            [
              "Native Android",
              "Kotlin (and existing Java)",
              "Jetpack Compose or Android Views",
              "Android-first apps and device integration",
            ],
            [
              "Cross-platform with Flutter",
              "Dart",
              "Flutter widgets",
              "One codebase with a custom, consistent UI",
            ],
            [
              "Cross-platform with React Native",
              "JavaScript or TypeScript",
              "Native components through React Native",
              "One codebase, especially for teams with React skills",
            ],
          ],
        },
        {
          type: "list",
          columns: 1,
          items: [
            {
              label: "Shared codebases.",
              text: "Cross-platform apps share most business logic and UI, which reduces duplicated work on features common to both platforms.",
            },
            {
              label: "Platform-specific functionality.",
              text: "Cross-platform apps still reach native features through plugins, or through native Swift and Kotlin code when no plugin exists.",
            },
            {
              label: "Development and maintenance.",
              text: "Native means two codebases to build and update; cross-platform means one main codebase plus framework upgrades.",
            },
          ],
        },
        {
          type: "p",
          text: `Compare approaches in our [cross-platform app development](${DEV}/cross-platform-app-development) service and the [Flutter vs React Native guide](/resources/flutter-vs-react-native).`,
        },
      ],
    },
    {
      id: "by-application-type",
      kicker: "By application type",
      heading: "Programming Languages for Different Application Types",
      tone: "cream",
      blocks: [
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "iOS applications",
              body: ["Swift for the app; a backend language for its APIs."],
              link: `See [iOS app development](${DEV}/ios-app-development).`,
            },
            {
              title: "Android applications",
              body: [
                "Kotlin for new code, with existing Java maintained or migrated.",
              ],
              link: `See [Android app development](${DEV}/android-app-development).`,
            },
            {
              title: "Cross-platform mobile applications",
              body: ["Dart with Flutter, or TypeScript with React Native."],
              link: `See [Flutter](${DEV}/flutter-app-development) and [React Native](${DEV}/react-native-app-development).`,
            },
            {
              title: "Enterprise applications",
              body: [
                "Native or cross-platform apps backed by Java, Kotlin, C# or TypeScript services that integrate with existing systems.",
              ],
              link: "See [enterprise app development](/solutions/enterprise-app-development).",
            },
            {
              title: "SaaS platforms",
              body: [
                "TypeScript across React or Next.js dashboards and Node.js APIs, with mobile apps sharing the same backend.",
              ],
              link: "See [SaaS app development](/solutions/saas-app-development).",
            },
            {
              title: "E-commerce applications",
              body: [
                "Swift, Kotlin or a cross-platform language for the app, with a backend that connects to the commerce platform.",
              ],
              link: "See [e-commerce app development](/industries/ecommerce-app-development).",
            },
            {
              title: "On-demand applications",
              body: [
                "Mobile languages for customer and provider apps, with a backend language suited to real-time updates.",
              ],
              link: "See [on-demand app development](/solutions/on-demand-app-development).",
            },
            {
              title: "AI-powered applications",
              body: [
                "Python for models and data services, Swift or Kotlin for on-device AI features.",
              ],
              link: "See [AI-powered mobile applications](/solutions/ai-mobile-app-development).",
            },
          ],
        },
      ],
    },
    {
      id: "languages-and-frameworks",
      kicker: "Languages and frameworks",
      heading: "Programming Languages and Development Frameworks",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "A language and a framework are not the same thing. The language is what you write; the framework is a structure written in that language that provides ready-made building blocks.",
        },
        {
          type: "table",
          caption: "Languages and the frameworks or runtimes built around them",
          columns: [
            "Language",
            "Framework or runtime",
            "What the framework adds",
          ],
          rows: [
            [
              "Swift",
              "SwiftUI (and UIKit)",
              "Apple UI components and app structure",
            ],
            [
              "Kotlin",
              "Jetpack Compose and Android Jetpack libraries",
              "Android UI, navigation, storage and lifecycle tools",
            ],
            ["Dart", "Flutter", "Cross-platform UI rendering and widgets"],
            [
              "JavaScript",
              "React Native",
              "Native mobile components driven by JavaScript",
            ],
            [
              "JavaScript",
              "Node.js (runtime)",
              "Running JavaScript on servers for APIs and services",
            ],
            [
              "TypeScript",
              "Angular",
              "A full web application framework written for TypeScript",
            ],
            [
              "Python",
              "Django",
              "Web and API structure, ORM, admin and security features",
            ],
            [
              "Java",
              "Spring and the Android SDK",
              "Enterprise backend services and Android platform APIs",
            ],
          ],
        },
      ],
    },
    {
      id: "performance-security-maintainability",
      kicker: "Quality",
      heading: "Performance, Security and Maintainability",
      tone: "dark",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Languages influence quality, but no language makes an app fast or secure on its own. Architecture, practices and maintenance matter more.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Type safety.",
              text: "Swift, Kotlin, Dart and TypeScript catch many errors before the app runs.",
            },
            {
              label: "Code quality.",
              text: "Code review, linting and consistent style keep code readable.",
            },
            {
              label: "Secure coding.",
              text: "Input validation, safe storage of secrets and server-side checks, whatever the language.",
            },
            {
              label: "Dependency management.",
              text: "Keeping packages updated and reviewing what each one does.",
            },
            {
              label: "Testing.",
              text: "Unit, integration and UI tests supported by each language's tools.",
            },
            {
              label: "Performance.",
              text: "Measured with profiling tools; most slowness comes from design, not language choice.",
            },
            {
              label: "Maintainability.",
              text: "Clear structure and documentation that new developers can follow.",
            },
            {
              label: "Long-term support.",
              text: "Language and framework versions that are actively maintained.",
            },
            {
              label: "Developer ecosystem.",
              text: "Libraries, tools and people available to keep the app healthy.",
            },
          ],
        },
        {
          type: "p",
          text: "Quality checks are part of our [mobile app testing](/services/quality-testing/mobile-app-testing) work.",
        },
      ],
    },
    {
      id: "technology-stack-fit",
      kicker: "Technology stack",
      heading: "How Programming Languages Fit Into Our Technology Stack",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Languages are the foundation every other layer is built on. [Explore our technology stack](/technologies) to see how the layers connect.",
        },
        {
          type: "list",
          columns: 1,
          items: [
            {
              label: "Mobile frameworks.",
              text: "Swift, Kotlin, Dart and JavaScript power native and cross-platform [mobile frameworks](/technologies/mobile-frameworks).",
            },
            {
              label: "Frontend technologies.",
              text: "JavaScript and TypeScript build React, Next.js, Angular and Vue [web frontends](/technologies/frontend-technologies).",
            },
            {
              label: "Backend technologies.",
              text: "TypeScript, Python, Java and Kotlin run [backend services](/technologies/backend-technologies) and business logic.",
            },
            {
              label: "Cloud infrastructure.",
              text: "Backend code is packaged and deployed to [cloud platforms](/technologies/cloud-infrastructure) and containers.",
            },
            {
              label: "Databases.",
              text: "Each language uses drivers and ORMs to work with [databases](/technologies/databases).",
            },
            {
              label: "APIs and integrations.",
              text: "Languages on both sides agree on API contracts; see [API development](/services/app-design-engineering/api-development) and [backend development](/services/app-design-engineering/backend-development).",
            },
            {
              label: "Emerging technologies.",
              text: "Python leads for AI and machine learning, with Swift and Kotlin for on-device features; see [emerging technologies](/technologies#emerging).",
            },
          ],
        },
        {
          type: "cta",
          text: "Want help choosing the right technology stack? Tell us about your app and we will recommend languages and frameworks.",
        },
      ],
    },
    {
      id: "why-clickmasters",
      kicker: "Why ClickMasters",
      heading: "Why Choose ClickMasters for Mobile App Development?",
      tone: "white",
      aside: photo(
        "programming-languages-team-at-computer",
        "Development team gathered around a computer discussing code in an office",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "We choose languages and frameworks for the product, not out of habit, and explain the trade-offs before work begins.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "Technology selection",
              body: [
                "Language and framework recommendations tied to your goals.",
              ],
              link: `See [mobile app development services](${DEV}).`,
            },
            {
              title: "Application architecture",
              body: ["Apps, backend and data designed to work together."],
              link: "See [backend development](/services/app-design-engineering/backend-development).",
            },
            {
              title: "Native and cross-platform",
              body: [
                "Swift and Kotlin, or Flutter and React Native, chosen per app.",
              ],
              link: `See [cross-platform development](${DEV}/cross-platform-app-development).`,
            },
            {
              title: "Backend and API integration",
              body: ["Secure APIs and connections to your existing systems."],
              link: "See [API development](/services/app-design-engineering/api-development).",
            },
            {
              title: "Application testing",
              body: [
                "Device, performance and security testing before release.",
              ],
              link: "See [mobile app testing](/services/quality-testing/mobile-app-testing).",
            },
            {
              title: "Maintenance and improvements",
              body: [
                "Language and framework upgrades, such as Java to Kotlin.",
              ],
              link: "See [app modernization](/services/app-lifecycle/app-modernization).",
            },
          ],
        },
        {
          type: "p",
          text: "Every project starts with an NDA, a reply within 24 hours and full ownership of your code and app store accounts.",
        },
      ],
    },
  ],
  faqHeading: "Programming Languages FAQs",
  faqs: [
    {
      q: "What are programming languages in mobile app development?",
      a: "They are the languages developers write app code in, such as Swift, Kotlin or Dart. They define how the app's logic, interface and data handling work, and they run alongside frameworks and platform tools.",
    },
    {
      q: "Which programming languages are used to develop mobile apps?",
      a: "Swift for iOS, Kotlin and Java for Android, Dart for Flutter, and JavaScript or TypeScript for React Native. Backends commonly use TypeScript with Node.js, Python, Java or Kotlin.",
    },
    {
      q: "What programming language is used for iOS app development?",
      a: "Swift is the standard language for new iOS apps, with SwiftUI or UIKit for the interface. Older apps may also contain Objective-C, which works alongside Swift.",
    },
    {
      q: "What programming language is used for Android app development?",
      a: "Kotlin is Google's preferred language for Android, usually with Jetpack Compose. Java is still supported and common in older apps, and the two can be mixed in one project.",
    },
    {
      q: "Is Swift better suited for iOS app development?",
      a: "For native iOS apps, yes: Swift gets new Apple APIs first and has the best tooling. If you need iOS and Android from one codebase, a cross-platform language such as Dart or TypeScript may fit better.",
    },
    {
      q: "Is Kotlin used for Android app development?",
      a: "Yes. Kotlin is the main language for modern Android development, and most current Android libraries, samples and documentation use it.",
    },
    {
      q: "What is the difference between Java and Kotlin?",
      a: "Both run on the JVM and interoperate fully. Kotlin is more concise, has null safety built into its type system and offers coroutines for asynchronous code; Java is older, more verbose and has a larger legacy footprint, especially in enterprise systems.",
    },
    {
      q: "What is the relationship between Dart and Flutter?",
      a: "Dart is the programming language; Flutter is the UI framework written in Dart. Flutter apps are written in Dart and compiled to native code for each platform.",
    },
    {
      q: "Can JavaScript be used for mobile app development?",
      a: "Yes, through React Native, which uses JavaScript or TypeScript to build apps with native components. JavaScript is also used for web frontends and, with Node.js, for backends.",
    },
    {
      q: "What is the difference between JavaScript and TypeScript?",
      a: "TypeScript is JavaScript with static types. Types are checked during development and removed when the code is transformed into JavaScript, which makes large codebases easier to maintain without changing how the code runs.",
    },
    {
      q: "Can Python be used in mobile app development?",
      a: "Yes, on the backend: APIs, data processing, automation and AI services that the app calls. Python is not a standard choice for native iOS or Android user interfaces.",
    },
    {
      q: "How do I choose the right programming language for my application?",
      a: "Start with the target platforms, native or cross-platform approach, required features, backend needs, existing systems and who will maintain the code. We can recommend a combination and explain the trade-offs; [contact us](/contact) to discuss your project.",
    },
  ],
  finalCta: {
    primaryLabel: "Get a Custom App Development Quote",
    heading: "Choose the Right Technology Stack for Your App",
    body: "Tell us about your product, target platforms, existing systems and team. We will recommend the languages, frameworks and backend approach that fit, explain the trade-offs and outline a practical plan for building it.",
    points: [
      "Share your idea under NDA",
      "Get a recommended stack with trade-offs",
      "Hear back within 24 hours",
    ],
    secondaryLabel: "Talk to Our Development Team",
    secondaryHref: "/contact",
  },
  schema: {
    name: "Programming Languages for Mobile App Development",
    serviceType: "Mobile application development",
    description:
      "The programming languages used in mobile and software development (Swift, Kotlin, Java, Dart, JavaScript, TypeScript and Python), what each is used for, and how ClickMasters chooses languages for native, cross-platform and backend development.",
    image: `${A}/programming-languages-code-on-monitor.webp`,
    parent: { name: "Technology Stack", path: "/technologies" },
    itemList: languages
      .filter((lang) => LANGUAGE_PAGES[lang.key].live)
      .map((lang) => ({
        name: lang.name,
        path: LANGUAGE_PAGES[lang.key].path,
      })),
  },
};

checkLongformLinks(programmingLanguagesLongform);
