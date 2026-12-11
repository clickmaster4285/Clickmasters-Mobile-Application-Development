import { isLivePath } from "@/content/pages";

/**
 * Homepage copy (US homepage SEO rewrite, December 2026).
 *
 * Claims are limited to what the site already states elsewhere: remote-first,
 * NDA before details, reply within 24 hours, store release handled, the
 * client owns code and infrastructure, maintenance plans, testing of apps
 * built by other teams. No client names, statistics, years, awards or case
 * studies (the /case-studies archive is retired and returns 410).
 *
 * Links use the site's established nested routes. The brief's flat URLs
 * (/services/ios-app-development, /solutions/startup-mvp-development, ...)
 * are not routes in this project; see the delivery report for the mapping.
 */

export type Card = { title: string; href: string; text: string };

export const S = {
  pillar: "/services/mobile-app-development",
  ios: "/services/mobile-app-development/ios-app-development",
  android: "/services/mobile-app-development/android-app-development",
  cross: "/services/mobile-app-development/cross-platform-app-development",
  flutter: "/services/mobile-app-development/flutter-app-development",
  reactNative: "/services/mobile-app-development/react-native-app-development",
  custom: "/services/mobile-app-development/custom-app-development",
  design: "/services/app-design-engineering/mobile-app-design",
  backend: "/services/app-design-engineering/backend-development",
  api: "/services/app-design-engineering/api-development",
  testing: "/services/quality-testing/mobile-app-testing",
  maintenance: "/services/app-lifecycle/app-maintenance",
  modernization: "/services/app-lifecycle/app-modernization",
} as const;

export const heroValuePoints = [
  "Native iOS and Android development",
  "Flutter and React Native solutions",
  "End-to-end mobile app engineering",
];

export const companyIntro = [
  "Most app projects that struggle don't fail on code. They fail because the first release tries to do too much, the platform choice doesn't fit the users, or nobody planned for what happens after launch. That's why our work starts with your business requirements: who the app is for, what it must do on day one and which systems it has to connect to.",
  "From there, we turn the idea into a product specification, choose the technology that fits it, design an interface your users can pick up without instructions, and build on an architecture that can grow with the product. Every release is tested before it reaches the stores, and we stay involved after launch to keep the app current and improve it.",
  "Planning, design, development, testing and support are handled by one remote-first team, so nothing gets lost between vendors. [Explore our mobile app development services](/services) to see how each stage works.",
];

export const primaryServices: Card[] = [
  {
    title: "Mobile App Development",
    href: S.pillar,
    text: "End-to-end mobile app development for businesses that want one team accountable for the whole product. We start with discovery and a scoped first release, then handle UI/UX design, app and backend engineering, testing on real devices and submission to the App Store and Google Play. Larger products are split into phases, so you can launch sooner and build on real user feedback.",
  },
  {
    title: "iOS App Development",
    href: S.ios,
    text: "Native iPhone and iPad apps built with Swift and SwiftUI that follow Apple's design conventions and use platform features such as Apple Pay, HealthKit, widgets and Face ID where your product needs them. TestFlight builds arrive early in the project, and App Store review requirements, including privacy details and demo accounts, are prepared alongside the code.",
  },
  {
    title: "Android App Development",
    href: S.android,
    text: "Native Android apps in Kotlin and Jetpack Compose, designed for the wide range of phones, tablets, screen sizes and OS versions your users actually carry. We agree on the supported device range up front, keep the target SDK current and release through Google Play's internal, closed and production tracks, so problems surface before a full rollout.",
  },
  {
    title: "Cross-Platform App Development",
    href: S.cross,
    text: "One codebase for iOS and Android when your product doesn't depend on deep platform-specific features. Shared UI and business logic reduce duplicated work and keep both apps in step, while native modules are added only where a feature requires them. If native development is the better choice for your users or roadmap, we'll tell you.",
  },
  {
    title: "Flutter App Development",
    href: S.flutter,
    text: "Flutter apps written in Dart, with a single UI layer that renders consistently on iOS and Android. Flutter suits products that need a custom, brand-led interface, smooth animation and one team maintaining both apps. We plan plugins, device permissions and native integrations early, and test on both platforms before every release.",
  },
  {
    title: "React Native App Development",
    href: S.reactNative,
    text: "React Native apps for businesses that want a cross-platform product built with JavaScript or TypeScript, often alongside an existing React web team. Native UI components give each platform a familiar feel, and shared code speeds up delivery. Library and framework upgrades are planned and tested carefully, because that's where cross-platform projects need the most attention.",
  },
];

