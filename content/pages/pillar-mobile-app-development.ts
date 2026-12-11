import type { FaqItem } from "@/components/seo/StructuredData";
import { validPaths } from "./paths";

/**
 * Long-form pillar content for /services/mobile-app-development.
 *
 * Prose may contain inline links written as [anchor text](/internal/path).
 * Every link target is checked against content/pages/paths.ts when this
 * module loads, so `next build` fails on a broken internal link.
 *
 * Content rules (same as the rest of content/pages): no invented clients,
 * case studies, statistics, awards or prices. The case-study section is
 * deliberately absent until verified projects exist.
 */
export type PillarItem = {
  title: string;
  /** Paragraphs; may contain [text](/path) links. */
  body: string[];
  bullets?: { label: string; text: string }[];
  /** Closing sentence that links to the child page. */
  link?: string;
};

export type PillarTable = {
  caption: string;
  columns: string[];
  rows: string[][];
};

export const pillar = {
  hero: {
    heading:
      "Build Powerful Mobile Applications with Professional Development Services",
    paragraphs: [
      "A good app idea is easy to describe and hard to ship. Between the idea and a stable release on the App Store and Google Play there are many decisions to make: which features belong in version one, native or cross-platform, how the backend will handle growth, and who looks after the app when iOS and Android release their yearly updates.",
      "ClickMasters provides mobile app development services for US businesses that need a working product on iPhone, Android, or both. We handle the whole lifecycle in one team: product discovery, UX and UI design, native and cross-platform engineering, backend and API development, testing, store release, and long-term maintenance.",
      "Our work starts with your business requirements, not with a preferred framework. A field-service app that must work offline needs a different architecture from a consumer marketplace that expects sudden traffic spikes. We choose the platform, the tech stack and the scope based on your users, budget and timeline. We also tell you what each option trades away.",
    ],
    expectHeading: "What you can expect from us",
    expect: [
      {
        label: "User experience first.",
        text: "Flows are tested as clickable prototypes before any production code is written.",
      },
      {
        label: "The right development approach.",
        text: "Native Swift and Kotlin where performance or device features require them, and Flutter or React Native where one shared codebase serves the business better.",
      },
      {
        label: "Performance and scalable architecture.",
        text: "Backends, APIs and databases designed for the traffic you expect next year, not only on launch day.",
      },
      {
        label: "You own everything.",
        text: "Source code lives in a repository under your organization, and store accounts are registered to your company.",
      },
      {
        label: "Support after launch.",
        text: "Monitoring, OS updates, store policy changes and new features, so the app keeps working after it ships.",
      },
    ],
    cta: "Tell us about your app idea. We reply within 24 hours with a clear plan, timeline and pricing, and we sign an NDA before you share details.",
  },

  services: {
    heading: "Comprehensive Mobile App Development Services",
    intro:
      "Most apps need several kinds of specialist work: design, client-side engineering, server-side engineering, and quality assurance. Below is each service we offer, what it solves, and where it fits in a project. Each one has its own page with more detail.",
    items: [
      {
        title: "iOS App Development",
        body: [
          "iOS development means building apps for iPhone and iPad with Swift and SwiftUI and Apple's frameworks, then shipping them through App Store review. It suits businesses whose customers are mostly iPhone users, which is common in the US consumer, health and premium retail markets. It also suits apps that depend on Apple-specific features such as HealthKit, Apple Pay, widgets or Live Activities.",
        ],
        bullets: [
          {
            label: "Problems it solves:",
            text: "slow or crash-prone iOS apps, poor App Store ratings, and features that cross-platform tools cannot reach.",
          },
          {
            label: "Capabilities:",
            text: "SwiftUI and UIKit interfaces, offline storage, push notifications, in-app purchases, and Apple Human Interface Guidelines compliance.",
          },
          {
            label: "Typical use cases:",
            text: "consumer subscription apps, healthcare companion apps, and premium retail and loyalty apps.",
          },
        ],
        link: "Learn more about our [iOS app development services](/services/mobile-app-development/ios-app-development).",
      },
      {
        title: "Android App Development",
        body: [
          "Android development uses Kotlin and Jetpack Compose to build apps that run well on thousands of device models, from flagship phones to rugged handhelds used in warehouses. Device fragmentation is the hard part. The work involves different screen sizes, OS versions and manufacturer changes.",
        ],
        bullets: [
          {
            label: "Problems it solves:",
            text: "inconsistent behavior across devices, battery drain, and Google Play policy rejections.",
          },
          {
            label: "Capabilities:",
            text: "Material Design interfaces, background services, hardware integration (barcode scanners, NFC, Bluetooth) and Play Console release management.",
          },
          {
            label: "Typical use cases:",
            text: "field-service and logistics apps, enterprise device fleets, and apps for audiences where Android dominates.",
          },
        ],
        link: "See our [Android app development services](/services/mobile-app-development/android-app-development).",
      },
      {
        title: "Cross-Platform App Development",
        body: [
          "Cross-platform development ships one shared codebase to both iOS and Android. It usually lowers the cost of building and maintaining two apps and keeps features in sync across platforms. The trade-off is an extra layer between your code and the operating system, which matters for some apps and not for most.",
        ],
        bullets: [
          {
            label: "Problems it solves:",
            text: "two separate teams, features that reach one platform months after the other, and duplicate maintenance budgets.",
          },
          {
            label: "Typical use cases:",
            text: "MVPs, B2B tools, content and commerce apps, and internal business apps.",
          },
        ],
        link: "Compare options on our [cross-platform app development](/services/mobile-app-development/cross-platform-app-development) page.",
      },
      {
        title: "Flutter App Development",
        body: [
          "Flutter is Google's open-source UI toolkit. It uses the Dart language and draws its own interface, so the app looks the same on every device. It is a strong fit for brand-heavy interfaces, custom animations, and teams that want consistent visuals across iOS, Android, and web or desktop builds.",
        ],
        bullets: [
          {
            label: "Capabilities:",
            text: "custom design systems, platform channels to native code, and a single codebase for mobile and web.",
          },
          {
            label: "Typical use cases:",
            text: "startup MVPs, fintech dashboards, and e-commerce apps with a strong visual identity.",
          },
        ],
        link: "Explore our [Flutter app development services](/services/mobile-app-development/flutter-app-development).",
      },
      {
        title: "React Native App Development",
        body: [
          "React Native uses JavaScript or TypeScript and the React programming model to render native UI components. Its biggest advantage is people and code: if your company already has React web developers, they can work on the mobile app, and some business logic can be shared with your web product.",
        ],
        bullets: [
          {
            label: "Capabilities:",
            text: "native modules where needed, over-the-air updates for JavaScript changes (within store rules), and shared code with React web apps.",
          },
          {
            label: "Typical use cases:",
            text: "companies with existing React teams, content-driven apps, and marketplaces.",
          },
        ],
        link: "See our [React Native app development services](/services/mobile-app-development/react-native-app-development).",
      },
      {
        title: "Custom Mobile App Development",
        body: [
          "Custom development means building software around your workflows, data and users instead of adapting your business to an off-the-shelf app or template. It makes sense when your process is what sets you apart, when you need to integrate with internal systems such as an ERP, CRM or a legacy database, or when licensing costs for packaged software keep rising.",
        ],
        bullets: [
          {
            label: "Problems it solves:",
            text: "manual workarounds, disconnected tools, and generic apps that customers do not use.",
          },
          {
            label: "Typical use cases:",
            text: "operations apps, customer portals, and products with proprietary business rules.",
          },
        ],
        link: "Read about our [custom mobile app development](/services/mobile-app-development/custom-app-development) approach.",
      },
      {
        title: "Mobile App UI/UX Design",
        body: [
          "UX design decides how the app works: user flows, information architecture, and what happens when something goes wrong. UI design decides how the app looks: typography, color, components and motion. Good design work is tested with users before development begins, because changing a prototype is much cheaper than changing shipped code.",
        ],
        bullets: [
          {
            label: "Deliverables:",
            text: "user flows, wireframes, clickable prototypes, a component-based design system, and developer-ready specs.",
          },
          {
            label: "Why it matters:",
            text: "usability problems drive uninstalls and poor store reviews, and these are hard to fix after launch.",
          },
        ],
        link: "Learn more about [mobile app design](/services/app-design-engineering/mobile-app-design).",
      },
      {
        title: "Mobile Backend Development",
        body: [
          "The backend is everything the user does not see: servers, databases, authentication, business logic, file storage and background jobs. Many mobile projects get into trouble because the backend was built only for a website and cannot handle offline sync, push notifications, or the request patterns of mobile apps.",
        ],
        bullets: [
          {
            label: "Capabilities:",
            text: "REST and GraphQL services, real-time data, role-based access control, and cloud infrastructure on AWS, Google Cloud, Azure or Firebase.",
          },
          {
            label: "Typical use cases:",
            text: "apps with user accounts, transactions, real-time features, or admin dashboards.",
          },
        ],
        link: "See our [mobile backend development](/services/app-design-engineering/backend-development) services.",
      },
      {
        title: "API Development & Integration",
        body: [
          "APIs connect your app to the rest of your business and to third-party services such as payment processors, maps, CRMs, ERPs, shipping carriers and identity providers. Well-designed APIs are versioned, documented and secured, so the mobile app, website and partner systems can all rely on them without breaking each other.",
        ],
        bullets: [
          {
            label: "Capabilities:",
            text: "API design and documentation, third-party integrations, legacy system connectors, rate limiting and authentication.",
          },
          {
            label: "Typical use cases:",
            text: "connecting a new app to an existing ERP or CRM, payment and subscription billing, and partner data feeds.",
          },
        ],
        link: "Learn about our [API development and integration](/services/app-design-engineering/api-development) work.",
      },
      {
        title: "Mobile App Testing & Quality Assurance",
        body: [
          "QA checks that the app works on the devices, OS versions and network conditions your users actually have. That includes functional testing, regression testing, performance and battery testing, accessibility checks and security reviews. It also includes checking the app against App Store and Google Play guidelines before submission to reduce the risk of rejection.",
        ],
        bullets: [
          {
            label: "Capabilities:",
            text: "automated unit, integration and UI tests, real-device testing, beta distribution through TestFlight and Play testing tracks, and crash reporting.",
          },
          {
            label: "Why it matters:",
            text: "testing throughout development, rather than only at the end, finds defects earlier, when they are cheaper to fix.",
          },
        ],
        link: "See our [mobile app testing services](/services/quality-testing/mobile-app-testing).",
      },
      {
        title: "Mobile App Maintenance & Support",
        body: [
          "An app is never truly finished. Apple and Google release major OS versions every year, store policies change, third-party SDKs are deprecated, and security patches keep coming. Maintenance keeps the app compatible, secure and fast, and leaves room for new features based on real usage data.",
        ],
        bullets: [
          {
            label: "Covers:",
            text: "OS and device compatibility updates, crash and performance monitoring, dependency and security updates, store compliance, and feature roadmaps.",
          },
          {
            label: "Typical use cases:",
            text: "any app in production, and especially apps taken over from another vendor.",
          },
        ],
        link: "Read about [app maintenance and support](/services/app-lifecycle/app-maintenance).",
      },
      {
        title: "Mobile App Modernization",
        body: [
          "Modernization upgrades an existing app that has become slow, unstable or expensive to change. It might mean moving from Objective-C to Swift or from Java to Kotlin, replacing an outdated hybrid framework, rebuilding the UI, or breaking up a monolithic backend. It is usually done step by step, so users are not disrupted.",
        ],
        bullets: [
          {
            label: "Problems it solves:",
            text: "frequent crashes, an aging codebase that new developers struggle to work with, failing store requirements, and rising maintenance costs.",
          },
          {
            label: "Typical use cases:",
            text: "apps built several years ago, apps inherited from another agency, and apps scaling past their original architecture.",
          },
        ],
        link: "Explore our [app modernization services](/services/app-lifecycle/app-modernization).",
      },
    ] satisfies PillarItem[],
  },

  // Kept from the previous version of the page: original, specific content.
  problems: {
    heading: "Where mobile projects usually go wrong",
    items: [
      {
        title: "A first release that is really a wish list",
        body: "When every idea makes the first version, nothing ships. We separate the flows a user needs on day one from the ones that can wait, and we attach a date to the first group.",
      },
      {
        title: "A backend built only for the web",
        body: "Web APIs often return oversized payloads, assume a steady connection, and have no concept of push tokens or minimum app versions. Phones need pagination, retry-safe writes, and a way to force an upgrade when an old build breaks.",
      },
      {
        title: "Store rejections in launch week",
        body: "Incomplete privacy answers, a permission requested without explanation, or a demo account the reviewer cannot sign in with will send a build back. We treat Apple and Google review requirements as acceptance criteria from the first sprint.",
      },
      {
        title: "Nobody owns the app after launch",
        body: "Apple and Google ship new OS versions every year and keep raising SDK requirements. An app with nobody watching crash reports and policy deadlines quietly degrades until an update is blocked.",
      },
      {
        title: "Builds that only work on one laptop",
        body: "If signing keys, environment files, and build steps live on a single machine, every release is a gamble. We move them into CI in the first week so any engineer can produce the same binary.",
      },
    ],
  },

  solutions: {
    heading: "Mobile App Solutions for Different Business Requirements",
    intro:
      "The services above are the building blocks. Solutions are how they come together for a particular business goal.",
    items: [
      {
        title: "Startup MVP Development",
        body: [
          "A minimum viable product (MVP) tests your riskiest assumption with real users at the lowest responsible cost. The hard part is deciding what to leave out. We help founders turn a long feature list into one core user journey that is complete and polished, and we build on an architecture that can grow if the idea works. See our [MVP development services](/solutions/mvp-development).",
        ],
      },
      {
        title: "Enterprise Mobile Applications",
        body: [
          "Enterprise apps have requirements that consumer apps rarely face: single sign-on, mobile device management (MDM), role-based permissions, audit logs, integration with internal systems, and security reviews by IT. We plan for these from the start, because adding them later is expensive. Learn about [enterprise app development](/solutions/enterprise-app-development).",
        ],
      },
      {
        title: "E-commerce Mobile Applications",
        body: [
          "A shopping app earns its place on the home screen when it is faster and more personal than the mobile website. That means saved carts, one-tap checkout with Apple Pay or Google Pay, personalized offers, and push notifications for order status and price drops. See our [e-commerce app development](/industries/ecommerce-app-development) work.",
        ],
      },
      {
        title: "On-Demand Applications",
        body: [
          "On-demand apps for services such as delivery, ride-hailing, home services and bookings usually need three connected products: a customer app, a provider app and an admin panel. Real-time location, dispatch logic and payments that split between parties make these apps more complex than they look. Read about [on-demand app development](/solutions/on-demand-app-development).",
        ],
      },
      {
        title: "SaaS Mobile Applications",
        body: [
          "For SaaS companies, the mobile app is an extension of the web product. It shares accounts, subscriptions and data, and it focuses on the tasks people do away from their desks. Multi-tenant data access and subscription billing that follows store rules are common challenges. See [SaaS app development](/solutions/saas-app-development).",
        ],
      },
      {
        title: "Marketplace Applications",
        body: [
          "Marketplaces connect two groups of users, such as buyers and sellers or clients and professionals. They need listings, search, messaging, reviews, trust and safety features, and split payments. The first challenge is usually getting both sides to join, so the first version should make onboarding as easy as possible. Learn about [marketplace app development](/solutions/marketplace-app-development).",
        ],
      },
      {
        title: "Business Automation Applications",
        body: [
          "Many of the most valuable apps are internal: inspection checklists, inventory counts, approval workflows and field reporting. They replace paper, spreadsheets and phone calls with structured data that feeds your existing systems, which often means offline-first design and barcode or camera capture. See [business app development](/solutions/business-app-development).",
        ],
      },
      {
        // No customer-engagement page exists yet, so this item has no link.
        title: "Customer Engagement Applications",
        body: [
          "Loyalty programs, membership apps and branded community apps keep customers coming back between purchases. Success depends on giving users a reason to open the app every week, and on using personalization and notifications carefully so they help rather than annoy.",
        ],
      },
    ] satisfies PillarItem[],
    outro:
      "Teams adding AI features, such as smart search, recommendations or on-device assistants, can read about [AI mobile app development](/solutions/ai-mobile-app-development).",
  },

  comparison: {
    heading: "Native vs Cross-Platform Mobile App Development",
    intro:
      "There is no approach that is best for every app. The right choice depends on your audience, the features you need, your budget, your timeline and who will maintain the app. Here is how the four main options compare.",
    options: [
      {
        label: "Native iOS (Swift, SwiftUI)",
        text: "gives full and immediate access to every Apple API and the most platform-consistent experience. You need a separate Android app if you want both platforms.",
      },
      {
        label: "Native Android (Kotlin, Jetpack Compose)",
        text: "gives the same depth on Android, which matters for hardware integration and device fleets. Like native iOS, it covers only one platform.",
      },
      {
        label: "Flutter (Dart)",
        text: "renders its own UI from one codebase. This gives pixel-consistent visuals across platforms and strong performance for UI-heavy apps. New OS features may need native bridge code until Flutter supports them.",
      },
      {
        label: "React Native (JavaScript/TypeScript)",
        text: "uses native UI components through the React model. Its strength is sharing skills and some code with React web teams. Complex native features still need native modules.",
      },
    ],
    table: {
      caption: "Native iOS, native Android, Flutter and React Native compared",
      columns: [
        "Factor",
        "Native iOS",
        "Native Android",
        "Flutter",
        "React Native",
      ],
      rows: [
        [
          "Platform compatibility",
          "iPhone, iPad, Apple Watch, Mac",
          "Android phones, tablets, Wear OS, TV",
          "iOS, Android, web, desktop from one codebase",
          "iOS and Android from one codebase (web via separate tooling)",
        ],
        [
          "Development approach",
          "Swift, SwiftUI/UIKit, Xcode",
          "Kotlin, Jetpack Compose, Android Studio",
          "Dart, engine renders its own widgets",
          "JavaScript/TypeScript, React, renders native components",
        ],
        [
          "User experience",
          "Most consistent with iOS conventions",
          "Most consistent with Android conventions",
          "Highly consistent across platforms; platform details designed in deliberately",
          "Native components; feel close to native",
        ],
        [
          "Access to new OS features",
          "Same day",
          "Same day",
          "Through plugins or custom platform channels",
          "Through libraries or custom native modules",
        ],
        [
          "Maintenance",
          "Separate codebase per platform",
          "Separate codebase per platform",
          "One codebase, plus native code where needed",
          "One codebase, plus native modules where needed",
        ],
        [
          "Typical use cases",
          "Apple-first audiences, HealthKit/Apple Pay apps, high-performance media",
          "Hardware integration, rugged/enterprise devices, Android-majority markets",
          "MVPs, brand-heavy UIs, apps also targeting web or desktop",
          "Teams with React skills, content and commerce apps, marketplaces",
        ],
        [
          "Technology considerations",
          "Requires iOS specialists",
          "Requires Android specialists",
          "Dart is less common than JavaScript; smaller hiring pool",
          "Large JavaScript ecosystem; third-party library quality varies",
        ],
      ],
    } satisfies PillarTable,
    after: [
      "How we recommend an approach: if your app relies on cutting-edge device capabilities, heavy real-time graphics or deep integration with one platform, native is usually worth the extra cost. If you need both platforms quickly, with a shared roadmap and a limited budget, cross-platform is usually the better choice. Some products use both, with a cross-platform core and native modules for demanding features.",
      "For a deeper comparison of the two leading frameworks, read [Flutter vs React Native](/resources/flutter-vs-react-native). If you are deciding which platform to launch first, see [iOS vs Android](/resources/ios-vs-android).",
    ],
  },

  techStack: {
    heading: "Mobile App Development Technologies & Tech Stack",
    intro:
      "A tech stack is the set of languages, frameworks and services that make up your app. Each layer has its own job, and choosing well affects performance, hiring, hosting costs and how easy the app is to maintain over the next five years. See the full [technologies we work with](/technologies).",
    table: {
      caption: "Mobile app tech stack by category",
      columns: ["Category", "Technologies", "What it does"],
      rows: [
        [
          "[Programming languages](/technologies#languages)",
          "Swift, Kotlin, Java, Dart, JavaScript, TypeScript, Python",
          "Swift and Kotlin power native apps. Dart powers Flutter. JavaScript/TypeScript power React Native and web. Python powers backends, data work and machine learning",
        ],
        [
          "[Mobile frameworks](/technologies#mobile-frameworks)",
          "Flutter, React Native, Ionic, .NET MAUI",
          "Build iOS and Android from shared code. Ionic suits web-skilled teams; .NET MAUI suits Microsoft-centric companies",
        ],
        [
          "[Frontend](/technologies#frontend)",
          "React.js, Next.js",
          "Web dashboards, admin panels and marketing sites that share APIs with the app",
        ],
        [
          "[Backend](/technologies#backend)",
          "Node.js, Laravel, Python, Django, .NET",
          "Business logic, authentication, APIs, background jobs",
        ],
        [
          "[Cloud](/technologies#cloud)",
          "AWS, Azure, Google Cloud, Firebase",
          "Hosting, storage, push messaging, serverless functions, scaling",
        ],
        [
          "[Databases](/technologies#databases)",
          "PostgreSQL, MySQL, MongoDB, Firebase Firestore",
          "Relational data and transactions (PostgreSQL, MySQL), flexible documents (MongoDB), real-time sync (Firestore)",
        ],
      ],
    } satisfies PillarTable,
    after: [
      "Specific technology pages: [Swift app development](/ios-development/swift-app-development), [Kotlin development](/technologies/kotlin-development), [Node.js development](/technologies/nodejs-development), [Python development](/technologies/python-development), [AWS development](/technologies/aws-development) and [Firebase development](/technologies/firebase-development).",
      "How we choose: we look at the skills of the team that will own the app later, existing systems the app must connect to, compliance needs (for example HIPAA hosting requirements), expected traffic, and total cost of ownership. A popular tool is not automatically the right one for your project.",
    ],
  },

  process: {
    heading: "Our Mobile App Development Process",
    intro:
      "Every project follows the same structured software development lifecycle, scaled to its size. You see working builds on your own phone throughout the project, not only at the end. Read the full [mobile app development process guide](/resources/app-development-process).",
    steps: [
      {
        title: "Discovery & requirements analysis",
        does: "Stakeholder interviews, user research, competitor review, technical constraints, success metrics",
        get: "Requirements document, user personas, prioritized feature list",
      },
      {
        title: "Business strategy & project planning",
        does: "Scope the first release, estimate effort, plan milestones, identify risks",
        get: "Product roadmap, milestone plan, estimate, risk log",
      },
      {
        title: "UI/UX design & prototyping",
        does: "User flows, wireframes, visual design, usability testing on clickable prototypes",
        get: "Clickable prototype, design system, developer-ready screens",
      },
      {
        title: "Technology selection & architecture",
        does: "Choose native or cross-platform, backend stack, cloud, data model, security approach",
        get: "Architecture document, tech stack rationale, repository and CI/CD setup",
      },
      {
        title: "Mobile application development",
        does: "Iterative sprints, starting with a thin vertical slice that works end to end",
        get: "Installable builds every sprint, sprint demos, progress reports",
      },
      {
        title: "Backend & API integration",
        does: "Build services, connect third-party APIs and internal systems, admin tools",
        get: "Documented APIs, admin panel, integration tests",
      },
      {
        title: "Testing & quality assurance",
        does: "Functional, regression, performance, security and accessibility testing on real devices",
        get: "Test reports, resolved defect log, release candidate",
      },
      {
        title: "App Store & Google Play deployment",
        does: "Store listings, screenshots, privacy declarations, review submission, staged rollout",
        get: "Live app in both stores, under your developer accounts",
      },
      {
        title: "Maintenance & continuous improvement",
        does: "Monitoring, crash fixes, OS updates, analytics review, feature roadmap",
        get: "Monthly updates, release notes, prioritized backlog",
      },
    ],
    timeline:
      "Timelines depend on scope. As a general guide, a basic app may take about 2–3 months, a medium-complexity app 3–6 months, and an advanced enterprise app 6–12 months or longer.",
  },

  industries: {
    heading: "Mobile App Development for Different Industries",
    intro:
      "Each industry has its own rules, user expectations and integrations. Knowing them early prevents expensive rework.",
    items: [
      {
        slug: "healthcare-app-development",
        title: "Healthcare",
        body: "Patient portals, telehealth video, appointment booking, remote patient monitoring with wearables, and medication reminders. Apps that handle protected health information must be designed for HIPAA requirements, including encryption, access controls, audit trails and business associate agreements with hosting providers. See [healthcare app development](/industries/healthcare-app-development).",
      },
      {
        slug: "fintech-app-development",
        title: "Fintech",
        body: "Digital wallets, peer-to-peer payments, budgeting tools, investment and lending apps. Key requirements include strong authentication, PCI DSS-aware payment handling, fraud signals, and KYC/AML verification through specialist providers. See [fintech app development](/industries/fintech-app-development).",
      },
      {
        slug: "banking-app-development",
        title: "Banking",
        body: "Mobile banking, account opening, card controls and secure messaging. These apps usually integrate with core banking systems and must pass the bank's own security and compliance reviews, so architecture and documentation get as much attention as features. See [banking app development](/industries/banking-app-development).",
      },
      {
        slug: "ecommerce-app-development",
        title: "E-commerce and Retail",
        // The e-commerce page is already linked from the Solutions section.
        body: "Shopping apps, loyalty programs, in-store modes with barcode scanning, and buy-online-pick-up-in-store flows connected to inventory and POS systems.",
      },
      {
        slug: "education-app-development",
        title: "Education",
        body: "Learning platforms, course apps, tutoring marketplaces and school communication tools. Important points are offline content, progress tracking, accessibility, and privacy rules such as FERPA and COPPA when students or children are involved. See [education app development](/industries/education-app-development).",
      },
      {
        slug: "logistics-app-development",
        title: "Logistics and Transportation",
        body: "Driver apps, proof-of-delivery with photo and signature capture, fleet tracking, warehouse scanning and route optimization. Offline reliability and battery efficiency matter more here than visual polish. See [logistics app development](/industries/logistics-app-development).",
      },
      {
        slug: "real-estate-app-development",
        title: "Real Estate",
        body: "Property search with map views, virtual tours, agent-client messaging, tenant portals and maintenance requests. These apps often integrate with MLS data feeds and property management systems. See [real estate app development](/industries/real-estate-app-development).",
      },
      {
        slug: "food-delivery-app-development",
        title: "Food Delivery",
        body: "Customer ordering, restaurant dashboards and courier apps, connected by real-time order status and dispatch. Peak-hour load and accurate delivery estimates make or break the experience. See [food delivery app development](/industries/food-delivery-app-development).",
      },
      {
        slug: "travel-app-development",
        title: "Travel and Hospitality",
        body: "Booking engines, itinerary management, mobile check-in, digital room keys and loyalty programs. These apps usually integrate with booking and property management systems and must work for travelers on poor connections. See [travel app development](/industries/travel-app-development).",
      },
      {
        slug: "fitness-app-development",
        title: "Fitness and Wellness",
        body: "Workout tracking, class booking, coaching, nutrition logging, and wearable integration through Apple HealthKit and Health Connect on Android. Subscription billing and features that keep users engaged long term are central. See [fitness app development](/industries/fitness-app-development).",
      },
    ],
  },

  features: {
    heading: "Essential Features of Modern Mobile Applications",
    intro:
      "Features should come from user needs and business goals, not from a competitor's checklist. Every feature adds build cost, testing effort and maintenance work. A useful filter: does this feature help users complete the main task the app exists for, or does it support a business goal you can measure?",
    items: [
      {
        label: "Secure authentication.",
        text: "Email, phone or social sign-in, biometrics (Face ID, fingerprint), multi-factor authentication and enterprise single sign-on, with secure token storage on the device.",
      },
      {
        label: "Push notifications.",
        text: "Transactional alerts (order shipped, appointment reminder) and targeted messages, with user-controlled preferences to avoid opt-outs.",
      },
      {
        label: "Payment gateway integration.",
        text: "Stripe, Braintree, Apple Pay and Google Pay for physical goods and services, and store in-app purchases where Apple and Google rules require them.",
      },
      {
        label: "Real-time data synchronization.",
        text: "Live chat, location tracking, collaborative updates and offline changes that sync without conflicts when the device reconnects.",
      },
      {
        label: "API integration.",
        text: "Connections to CRMs, ERPs, maps, shipping, identity and analytics services.",
      },
      {
        label: "Analytics and reporting.",
        text: "Event tracking, funnels and crash reporting, so product decisions are based on actual behavior.",
      },
      {
        label: "Cloud infrastructure.",
        text: "Hosting that scales with demand, with backups, monitoring and separate staging and production environments.",
      },
      {
        label: "Database management.",
        text: "A data model that supports today's features and future reporting, with encryption and access controls.",
      },
      {
        label: "User management.",
        text: "Roles, permissions, profiles, account deletion (required by both app stores) and admin tools for support teams.",
      },
      {
        label: "Scalability and performance.",
        text: "Fast startup, smooth scrolling, efficient battery and data use, and backends that handle peak load.",
      },
    ],
  },

  cost: {
    heading: "How Much Does Mobile App Development Cost?",
    intro:
      "Mobile app development cost depends on scope, so any fixed price quoted before discovery is a guess. These are the factors that change the budget most, and what to ask about each.",
    table: {
      caption: "What drives mobile app development cost",
      columns: ["Cost factor", "Why it matters"],
      rows: [
        [
          "App complexity",
          "The number of screens, user roles and business rules has the biggest effect on effort",
        ],
        [
          "Platform selection",
          "Two native apps cost more than one cross-platform app, and an admin web panel is a separate deliverable",
        ],
        [
          "Features and functionality",
          "Real-time features, offline sync, video and payments each add significant work",
        ],
        [
          "UI/UX design",
          "A custom design system and animation cost more than a template-based interface, and often pay back in retention",
        ],
        [
          "Backend architecture",
          "Using an existing backend is cheaper than building one. Multi-tenant and high-availability systems cost more",
        ],
        [
          "Third-party integrations",
          "Each integration adds build, testing and ongoing maintenance effort, and legacy systems are the hardest",
        ],
        [
          "Security & compliance",
          "HIPAA, PCI DSS or enterprise security reviews add design, documentation and testing work",
        ],
        [
          "Testing",
          "Device coverage, test automation and performance testing scale with your audience and risk",
        ],
        [
          "Maintenance",
          "Plan for ongoing yearly costs for updates, hosting, monitoring and improvements after launch",
        ],
      ],
    } satisfies PillarTable,
    after: [
      "Ways to control cost without cutting quality: launch with one well-built core journey, choose cross-platform when it fits, use proven services for commodity features (authentication, payments, messaging), and phase non-essential features into later releases.",
      "For budgeting guidance, read our [mobile app development cost guide](/cost-pricing) and [how much it costs to develop an app](/cost-pricing/cost-to-develop-an-app). For an estimate based on your own scope, [request a free consultation](/contact).",
    ],
  },

  whyUs: {
    heading: "Why Choose ClickMasters Mobile Development?",
    intro:
      "Choosing a mobile app development company is a decision you will live with for years. Here is how we work.",
    items: [
      {
        label: "Business-focused development.",
        text: "We start by asking what the app must achieve, such as revenue, retention or operational savings, and plan the scope around that.",
      },
      {
        label: "Custom solutions, not templates.",
        text: "Your workflows, integrations and users shape the product.",
      },
      {
        label: "Technology chosen for your project.",
        text: "We recommend native, Flutter or React Native based on your requirements, and we explain the trade-offs.",
      },
      {
        label: "Scalable architecture.",
        text: "Backends, data models and APIs designed for growth, so success does not force a rebuild.",
      },
      {
        label: "Structured, transparent workflow.",
        text: "We are a remote-first team, so the work runs on written plans, shared repositories and frequent builds you can install on your own phone.",
      },
      {
        label: "Clear communication.",
        text: "Regular demos, written progress updates and a single point of contact.",
      },
      {
        label: "You own your product.",
        text: "Source code lives in a repository under your organization, and store accounts are registered to your company. We sign an NDA before you share details.",
      },
      {
        label: "Testing built in.",
        text: "QA runs throughout development, not as a last-minute phase.",
      },
      {
        label: "Ongoing support.",
        text: "We maintain and improve the app after launch.",
      },
    ],
    outro:
      "Need to add people to an existing team instead? You can [hire mobile app developers](/hire-developers/mobile-app-developers) or a [dedicated development team](/hire-developers/dedicated-development-team).",
  },

  finalCta: {
    heading: "Let's Discuss Your Mobile App Development Project",
    body: "Whether you have a detailed specification or a few notes on a napkin, the next step is a conversation. Tell us about your app idea, the users you want to reach and the business problem you want to solve. We will help you think through the right features, platforms and technologies, and give you an honest view of timeline and budget.",
    points: [
      "Share your application idea, under NDA",
      "Discuss your business requirements and constraints",
      "Explore which technologies fit your goals",
      "Get a clear plan, timeline and pricing within 24 hours",
    ],
  },
};

