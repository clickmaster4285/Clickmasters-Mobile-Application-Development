import {
  checkLongformLinks,
  type LongformHead,
  type LongformPage,
  type ServiceCategory,
} from "./longform";

/**
 * /services: the Services overview and navigation hub. It introduces all 13
 * service pages in four categories and links to each one. It does not repeat
 * the detail of /services/mobile-app-development, which stays the main
 * development pillar (different purpose: hub vs in-depth pillar).
 *
 * Service paths are the live routes. The brief listed four that do not
 * exist (custom-mobile-app-development, mobile-backend-development,
 * api-integration, app-maintenance-support); the live equivalents are used.
 *
 * Verified company facts only: remote-first, clients in the US and
 * worldwide, NDA before details, reply within 24 hours, client owns code and
 * infrastructure. No invented clients, numbers, awards or certifications.
 */

export const servicesOverviewHead: LongformHead = {
  section: "services",
  navLabel: "Services",
  eyebrow: "Mobile app development services",
  h1: "Mobile App Development Services for Modern Businesses",
  intro: [
    "ClickMasters helps businesses plan, design, build, test and maintain mobile applications. One team covers native iOS and Android development, cross-platform apps in Flutter and React Native, UI/UX design, backend and API engineering, QA and long-term support.",
    "Start with the service you need today, or talk to us about the whole product. We'll recommend the approach that fits your users, budget and timeline.",
  ],
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "mobile-app-development",
    label: "Mobile App Development",
    href: "/services/mobile-app-development",
    intro:
      "Building the app itself: native, cross-platform or fully custom, from the first release through the App Store and Google Play.",
    services: [
      {
        href: "/services/mobile-app-development",
        title: "Mobile App Development",
        body: "Our end-to-end development service for iOS, Android and cross-platform apps. It covers discovery, design, development, backend, testing and launch, with one team accountable for the whole product. Start here if you need a complete app rather than a single piece of the work.",
      },
      {
        href: "/services/mobile-app-development/ios-app-development",
        title: "iOS App Development",
        body: "Native iPhone and iPad apps built in Swift and SwiftUI. Choose native iOS when the product depends on Apple features such as HealthKit, Apple Pay, widgets or Apple Watch.",
      },
      {
        href: "/services/mobile-app-development/android-app-development",
        title: "Android App Development",
        body: "Native Android apps in Kotlin and Jetpack Compose, tested across the device range your users actually own. Built for Google Play requirements and Android-specific features.",
      },
      {
        href: "/services/mobile-app-development/cross-platform-app-development",
        title: "Cross-Platform App Development",
        body: "One shared codebase for iOS and Android, so features ship to both stores together. We help you decide whether Flutter or React Native suits your product and team.",
      },
      {
        href: "/services/mobile-app-development/flutter-app-development",
        title: "Flutter App Development",
        body: "Apps built with Flutter and Dart, with pixel-consistent interfaces on both platforms. A strong fit for design-led products and teams that want one UI codebase.",
      },
      {
        href: "/services/mobile-app-development/react-native-app-development",
        title: "React Native App Development",
        body: "iOS and Android apps written in TypeScript with React Native. Useful when you already have a React web team or want to share logic between web and mobile.",
      },
      {
        href: "/services/mobile-app-development/custom-app-development",
        title: "Custom Mobile App Development",
        body: "Apps built around your specific workflows, data and integrations instead of a template. For products with business rules, user roles or systems that off-the-shelf tools can't handle.",
      },
    ],
  },
  {
    id: "design-engineering",
    label: "App Design & Engineering",
    href: "/services/app-design-engineering",
    intro:
      "The experience users see and the systems behind it: design, server-side logic, data and the integrations your app depends on.",
    services: [
      {
        href: "/services/app-design-engineering/mobile-app-design",
        title: "Mobile App UI/UX Design",
        body: "User research, flows, wireframes, Figma prototypes and design systems. We design screens that are accessible and that engineers can build exactly as approved.",
      },
      {
        href: "/services/app-design-engineering/backend-development",
        title: "Mobile Backend Development",
        body: "APIs, databases, authentication, push notifications and admin tools, running in a cloud account you own. Built to stay reliable as your user base grows.",
      },
      {
        href: "/services/app-design-engineering/api-development",
        title: "API Development & Integration",
        body: "Custom REST and GraphQL APIs, plus integrations with payment gateways, CRMs, ERPs, maps and healthcare systems. Secrets stay on the server and failures are monitored.",
      },
    ],
  },
  {
    id: "quality-testing",
    label: "Quality & Testing",
    href: "/services/quality-testing",
    intro: "Evidence that every release works before your users try it.",
    services: [
      {
        href: "/services/quality-testing/mobile-app-testing",
        title: "Mobile App Testing & QA",
        body: "Manual and automated testing on real devices and emulators: functional, regression, compatibility, performance and accessibility checks. Every release gets a sign-off checklist.",
      },
    ],
  },
  {
    id: "lifecycle",
    label: "App Lifecycle Services",
    href: "/services/app-lifecycle",
    intro:
      "Keeping a live app healthy and moving it forward as platforms and needs change.",
    services: [
      {
        href: "/services/app-lifecycle/app-maintenance",
        title: "App Maintenance & Support",
        body: "OS and SDK updates, store policy changes, crash monitoring and bug fixes for apps already in production. Small, predictable releases instead of emergencies.",
      },
      {
        href: "/services/app-lifecycle/app-modernization",
        title: "App Modernization",
        body: "Upgrading legacy apps to current frameworks, architecture and store requirements, one module at a time where possible, so the product keeps running while it improves.",
      },
    ],
  },
];