export const capabilities: Card[] = [
  {
    title: "Custom Mobile App Development",
    href: S.custom,
    text: "Apps designed around your workflows, users and product goals instead of a template, from internal tools to customer-facing products with their own business rules.",
  },
  {
    title: "Mobile App UI/UX Design",
    href: S.design,
    text: "User journeys, wireframes, interactive prototypes and a visual design system, reviewed for usability before development begins.",
  },
  {
    title: "Mobile Backend Development",
    href: S.backend,
    text: "Server-side logic, databases, authentication, user roles and cloud infrastructure that keep your app's data secure and ready to scale.",
  },
  {
    title: "API Development & Integration",
    href: S.api,
    text: "Documented APIs and integrations with payment gateways, CRMs, ERPs, maps and other third-party services, so your app works with the systems you already use.",
  },
  {
    title: "Mobile App Testing & QA",
    href: S.testing,
    text: "Functional, compatibility, usability and regression testing on real devices and emulators, with a release checklist before each launch.",
  },
  {
    title: "App Maintenance & Support",
    href: S.maintenance,
    text: "OS and SDK updates, bug fixes, crash monitoring and small improvements that keep a live app stable and compatible after launch.",
  },
  {
    title: "App Modernization",
    href: S.modernization,
    text: "Upgrades for legacy apps: refactored architecture, technology migration and a refreshed user experience, delivered in phases while the app stays live.",
  },
];

export const solutions: Card[] = [
  {
    title: "Startup MVP Development",
    href: "/solutions/mvp-development",
    text: "A focused first version of your product that tests the riskiest assumption with real users. We cut the scope to the core journey, build it well enough to grow from, and add the analytics you need to decide what to build next based on evidence.",
  },
  {
    title: "On-Demand App Development",
    href: "/solutions/on-demand-app-development",
    text: "Apps that connect customers with service providers in real time: booking and scheduling, live tracking, in-app payments, ratings and notifications, plus the provider app and admin dashboard that keep the service running day to day.",
  },
  {
    title: "Marketplace App Development",
    href: "/solutions/marketplace-app-development",
    text: "Two-sided platforms where buyers and sellers each need their own experience. We plan listings, search, messaging, transactions and payouts, along with the moderation and admin tools that keep a marketplace trustworthy as it grows, on iOS, Android or both.",
  },
  {
    title: "Enterprise App Development",
    href: "/solutions/enterprise-app-development",
    text: "Business apps for employees, partners and field teams that fit into existing operations, with single sign-on, role-based access, ERP and CRM integrations, offline work and rollout through your mobile device management setup, with updates planned around each new OS release.",
  },
  {
    title: "Custom Business Applications",
    href: "/solutions/business-app-development",
    text: "Apps built around a company's own processes, such as field service, inspections, inventory, approvals and internal requests. They replace paper forms, spreadsheets and phone calls with a workflow your team can complete from a phone.",
  },
  {
    title: "SaaS App Development",
    href: "/solutions/saas-app-development",
    text: "Mobile apps that extend a SaaS product, giving subscribers access to their accounts, data and key workflows on the go. We handle multi-tenant data, subscription status and notifications, and keep the app in step with your web platform.",
  },
  {
    title: "AI-Powered Mobile Applications",
    href: "/solutions/ai-mobile-app-development",
    text: "Practical AI features inside mobile apps, such as smarter search, recommendations, document and image recognition, and assistants built on established AI models and APIs. Each feature is tested against real examples, with a sensible fallback when the AI isn't confident.",
  },
];

/** Shown under the solutions grid: the brief's two solutions with no solution page. */
export const solutionsNote =
  "Building a shopping app? See [e-commerce app development](/industries/ecommerce-app-development). Upgrading an app you already have? Start with [app modernization](/services/app-lifecycle/app-modernization).";

export const industries: (Card & { slug: string })[] = [
  {
    slug: "healthcare-app-development",
    title: "Healthcare",
    href: "/industries/healthcare-app-development",
    text: "Patient apps for appointments, telehealth and secure messaging, plus tools for care teams. HIPAA requirements and EHR integrations are planned from the start where they apply.",
  },
  {
    slug: "fintech-app-development",
    title: "Fintech",
    href: "/industries/fintech-app-development",
    text: "Payments, budgeting, lending and investing apps with secure sign-in, identity verification flows, transaction history and integrations with payment and banking providers.",
  },
  {
    slug: "ecommerce-app-development",
    title: "E-commerce and Retail",
    href: "/industries/ecommerce-app-development",
    text: "Shopping apps with product discovery, wish lists, fast checkout, saved payment methods, order tracking and loyalty features connected to your store and inventory systems.",
  },
  {
    slug: "logistics-app-development",
    title: "Logistics and Transportation",
    href: "/industries/logistics-app-development",
    text: "Driver, dispatch and customer apps with delivery tracking, proof of delivery, barcode scanning and offline mode for areas with weak coverage.",
  },
  {
    slug: "real-estate-app-development",
    title: "Real Estate",
    href: "/industries/real-estate-app-development",
    text: "Property search with map views and filters, listing management, tour scheduling, agent messaging and portals for tenants or owners.",
  },
  {
    slug: "education-app-development",
    title: "Education",
    href: "/industries/education-app-development",
    text: "Learning apps with courses, video lessons, quizzes and progress tracking, designed to be accessible on a range of devices and connections.",
  },
  {
    slug: "food-delivery-app-development",
    title: "Food and Grocery Delivery",
    href: "/industries/food-delivery-app-development",
    text: "Customer, courier and store apps for menus and catalogs, real-time order tracking, delivery slots, item substitutions and payments.",
  },
  {
    slug: "on-demand-app-development",
    title: "On-Demand Services",
    href: "/solutions/on-demand-app-development",
    text: "Booking apps for home services, beauty, repairs and more, with provider matching, scheduling, live status updates and in-app payments.",
  },
];