/**
 * FAQs for the pillar. Plain text only (they also feed FAQPage schema), so
 * links to the matching guides are rendered from `faqLinks` instead.
 */
export const pillarFaqs: FaqItem[] = [
  {
    q: "What are mobile app development services?",
    a: "They cover everything needed to take an app from idea to the App Store and Google Play and keep it running: product discovery, UX/UI design, iOS, Android or cross-platform development, backend and API development, testing, store submission, and ongoing maintenance. Some companies offer only coding. A full-service partner handles the whole lifecycle.",
  },
  {
    q: "How much does it cost to develop a mobile app in the USA?",
    a: "Cost depends on complexity, platforms, features, integrations, design, security requirements and post-launch support. A focused MVP costs far less than a multi-role enterprise platform. The most reliable estimate comes from a short discovery phase that defines the scope. Our cost guide explains the factors in detail.",
  },
  {
    q: "How long does mobile app development take?",
    a: "As a general guide, a basic app takes about 2–3 months, a medium-complexity app 3–6 months, and an advanced enterprise app 6–12 months or longer. Clear requirements, fast feedback and a well-scoped first release shorten timelines more than adding developers does.",
  },
  {
    q: "Should I develop an iOS or Android app first?",
    a: "Launch first where your users are. In the US, iPhone has a large share of users, and iOS users often spend more on apps, which is why many consumer startups start there. Android leads in many international markets and on enterprise device fleets. If you need both from day one, cross-platform development avoids choosing.",
  },
  {
    q: "What is the difference between native and cross-platform development?",
    a: "Native apps are built separately for each platform in Swift (iOS) or Kotlin (Android). They give the deepest access to device features and platform-standard behavior. Cross-platform apps (Flutter or React Native) share one codebase for both platforms, which usually reduces cost and keeps features in sync. The trade-off is an extra layer that occasionally needs native code.",
  },
  {
    q: "Is Flutter good for business applications?",
    a: "Yes, for many business apps. Flutter suits apps that need a consistent branded interface across iOS and Android, fast development from one codebase, and possibly web or desktop versions. It is less ideal when an app depends heavily on brand-new platform APIs or on a team that already works in JavaScript.",
  },
  {
    q: "How do Flutter and React Native differ for a business app?",
    a: "Flutter uses Dart and draws its own UI, which gives very consistent visuals. React Native uses JavaScript or TypeScript and renders native components, which suits teams with React web experience. Both are mature and used in production apps. Our full Flutter vs React Native comparison covers the trade-offs.",
  },
  {
    q: "Can you build custom mobile applications?",
    a: "Yes. We build apps around your specific workflows, data and integrations rather than adapting a template. That includes customer-facing apps, internal operations tools, and apps that connect to existing CRMs, ERPs and legacy databases.",
  },
  {
    q: "Do you provide backend and API development?",
    a: "Yes. We design and build the servers, databases, authentication, admin panels and APIs behind the app, and we integrate third-party services such as payments, maps and analytics. If you already have a backend, we can extend it for mobile use.",
  },
  {
    q: "Do you provide mobile app maintenance?",
    a: "Yes. Maintenance covers OS and device compatibility updates, crash and performance monitoring, security and dependency updates, store policy compliance, and new features. We also take over apps built by other teams after a code review.",
  },
  {
    q: "Can you help develop a startup MVP?",
    a: "Yes. We help founders narrow the idea to a core user journey, validate it with a prototype, and build an MVP on an architecture that can grow. Our MVP development page explains the approach.",
  },
  {
    q: "How do I start a mobile app development project?",
    a: "Share your idea through our contact page, even if it is only a rough description. We sign an NDA, review your goals, and reply within 24 hours with a clear plan, timeline and pricing. From there, a short discovery phase turns the idea into a detailed scope.",
  },
  // Placed on this page by the consolidated SEO FAQ document (commit 7d19176).
  {
    q: "How can I find full-service digital agencies that handle UI/UX design and coding?",
    a: "Look for agencies providing business analysis, UI/UX design, wireframing, prototyping, mobile development, backend integration, testing, and deployment. One coordinated team can improve project communication, design consistency, and delivery efficiency.",
  },
  {
    q: "What App Store submission services do mobile development companies provide?",
    a: "Services may include app packaging, code signing, metadata, screenshots, privacy disclosures, testing, and submission to the Apple App Store and Google Play. Providers may also help respond to review feedback, resolve publishing issues, and manage updates.",
  },
];