const img = (src: string, alt: string) => ({
  src,
  alt,
  width: 1376,
  height: 768,
});

export const servicesOverview: LongformPage = {
  path: "/services",
  breadcrumbName: "Services",
  hero: {
    image: img(
      "/assets/services/Mobile_app_development_lifecycle.webp",
      "Illustration of a smartphone connected to wireframes, app screens, dashboards and backend services across the mobile app lifecycle",
    ),
    cta: {
      primaryLabel: "Discuss Your Project",
      secondaryLabel: "Explore Our Services",
      secondaryHref: "#services",
    },
    trust: [
      "NDA before you share details",
      "Reply within 24 hours",
      "You own the code and infrastructure",
    ],
  },
  sections: [
    {
      id: "overview",
      kicker: "Overview",
      heading: "One Team for Your Entire Mobile App Lifecycle",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "A successful mobile app needs more than code. It needs a clear product plan, an interface people understand, a backend that keeps data safe, testing that catches problems before users do, and support after launch. Our mobile application development services cover each of those stages, so you can work with one team instead of coordinating several vendors.",
        },
        {
          type: "p",
          text: "Most projects start with [end-to-end mobile app development](/services/mobile-app-development): we take a product from idea to the App Store and Google Play. Others need one specific capability, such as a design for a new feature, a backend for an app their own team is building, or QA before a big release. Every service on this page can be used on its own or combined with the others.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "End-to-end development:",
              text: "strategy, design, build, launch and support for a complete product.",
            },
            {
              label: "Native iOS and Android:",
              text: "Swift and Kotlin apps that use each platform's features fully.",
            },
            {
              label: "Cross-platform apps:",
              text: "Flutter or React Native, one codebase for both stores.",
            },
            {
              label: "Custom app engineering:",
              text: "apps shaped around your workflows, roles and systems.",
            },
            {
              label: "UI/UX design:",
              text: "research, prototypes and design systems your developers can build.",
            },
            {
              label: "Backend and API integration:",
              text: "servers, databases and connections to the tools you already use.",
            },
            {
              label: "Testing and QA:",
              text: "manual and automated testing on real devices before every release.",
            },
            {
              label: "Maintenance and modernization:",
              text: "keeping live apps current and upgrading older ones.",
            },
          ],
        },
      ],
    },
    {
      id: "services",
      kicker: "Services",
      heading: "Our Mobile App Development Services",
      tone: "dark",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Thirteen services in four groups. Each links to a dedicated page with the detail: what's included, how we work, technologies, cost factors and FAQs.",
        },
        { type: "services", categories: serviceCategories },
        {
          type: "cta",
          text: "Not sure which service you need? Tell us about your app and we'll recommend a starting point.",
        },
      ],
    },
    // Quality & Testing category (4 sections). Summary level only: the detail
    // (testing types, tools, FAQs) stays on /services/quality-testing/mobile-app-testing,
    // which remains the ranking page for testing keywords.
    {
      id: "why-it-matters",
      kicker: "Business value",
      heading: "Why Businesses Invest in Mobile App Development",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Mobile apps are rarely about technology for its own sake. These are the business outcomes our clients usually come to us for.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Mobile-first customer experiences.",
              text: "Customers expect to book, buy, pay and get support from their phones. A well-designed app turns those moments into a fast, reliable habit instead of a frustrating mobile website.",
            },
            {
              label: "Better internal workflows.",
              text: "Field teams, drivers, clinicians and sales staff work away from a desk. An app built for their tasks replaces paper forms, phone calls and re-typing data.",
            },
            {
              label: "Digital transformation that sticks.",
              text: "Moving a process onto mobile is a chance to simplify it. We map how work happens today before deciding what the app should do.",
            },
            {
              label: "Apps connected to your systems.",
              text: "The value of an app often comes from what it connects to: your CRM, ERP, payment provider or scheduling system. Data flows automatically instead of by hand.",
            },
            {
              label: "Usability that drives adoption.",
              text: "An app nobody understands doesn't get used. Research and testing with real users keep the interface simple and accessible.",
            },
            {
              label: "Quality and reliability.",
              text: "Crashes, slow screens and failed payments cost ratings and revenue. Structured QA protects the trust you've built with users.",
            },
            {
              label: "Room to evolve.",
              text: "Business needs change, and so do iOS and Android. Maintenance and modernization keep the app useful long after launch.",
            },
          ],
        },
      ],
    },
    {
      id: "lifecycle",
      kicker: "Approach",
      heading: "Our End-to-End Mobile App Development Approach",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Every app moves through the same lifecycle. This is how each stage maps to our services, so you can see where your project is today and what comes next.",
        },
        {
          type: "table",
          caption:
            "Mobile app lifecycle stages and the services that cover them",
          columns: ["Stage", "What happens", "Related service"],
          rows: [
            [
              "1. Business requirements and discovery",
              "Goals, users, constraints and existing systems are documented; risks are identified early.",
              "[Mobile app development](/services/mobile-app-development)",
            ],
            [
              "2. Product strategy and planning",
              "The first release is scoped, the platform approach is chosen and the roadmap is agreed.",
              "[Custom mobile app development](/services/mobile-app-development/custom-app-development)",
            ],
            [
              "3. UI/UX design",
              "User flows, wireframes, prototypes and the visual design system.",
              "[UI/UX design](/services/app-design-engineering/mobile-app-design)",
            ],
            [
              "4. Mobile app development",
              "The app is built natively or cross-platform in short, reviewable iterations.",
              "[iOS](/services/mobile-app-development/ios-app-development), [Android](/services/mobile-app-development/android-app-development) or [cross-platform](/services/mobile-app-development/cross-platform-app-development) development",
            ],
            [
              "5. Backend and API engineering",
              "Servers, databases, authentication and third-party integrations.",
              "[Backend development](/services/app-design-engineering/backend-development) and [API integration](/services/app-design-engineering/api-development)",
            ],
            [
              "6. Testing and quality assurance",
              "Functional, regression, device and performance testing before each release.",
              "[Testing and QA](/services/quality-testing/mobile-app-testing)",
            ],
            [
              "7. Application launch",
              "Store listings, privacy disclosures, review submission and a staged rollout.",
              "[Mobile app development](/services/mobile-app-development)",
            ],
            [
              "8. Ongoing maintenance and support",
              "OS updates, monitoring, bug fixes and small improvements.",
              "[Maintenance and support](/services/app-lifecycle/app-maintenance)",
            ],
            [
              "9. Modernization and future improvements",
              "Upgrading frameworks and architecture as the product and platforms change.",
              "[App modernization](/services/app-lifecycle/app-modernization)",
            ],
          ],
        },
        {
          type: "p",
          text: "Planning a project? Our guides cover [how to build an app](/how-to-build-an-app), [iOS development](/ios-development), [Android development](/android-development), [Flutter and React Native](/cross-platform-flutter-rn) and [what an app costs](/cost-pricing).",
        },
      ],
    },
    {
      id: "platforms",
      kicker: "Platforms",
      heading: "Mobile App Development Platforms and Approaches",
      tone: "white",
      aside: img(
        "/assets/services/Smartphone_with_UI_components.webp",
        "Illustration of a smartphone surrounded by app interface panels and connected components",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "The right platform depends on your users, the device features you need, your budget and who will maintain the app. Here is a short overview; each service page goes into detail.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              title: "Native iOS applications",
              body: [
                "Built in Swift and SwiftUI for iPhone, iPad and Apple Watch. The best choice when the app relies on deep Apple integrations or premium performance.",
              ],
              link: "See [iOS app development](/services/mobile-app-development/ios-app-development).",
            },
            {
              title: "Native Android applications",
              body: [
                "Built in Kotlin with Jetpack Compose for the wide range of Android phones and tablets, including enterprise and rugged devices.",
              ],
              link: "See [Android app development](/services/mobile-app-development/android-app-development).",
            },
            {
              title: "Cross-platform applications",
              body: [
                "One codebase that ships to both stores. It usually lowers cost and keeps features in step, with native modules where a platform feature needs them.",
              ],
              link: "See [cross-platform development](/services/mobile-app-development/cross-platform-app-development).",
            },
            {
              title: "Flutter applications",
              body: [
                "Google's UI toolkit, written in Dart. Flutter draws its own interface, so the design looks identical on iOS and Android.",
              ],
              link: "See [Flutter app development](/services/mobile-app-development/flutter-app-development).",
            },
            {
              title: "React Native applications",
              body: [
                "JavaScript and TypeScript with native UI components. A natural fit for teams that already use React on the web.",
              ],
              link: "See [React Native app development](/services/mobile-app-development/react-native-app-development).",
            },
          ],
        },
        {
          type: "p",
          text: "Still deciding? Our guides compare [iOS vs Android](/resources/ios-vs-android) and [Flutter vs React Native](/resources/flutter-vs-react-native).",
        },
      ],
    },
    {
      id: "technologies",
      kicker: "Technology",
      heading: "Technologies and Engineering Capabilities",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "We choose technologies for each project rather than forcing one stack on every app. These are the main tools behind our mobile, backend and data work.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "Native mobile",
              body: [],
              bullets: [
                {
                  label: "Swift and SwiftUI:",
                  text: "Apple's language and modern UI framework for iOS apps.",
                },
                {
                  label: "Kotlin and Java:",
                  text: "Kotlin for new Android work; Java in many existing Android codebases we maintain or modernize.",
                },
              ],
              link: "See [Kotlin development](/technologies/kotlin-development).",
            },
            {
              title: "Cross-platform",
              body: [],
              bullets: [
                {
                  label: "Flutter and Dart:",
                  text: "one UI codebase rendered identically on both platforms.",
                },
                {
                  label: "React Native, JavaScript and TypeScript:",
                  text: "native components driven by a shared TypeScript codebase.",
                },
              ],
            },
            {
              title: "Backend and APIs",
              body: [],
              bullets: [
                {
                  label: "Node.js and Python:",
                  text: "for APIs, background jobs and integrations.",
                },
                {
                  label: "REST and GraphQL APIs:",
                  text: "REST for most mobile and partner APIs, GraphQL for data-rich screens.",
                },
              ],
              link: "See [Node.js](/technologies/nodejs-development) and [Python](/technologies/python-development) development.",
            },
            {
              title: "Data and cloud",
              body: [],
              bullets: [
                {
                  label: "PostgreSQL:",
                  text: "a reliable relational database for business data, reporting and complex rules.",
                },
                {
                  label: "Firebase:",
                  text: "authentication, real-time data, push notifications and crash reporting, especially for early products.",
                },
                {
                  label: "AWS:",
                  text: "hosting and managed services for custom backends.",
                },
              ],
              link: "See [Firebase](/technologies/firebase-development) and [AWS](/technologies/aws-development) development.",
            },
          ],
        },
        {
          type: "p",
          text: "The full list is on our [technology stack](/technologies) page.",
        },
      ],
    },
    {
      id: "industries",
      kicker: "Industries",
      heading: "Industries We Support",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Requirements change a lot from one industry to the next: what data you handle, which rules apply, which systems the app must talk to and where people use it.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Healthcare:",
              text: "patient privacy, careful handling of health data, appointment and messaging flows, and integrations with clinical systems. See [healthcare app development](/industries/healthcare-app-development).",
            },
            {
              label: "FinTech:",
              text: "accurate balances and transactions, strong authentication, payment providers and clear audit trails. See [fintech app development](/industries/fintech-app-development).",
            },
            {
              label: "E-commerce and retail:",
              text: "fast product search, smooth checkout, inventory sync and order tracking that holds up on busy sale days. See [e-commerce app development](/industries/ecommerce-app-development).",
            },
            {
              label: "Education:",
              text: "video and course content on weak networks, progress across devices and accessibility for every learner. See [education app development](/industries/education-app-development).",
            },
            {
              label: "Logistics and transportation:",
              text: "offline-first apps for drivers, live location, barcode scanning and proof of delivery. See [logistics app development](/industries/logistics-app-development).",
            },
            {
              label: "Real estate:",
              text: "map-based search, listing feeds, rich photo galleries and lead capture. See [real estate app development](/industries/real-estate-app-development).",
            },
            {
              label: "Travel and hospitality:",
              text: "bookings, time zones, currencies and itinerary changes users can trust on the road. See [travel app development](/industries/travel-app-development).",
            },
            {
              label: "Enterprise businesses:",
              text: "single sign-on, role-based access, device management and connections to internal systems. See [enterprise app development](/solutions/enterprise-app-development).",
            },
          ],
        },
        {
          type: "p",
          text: "See every sector we cover on our [industries](/industries) page.",
        },
      ],
    },
    {
      id: "why-clickmasters",
      kicker: "Why ClickMasters",
      heading: "Why Choose ClickMasters?",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "ClickMasters is a remote-first mobile app development company working with businesses across the United States and worldwide. This is what you can expect when you work with us.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Business-focused development.",
              text: "We start from the outcome you need, not a feature list, and scope a first release that proves it.",
            },
            {
              label: "A structured lifecycle.",
              text: "Discovery, design, build, test, launch and support follow a clear process with visible progress at every stage.",
            },
            {
              label: "Platform-specific judgment.",
              text: "We recommend native or cross-platform based on your product, and we follow each store's guidelines.",
            },
            {
              label: "User-focused design.",
              text: "Interfaces are researched, prototyped and checked for accessibility before development begins.",
            },
            {
              label: "Sound technical architecture.",
              text: "Backends, APIs and data models are designed to stay secure and maintainable as the product grows.",
            },
            {
              label: "Quality assurance built in.",
              text: "Testing runs throughout development, not just in the final week.",
            },
            {
              label: "Ongoing support.",
              text: "We stay with the app after launch for updates, monitoring and improvements.",
            },
            {
              label: "Clear terms.",
              text: "We sign an NDA before you share details, reply within 24 hours, and you own the code and infrastructure.",
            },
          ],
        },
      ],
    },
    {
      id: "process",
      kicker: "Process",
      heading: "Our Project Development Process",
      tone: "dark",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "What working with us looks like, from the first call to life after launch.",
        },
        {
          type: "steps",
          items: [
            {
              title: "Initial consultation",
              body: "A conversation about your idea, users, goals and constraints. We sign an NDA first if you want one, and reply to new inquiries within 24 hours.",
              output: "Shared understanding and next steps.",
            },
            {
              title: "Requirement analysis",
              body: "We document features, user roles, integrations and technical constraints, and flag risks before they become expensive.",
              output: "Requirements and open questions.",
            },
            {
              title: "Project planning",
              body: "We agree the first-release scope, platform approach, milestones and team, so you know what will be delivered and when.",
              output: "Scope, timeline and estimate.",
            },
            {
              title: "UI/UX design",
              body: "User flows, wireframes and a clickable prototype you can test before code is written, followed by the final visual design.",
              output: "Approved designs and prototype.",
            },
            {
              title: "Development",
              body: "The app and backend are built in short iterations, with regular builds you can install and review.",
              output: "Working app builds.",
            },
            {
              title: "Testing",
              body: "Functional, regression and device testing run alongside development, with a final release check before submission.",
              output: "Test results and release sign-off.",
            },
            {
              title: "Deployment",
              body: "We prepare store listings and privacy disclosures, submit to the App Store and Google Play, and roll out in stages.",
              output: "Live app in the stores.",
            },
            {
              title: "Maintenance",
              body: "Monitoring, OS updates, bug fixes and improvements keep the app healthy as your users and needs grow.",
              output: "Ongoing releases and reports.",
            },
          ],
        },
        {
          type: "p",
          text: "Read the full breakdown of [our app development process](/resources/app-development-process).",
        },
      ],
    },
  ],
  faqHeading: "Mobile App Development Services: Frequently Asked Questions",
  faqs: [
    {
      q: "What mobile app development services do you offer?",
      a: "We offer 13 services in four groups: mobile app development (end-to-end, iOS, Android, cross-platform, Flutter, React Native and custom apps), app design and engineering (UI/UX design, backend development and API integration), quality and testing, and app lifecycle services (maintenance, support and modernization).",
    },
    {
      q: "Do you develop both iOS and Android applications?",
      a: "Yes. We build native [iOS apps](/services/mobile-app-development/ios-app-development) in Swift and native [Android apps](/services/mobile-app-development/android-app-development) in Kotlin, and we build cross-platform apps that run on both from one codebase.",
    },
    {
      q: "What is the difference between native and cross-platform development?",
      a: "Native apps are built separately for each platform with Apple's and Google's own tools, which gives full access to device features and the best performance. Cross-platform apps share one codebase across iOS and Android, which usually reduces cost and keeps features in step. We recommend one after reviewing your product's needs.",
    },
    {
      q: "Do you provide custom mobile app development?",
      a: "Yes. [Custom mobile app development](/services/mobile-app-development/custom-app-development) means the app is designed around your workflows, data, user roles and integrations rather than adapted from a template.",
    },
    {
      q: "Can you help with mobile app UI/UX design?",
      a: "Yes. Our [UI/UX design service](/services/app-design-engineering/mobile-app-design) covers user research, user flows, wireframes, interactive prototypes, visual design and design systems, with accessibility considered from the start. You can use it on its own or as part of a full build.",
    },
    {
      q: "Do you provide backend and API development?",
      a: "Yes. We build [mobile backends](/services/app-design-engineering/backend-development) with APIs, databases, authentication and admin tools, and we [integrate APIs](/services/app-design-engineering/api-development) such as payment gateways, CRMs, ERPs and maps.",
    },
    {
      q: "Do you provide mobile app testing and QA?",
      a: "Yes. [Mobile app testing and QA](/services/quality-testing/mobile-app-testing) includes manual and automated testing, real-device and compatibility checks, performance, API and accessibility testing, and a release sign-off checklist. We also test apps built by other teams.",
    },
    {
      q: "Can you maintain an existing mobile application?",
      a: "Yes. [App maintenance and support](/services/app-lifecycle/app-maintenance) covers OS and SDK updates, store policy changes, crash monitoring, bug fixes and small improvements. We start by reviewing the code and its current state, even if another team built it.",
    },
    {
      q: "Can you modernize legacy mobile applications?",
      a: "Yes. [App modernization](/services/app-lifecycle/app-modernization) upgrades older apps to current frameworks, architecture and store requirements. Where possible we modernize in stages, so the app keeps working for users during the transition.",
    },
    {
      q: "How much does mobile app development cost?",
      a: "Cost depends on the number of features and screens, the platforms, design complexity, backend and integrations, testing scope and support after launch. We give an estimate once the first release is scoped. Our [mobile app cost guide](/cost-pricing) explains what moves the budget.",
    },
    {
      q: "How long does it take to develop a mobile application?",
      a: "It depends on scope. A focused first release with a few core features takes far less time than a complex app with many roles and integrations. We give you a timeline with milestones during project planning; [our process](/resources/app-development-process) explains each stage.",
    },
    {
      q: "How can I start a mobile app development project?",
      a: "[Contact us](/contact) with a short description of your idea, your users and any deadlines. We'll reply within 24 hours, sign an NDA if you need one, and set up a consultation to discuss scope and next steps.",
    },
  ],
  finalCta: {
    primaryLabel: "Get in Touch",
    heading: "Ready to Build Your Next Mobile Application?",
    body: "Tell us what you want to build or improve. We'll discuss your requirements, recommend the right services and platform approach, and outline a clear plan for your project.",
    points: [
      "Share your idea under NDA",
      "Get a recommended approach and first-release scope",
      "Hear back within 24 hours",
    ],
    secondaryLabel: "Explore Mobile App Development",
    secondaryHref: "/services/mobile-app-development",
  },
  schema: {
    name: "Mobile App Development Services",
    serviceType: "Mobile application development",
    description:
      "Mobile app development services for businesses: iOS, Android, cross-platform, Flutter and React Native development, custom apps, UI/UX design, backend and API development, testing and QA, maintenance and modernization.",
    image: "/assets/services/Mobile_app_development_lifecycle.webp",
    itemList: serviceCategories.flatMap((category) =>
      category.services.map((service) => ({
        name: service.title,
        path: service.href,
      })),
    ),
  },
};

checkLongformLinks(servicesOverview);