export const moreIndustries =
  "We also build [banking](/industries/banking-app-development), [travel](/industries/travel-app-development), [social media](/industries/social-media-app-development) and [fitness](/industries/fitness-app-development) apps.";

export const processSteps = [
  {
    title: "Product Discovery and Planning",
    text: "We define your business goals, target audience and user needs, agree on the scope of the first release and write down the assumptions and open questions.",
  },
  {
    title: "Technical Strategy and Architecture",
    text: "We confirm technical feasibility, recommend native or cross-platform development and plan the app, [backend](/services/app-design-engineering/backend-development) and integrations as one architecture.",
  },
  {
    title: "UI/UX Design",
    text: "User flows, wireframes, visual design and a clickable prototype, reviewed for usability before development starts. See [mobile app UI/UX design](/services/app-design-engineering/mobile-app-design).",
  },
  {
    title: "Application Development",
    text: "The app, backend and [API integrations](/services/app-design-engineering/api-development) are built in short sprints, with installable builds you can try on your own phone.",
  },
  {
    title: "Testing and Quality Assurance",
    text: "Functional, compatibility and performance testing on real devices, with issues fixed and retested before release. See [mobile app testing & QA](/services/quality-testing/mobile-app-testing).",
  },
  {
    title: "Deployment and Launch",
    text: "Store listings, privacy details, review notes and release builds are prepared for the App Store and Google Play, followed by a monitored rollout.",
  },
  {
    title: "Maintenance and Continuous Improvement",
    text: "After launch, [maintenance and support](/services/app-lifecycle/app-maintenance) covers OS updates, fixes and new features based on how people use the app.",
  },
];

export const techGroups: {
  name: string;
  items: { label: string; href?: string }[];
}[] = [
  {
    name: "Native iOS development",
    items: [{ label: "Swift" }, { label: "SwiftUI" }, { label: "Xcode" }],
  },
  {
    name: "Android development",
    items: [
      { label: "Kotlin", href: "/technologies/kotlin-development" },
      { label: "Java" },
      { label: "Jetpack Compose" },
      { label: "Android Studio" },
    ],
  },
  {
    name: "Cross-platform development",
    items: [{ label: "Flutter" }, { label: "Dart" }, { label: "React Native" }],
  },
  {
    name: "Backend, cloud and APIs",
    items: [
      { label: "Node.js", href: "/technologies/nodejs-development" },
      { label: "Python", href: "/technologies/python-development" },
      { label: "PostgreSQL" },
      { label: "Firebase", href: "/technologies/firebase-development" },
      { label: "AWS", href: "/technologies/aws-development" },
      { label: "REST and GraphQL APIs" },
    ],
  },
  {
    name: "Design and delivery",
    items: [
      { label: "Figma" },
      { label: "TestFlight" },
      { label: "Google Play Console" },
      { label: "CI/CD pipelines" },
    ],
  },
];

export const reasons = [
  {
    title: "Planning that starts with the business",
    body: "We list the flows, integrations and assumptions before quoting, so your estimate describes a real first release instead of a guess.",
  },
  {
    title: "Platform-specific engineering",
    body: "We build native and cross-platform apps, so the recommendation follows your product, audience and timeline, not a house favorite.",
  },
  {
    title: "Design centered on your users",
    body: "User flows and prototypes are reviewed before development, so changes happen on screens, where they're cheap, rather than in code.",
  },
  {
    title: "Architecture with growth in mind",
    body: "The app, backend and data model are planned together, so the first release can grow without starting over.",
  },
  {
    title: "Backend and integrations included",
    body: "APIs, admin tools and connections to payments, CRMs or industry systems are planned with the app, by the same team.",
  },
  {
    title: "Structured testing before every release",
    body: "Releases are tested on real devices against a test plan and a release checklist, with installable builds from early sprints.",
  },
  {
    title: "Store release is part of the plan",
    body: "Store listings, privacy answers, review notes and demo accounts are scheduled with the code, not left for launch week.",
  },
  {
    title: "Support after launch",
    body: "OS releases, SDK deprecations and store policy changes keep coming. Maintenance plans keep the app current and stable.",
  },
];