/** Link shown under a FAQ answer: question -> [anchor, path]. */
export const faqLinks: Record<string, [string, string]> = {
  "How much does it cost to develop a mobile app in the USA?": [
    "Read the mobile app cost guide",
    "/cost-pricing",
  ],
  "How do Flutter and React Native differ for a business app?": [
    "Compare Flutter and React Native",
    "/resources/flutter-vs-react-native",
  ],
  "Can you help develop a startup MVP?": [
    "See our MVP approach",
    "/solutions/mvp-development",
  ],
  "How do I start a mobile app development project?": [
    "Contact our team",
    "/contact",
  ],
};

// ---------------------------------------------------------------------------
// Link check: every [text](/path) in the content above must be a real page.
// ---------------------------------------------------------------------------
const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

function checkPillarLinks() {
  const text = JSON.stringify(pillar);
  const problems: string[] = [];
  for (const match of text.matchAll(LINK)) {
    const path = match[2].split("#")[0];
    if (!validPaths.has(path)) problems.push(`bad link ${match[2]}`);
  }
  for (const [, path] of Object.values(faqLinks)) {
    if (!validPaths.has(path)) problems.push(`bad FAQ link ${path}`);
  }
  if (problems.length) {
    throw new Error(
      `content/pages/pillar-mobile-app-development.ts:\n- ${problems.join("\n- ")}`,
    );
  }
}

checkPillarLinks();