export const faqs = [
  {
    q: "What does a mobile app development company do?",
    a: "It turns a business idea into a working mobile app and keeps it running. That usually covers product discovery, UI/UX design, iOS and Android or cross-platform development, backend and API work, testing, App Store and Google Play submission, and maintenance after launch. At ClickMasters, one team handles all of these stages.",
  },
  {
    q: "How much does custom mobile app development cost?",
    a: "Cost depends on the platforms, the number of screens and features, design depth, backend complexity, integrations and testing scope. A focused MVP costs far less than a platform with several user roles, payments and real-time features. We quote in US dollars after a short scoping phase, once the flows and integrations are clear. Our [app development cost guide](/cost-pricing/cost-to-develop-an-app) explains the main cost drivers.",
  },
  {
    q: "How long does it take to develop a mobile application?",
    a: "It depends on scope. A focused first release with a few core features takes far less time than an app with many user roles and integrations. We give you a timeline with milestones during planning, larger products are delivered in phases, and you get installable builds along the way so progress is always visible.",
  },
  {
    q: "Should I choose native or cross-platform app development?",
    a: "Native development (Swift for iOS, Kotlin for Android) is usually the better fit when the app relies heavily on platform features, complex animation or maximum performance. Cross-platform development (Flutter or React Native) suits products that need both platforms from one codebase with a standard feature set. We recommend an approach after reviewing your users, features and roadmap.",
  },
  {
    q: "Can you develop both iOS and Android applications?",
    a: "Yes. We build separate native apps for each platform or a single cross-platform app for both, and we handle the releases on both the App Store and Google Play. Our [iOS vs Android guide](/resources/ios-vs-android) explains what differs between the two platforms.",
  },
  {
    q: "What is the difference between Flutter and React Native?",
    a: "Both build iOS and Android apps from one codebase. Flutter uses Dart and draws its own interface, which keeps visuals very consistent across devices. React Native uses JavaScript or TypeScript with native UI components, which suits teams that already work with React. The right choice depends on your design, team and integrations; our [Flutter vs React Native comparison](/resources/flutter-vs-react-native) covers the details.",
  },
  {
    q: "Do you provide mobile app UI/UX design?",
    a: "Yes. Our design work covers user research, user flows, wireframes, interactive prototypes and the final visual design. Designers work alongside the developers, so every screen is practical to build, and design can also be delivered as a standalone service.",
  },
  {
    q: "Can you integrate third-party APIs into a mobile app?",
    a: "Yes. We integrate payment gateways, maps, CRMs, ERPs, analytics, messaging and other third-party services, and build custom APIs when your app needs its own backend. Integrations are reviewed during scoping, so their limits and costs are known early.",
  },
  {
    q: "Do you provide mobile app testing and quality assurance?",
    a: "Yes. Testing covers functionality, device and OS compatibility, performance, usability and regression, on real devices and emulators. Each release goes through a checklist before submission, and we also test apps built by other teams.",
  },
  {
    q: "Can you maintain and update an existing mobile application?",
    a: "Yes, including apps built by other developers. We start with a technical review of the code, then take on bug fixes, OS and SDK updates, monitoring and new features. If the app has outgrown its foundation, we'll explain when modernization makes more sense than ongoing patches.",
  },
  {
    q: "Do you help businesses launch applications on app stores?",
    a: "Yes. We prepare the store listings, screenshots, privacy disclosures, review notes and demo accounts, submit the builds and respond to reviewer questions. We recommend publishing under your own developer accounts, so you keep full ownership of the app.",
  },
  {
    q: "How can I start a mobile app development project?",
    a: "Send us a short description of your idea, your goals and any deadlines through our [contact page](/contact). We can sign an NDA before you share details, we reply within 24 hours, and the first call covers scope, platform options and next steps.",
  },
];

// Fail the build on a homepage link that isn't a live route.
const allText = [
  ...companyIntro,
  solutionsNote,
  moreIndustries,
  ...processSteps.map((s) => s.text),
  ...faqs.map((f) => f.a),
].join("\n");
const allPaths = [
  ...Object.values(S),
  ...[...primaryServices, ...capabilities, ...solutions, ...industries].map(
    (c) => c.href,
  ),
  ...techGroups.flatMap((g) =>
    g.items.flatMap((i) => (i.href ? [i.href] : [])),
  ),
  ...[...allText.matchAll(/\]\((\/[^)]*)\)/g)].map((m) => m[1]),
  "/services",
  "/solutions",
  "/industries",
  "/contact",
];
const broken = [...new Set(allPaths)].filter((p) => !isLivePath(p));
if (broken.length)
  throw new Error(`Homepage links to missing routes: ${broken.join(", ")}`);
