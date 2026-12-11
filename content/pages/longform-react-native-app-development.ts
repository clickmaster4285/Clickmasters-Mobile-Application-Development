import { checkLongformLinks, type LongformPage } from "./longform";

/**
 * /services/mobile-app-development/react-native-app-development: React Native service page under
 * /services/mobile-app-development/cross-platform-app-development and the mobile app development
 * pillar. Title, description, OG, H1 and intro live on the LandingPage
 * entry in services-core.ts.
 *
 * Images: public/assets/services/react-native (see CREDITS.md there).
 * No case studies: the "projects" section describes project types only.
 * React Context, GraphQL and Firebase are named as options, not as tools
 * ClickMasters claims to use on React Native projects.
 */
const img = (name: string, alt: string, width = 1200, height = 675) => ({
  src: `/assets/services/react-native/${name}.webp`,
  alt,
  width,
  height,
});

export const reactNativeLongform: LongformPage = {
  path: "/services/mobile-app-development/react-native-app-development",
  breadcrumbName: "React Native App Development",
  parents: [
    {
      name: "Mobile App Development",
      path: "/services/mobile-app-development",
    },
    {
      name: "Cross-Platform App Development",
      path: "/services/mobile-app-development/cross-platform-app-development",
    },
  ],
  hero: {
    image: img(
      "react-native-app-development-services-hero",
      "Smartphone on a stand showing an app interface next to a monitor with code",
    ),
    trust: [
      "NDA before you share details",
      "Reply within 24 hours",
      "Code, IP and store accounts are yours",
    ],
  },
  sections: [
    {
      id: "what-is-react-native",
      kicker: "Overview",
      heading: "What Is React Native App Development?",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "React Native is an open-source framework, created by Meta, for building mobile apps with React, the popular JavaScript library for user interfaces. Developers write the app in JavaScript or, more commonly today, TypeScript, which adds types that catch errors before they reach users.",
        },
        {
          type: "p",
          text: "React Native doesn't draw its own interface or run inside a web view. Your React components become real native UI components on iOS and Android, so lists, text inputs and navigation behave the way users expect on each platform.",
        },
        {
          type: "image",
          photo: img(
            "react-native-app-architecture",
            "Diagram of React Native architecture from TypeScript and React code through Hermes and JSI to native iOS and Android components",
            1600,
            900,
          ),
        },
        {
          type: "p",
          text: "Under the hood, modern React Native uses the New Architecture:",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "JSI",
              text: "lets JavaScript call native code directly.",
            },
            { label: "Fabric", text: "renders native UI." },
            {
              label: "TurboModules",
              text: "load native features when they're needed.",
            },
            {
              label: "Hermes,",
              text: "a JavaScript engine built for mobile, keeps startup fast and memory use low.",
            },
          ],
        },
        {
          type: "p",
          text: "When an app needs something the framework doesn't cover, developers write native modules in Swift or Kotlin and call them from TypeScript.",
        },
        {
          type: "p",
          text: "Businesses consider React Native mobile app development because it lets one team ship to both platforms. If you already have a React web product or React developers, it also lets you reuse skills, tools and some business logic.",
        },
        {
          type: "p",
          text: "React Native is one of the [cross-platform app development](/services/mobile-app-development/cross-platform-app-development) approaches we offer. It is part of our broader [mobile app development services](/services/mobile-app-development).",
        },
      ],
    },
    {
      id: "features",
      kicker: "Services",
      heading: "Our React Native App Development Services",
      tone: "white",
      blocks: [
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "Custom React Native App Development",
              body: [
                "We build React Native apps around your users, workflows and existing systems, from planning through store release.",
              ],
              bullets: [
                {
                  label: "Addresses:",
                  text: "off-the-shelf apps that don't fit, and the cost of maintaining separate iOS and Android codebases.",
                },
                {
                  label: "Use cases:",
                  text: "customer apps, SaaS companion apps, marketplaces, booking and membership apps, internal tools.",
                },
                {
                  label: "Technical considerations:",
                  text: "a library audit before we commit to dependencies, TypeScript throughout, and a clear choice between Expo and the bare workflow.",
                },
                {
                  label: "Deliverables:",
                  text: "architecture plan, installable development builds every sprint, source code in your repository, and store-ready releases.",
                },
              ],
            },
            {
              title: "React Native iOS App Development",
              body: [
                "Your React Native app ships to the App Store as a real iOS app, with native navigation, gestures and keyboard behavior. For features such as Apple Pay, HealthKit, widgets, Live Activities and App Intents, we write Swift modules and expose them to React Native. Builds go to TestFlight for testing, and App Store privacy details are prepared for submission.",
              ],
              link: "For apps that need a fully native build, see our [iOS app development services](/services/mobile-app-development/ios-app-development).",
            },
            {
              title: "React Native Android App Development",
              body: [
                "Android users run a wide range of devices, so we test on real phones across price tiers. We tune performance where mid-range devices struggle, such as long lists (using FlashList) and heavy animation (using Reanimated). We handle Android back navigation and permissions, and write Kotlin modules for Android-specific features. Releases go through Google Play's internal and closed testing tracks before production.",
              ],
              link: "For Android-only or hardware-heavy apps, see our [Android app development services](/services/mobile-app-development/android-app-development).",
            },
            {
              title: "Enterprise React Native App Development",
              body: [
                "Enterprise apps need SSO, role-based access, secure storage, offline work, audit logging, MDM-friendly configuration and integration with internal systems. For larger teams we use a strict structure: feature modules, typed API clients, shared design-system components, and separate development, staging and production environments. A React web team inside your company can review and contribute to the code.",
              ],
              bullets: [
                {
                  label: "Use cases:",
                  text: "employee and field-service apps, approval workflows, partner and dealer apps.",
                },
              ],
              link: "See our approach to [enterprise app development](/solutions/enterprise-app-development).",
            },
            {
              title: "React Native MVP Development",
              body: [
                "React Native suits MVPs that must launch on both stores, especially if you already have a React web app or plan one. We narrow the scope to one core user journey, prototype it, and ship it on an architecture you won't need to replace if the product works. Expo's managed tooling often shortens setup for MVPs.",
              ],
              bullets: [
                {
                  label: "Deliverables:",
                  text: "prioritized scope, clickable prototype, launch-ready MVP with analytics.",
                },
              ],
              link: "Learn about our [MVP development services](/solutions/mvp-development).",
            },
            {
              title: "React Native UI Implementation",
              body: [
                "We turn your designs into a typed component library: theme, typography, spacing, icons and motion, with platform-specific details where users expect them. Animations and gestures run on the native UI thread through Reanimated and Gesture Handler, so they stay smooth. Accessibility labels, dynamic type and screen-reader support are tested on both platforms.",
              ],
              link: "See our [mobile app design](/services/app-design-engineering/mobile-app-design) services.",
            },
            {
              title: "React Native Backend and API Integration",
              body: [
                "We connect React Native apps to REST or GraphQL APIs, authentication providers, payment processors, maps and analytics. Server data is cached and kept in sync with a data-fetching layer such as TanStack Query. Where you need a new backend, we can build it with Node.js, which lets the team share TypeScript types between the app and the server. Firebase is another option when fast backend features matter.",
              ],
              link: "See our [backend development](/services/app-design-engineering/backend-development) and [API development and integration](/services/app-design-engineering/api-development) services.",
            },
            {
              title: "React Native App Migration",
              body: ["Common migration paths:"],
              bullets: [
                {
                  label: "Native to React Native:",
                  text: "rebuild two separate native apps as one React Native app, or adopt it gradually (brownfield) by adding React Native screens to an existing native app one feature at a time.",
                },
                {
                  label: "Hybrid to React Native:",
                  text: "replace an aging Cordova, Ionic or Xamarin app.",
                },
                {
                  label: "Version and architecture upgrades:",
                  text: "bring an old React Native app up to a current version and the New Architecture, replacing libraries that are no longer maintained.",
                },
              ],
              link: "Every migration starts with a code and dependency audit. See our [app modernization services](/services/app-lifecycle/app-modernization).",
            },
            {
              title: "React Native App Testing and QA",
              image: img(
                "react-native-app-testing",
                "Person testing a mobile app on a smartphone in front of a laptop with code",
              ),
              body: [],
              bullets: [
                {
                  label: "Unit and component tests",
                  text: "with Jest and React Native Testing Library.",
                },
                {
                  label: "End-to-end tests",
                  text: "with Detox or Maestro for critical journeys such as sign-up and checkout.",
                },
                {
                  label: "Real-device testing",
                  text: "on iPhones and Android phones across OS versions.",
                },
                {
                  label: "Performance checks",
                  text: "for startup time, list scrolling and memory.",
                },
                {
                  label: "Crash and error monitoring",
                  text: "with Sentry after launch.",
                },
              ],
              link: "See our [mobile app testing services](/services/quality-testing/mobile-app-testing).",
            },
            {
              title: "React Native App Maintenance and Support",
              body: [
                "React Native, its libraries, Xcode and Android requirements change every year. Maintenance covers scheduled React Native and Expo SDK upgrades, dependency updates and replacement of abandoned libraries, OS compatibility, crash fixes and new features. It also covers a clear policy for over-the-air updates, so fixes ship quickly without breaking store rules.",
              ],
              link: "Read about [app maintenance and support](/services/app-lifecycle/app-maintenance).",
            },
          ],
        },
      ],
    },
    {
      id: "why-react-native",
      kicker: "Fit check",
      heading: "Why Choose React Native for Your Mobile App?",
      tone: "cream",
      blocks: [
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "Practical advantages",
              body: [],
              bullets: [
                {
                  label: "One development approach for iOS and Android.",
                  text: "UI, business logic and data handling are written once. Platform-specific code is added only where it's needed.",
                },
                {
                  label: "Reusable components.",
                  text: "A shared component library keeps screens consistent and speeds up new features. Some logic, types and validation can also be shared with a React web app.",
                },
                {
                  label: "The JavaScript and TypeScript ecosystem.",
                  text: "Developers use familiar tools, npm packages and React patterns, and TypeScript makes larger codebases safer to change.",
                },
                {
                  label: "Access to native device capabilities.",
                  text: "Camera, location, biometrics, notifications, Bluetooth and payments are available through libraries or custom Swift and Kotlin modules.",
                },
                {
                  label: "A large ecosystem of libraries and tools.",
                  text: "Meta maintains React Native, Expo provides tooling and build services, and companies across the industry contribute libraries.",
                },
                {
                  label: "Flexible backend integration.",
                  text: "React Native works with any REST or GraphQL API, Firebase, or a custom Node.js backend.",
                },
                {
                  label: "Faster fixes.",
                  text: "Over-the-air updates such as EAS Update can deliver JavaScript fixes between store releases, within App Store and Google Play rules.",
                },
              ],
            },
            {
              title: "Limitations and considerations",
              body: [],
              bullets: [
                {
                  label: "Platform-specific implementation.",
                  text: "Some features, such as widgets, Live Activities, advanced background work and some Bluetooth hardware, need native code and per-platform testing.",
                },
                {
                  label: "Native module dependencies.",
                  text: "Libraries that wrap native code can lag behind new OS releases or the New Architecture, so we audit libraries before committing to them.",
                },
                {
                  label: "Third-party library compatibility.",
                  text: "Not every npm package works in React Native, and some SDKs have no React Native support.",
                },
                {
                  label: "Performance for complex apps.",
                  text: "Most business apps perform very well, but long lists on low-end Android, heavy animation and real-time graphics need deliberate optimization. Graphics-intensive apps and games may be better built natively.",
                },
                {
                  label: "Ongoing maintenance.",
                  text: 'Skipping React Native upgrades creates "upgrade debt" that becomes expensive. Budget for regular upgrades.',
                },
                {
                  label: "OTA limits.",
                  text: "Over-the-air updates can change JavaScript, but not native code. They also must not change an app's core purpose without store review.",
                },
              ],
            },
          ],
        },
        {
          type: "p",
          text: "React Native is a strong choice for many apps, but not for all of them. We confirm the fit before any code is written.",
        },
      ],
    },
    {
      id: "technologies",
      kicker: "Technology",
      heading: "React Native Technology Stack",
      tone: "white",
      aside: img(
        "react-native-typescript-code",
        "Code editor displaying React component source code",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Each part of a React Native app has its own job. Here is what each technology does and when it is useful.",
        },
        {
          type: "table",
          caption:
            "React Native technology stack: what each part does and when it is useful",
          columns: ["Technology", "Purpose", "When it's useful"],
          rows: [
            [
              "React Native",
              "Framework that renders React components as native iOS and Android UI",
              "Every project",
            ],
            [
              "React",
              "Component and hooks model for building the interface",
              "Every project; shared mental model with React web",
            ],
            [
              "JavaScript",
              "The language React Native runs, executed by the Hermes engine",
              "Every project",
            ],
            [
              "TypeScript",
              "Typed JavaScript that catches errors at build time",
              "Our default for production apps",
            ],
            [
              "Expo",
              "Tooling, native modules, development builds and EAS build/update services",
              "Most new apps, including those with custom native code",
            ],
            [
              "React Navigation / Expo Router",
              "Native navigation stacks, tabs and deep links",
              "Every multi-screen app",
            ],
            [
              "Native modules",
              "Swift and Kotlin code exposed to JavaScript (TurboModules, Expo Modules API)",
              "Features without an existing library",
            ],
            [
              "Native APIs",
              "Platform capabilities: camera, location, biometrics, notifications, sensors",
              "Device features",
            ],
            [
              "iOS SDK / Android SDK",
              "Apple's and Google's platform toolkits, built with Xcode and Gradle",
              "Native modules, builds and store compliance",
            ],
            [
              "REST APIs",
              "Standard HTTP APIs to your backend and third-party services",
              "Almost every business app",
            ],
            [
              "GraphQL",
              "Flexible API queries for complex data (an option, with clients such as Apollo)",
              "Data-heavy apps with a GraphQL backend",
            ],
            [
              "Firebase",
              "Auth, database, push messaging and crash reporting as a service",
              "MVPs and apps needing fast backend features",
            ],
            [
              "State management",
              "Redux Toolkit, Zustand or React Context for app state; TanStack Query for server data",
              "Choose by app size and team. React Context suits small, shared state",
            ],
            [
              "Automated testing",
              "Jest, React Native Testing Library, Detox, Maestro",
              "Every production app",
            ],
            [
              "CI/CD workflows",
              "EAS Build, Fastlane or existing CI for signed builds and store uploads",
              "Repeatable releases to both stores",
            ],
          ],
        },
        {
          type: "p",
          text: "Our React Native work uses React Native, TypeScript, Hermes and the New Architecture (Fabric, TurboModules); Expo, Expo Router, React Navigation and config plugins; Reanimated, Gesture Handler and FlashList; TanStack Query, Zustand and Redux Toolkit; Swift and Kotlin native modules, the Expo Modules API, CocoaPods and Gradle; EAS Build, EAS Update and Fastlane; and Jest, React Native Testing Library, Detox, Maestro and Sentry. GraphQL, Firebase and React Context are used where a project calls for them.",
        },
        {
          type: "p",
          text: "See the [technologies we work with](/technologies#mobile-frameworks).",
        },
      ],
    },
    {
      id: "process",
      kicker: "Process",
      heading: "Our React Native App Development Process",
      tone: "dark",
      blocks: [
        {
          type: "image",
          photo: img(
            "react-native-app-development-process",
            "Nine-step React Native app development process from requirement discovery to maintenance",
            1600,
            900,
          ),
        },
        {
          type: "p",
          text: "Every React Native application development project follows these nine stages:",
        },
        {
          type: "steps",
          items: [
            {
              title: "Requirement discovery",
              body: "Goals, users, features and integrations, plus a React Native fit check that flags features needing native code.",
              output: "Requirements summary and fit recommendation.",
            },
            {
              title: "Technical planning",
              body: "Library and native-SDK audit, Expo or bare workflow decision, environments, and release and OTA policy.",
              output: "Technical plan and vetted dependency list.",
            },
            {
              title: "UI/UX design",
              body: "User flows, wireframes and visual design, with platform conventions for iOS and Android.",
              output: "Prototype and component inventory.",
            },
            {
              title: "Application architecture",
              body: "TypeScript project structure, navigation, state and data-fetching approach, and shared code with web if relevant.",
              output: "A working core slice that runs on both platforms.",
            },
            {
              title: "React Native development",
              body: "Feature sprints with development builds on real devices and regular demos.",
              output: "Installable builds each sprint.",
            },
            {
              title: "Backend and API integration",
              body: "APIs, authentication, payments, notifications and native modules, tested with real data.",
              output: "Working integrations and API documentation.",
            },
            {
              title: "Testing and quality assurance",
              body: "Unit, component and end-to-end tests, plus real-device, performance and accessibility testing.",
              output: "Test report and release candidate.",
            },
            {
              title: "App Store and Google Play deployment",
              body: "Signing, store listings, privacy declarations, review and staged rollout.",
              output: "The app live under your developer accounts.",
            },
            {
              title: "Maintenance and continuous improvement",
              body: "Scheduled upgrades, monitoring, OTA fixes within store rules, and new features.",
              output: "Regular releases and a prioritized backlog.",
            },
          ],
        },
        {
          type: "p",
          text: "See our general [app development process](/resources/app-development-process).",
        },
      ],
    },
    {
      id: "comparison",
      kicker: "Choosing an approach",
      heading: "React Native vs Flutter vs Native App Development",
      tone: "cream",
      blocks: [
        {
          type: "table",
          caption: "React Native, Flutter and native app development compared",
          columns: [
            "Factor",
            "React Native",
            "Flutter",
            "Native (Swift / Kotlin)",
          ],
          rows: [
            [
              "Development ecosystem",
              "React, npm, Expo; huge JavaScript community",
              "Dart, pub.dev; Google-maintained",
              "Apple and Google toolchains",
            ],
            [
              "Programming languages",
              "TypeScript / JavaScript",
              "Dart",
              "Swift (iOS), Kotlin (Android)",
            ],
            [
              "Code reuse",
              "High across iOS and Android; logic and types can be shared with React web",
              "High across iOS, Android, web and desktop",
              "None across platforms",
            ],
            [
              "UI implementation",
              "Real native components",
              "Flutter draws its own widgets",
              "Platform UI toolkits",
            ],
            [
              "Native functionality",
              "Libraries or Swift/Kotlin native modules",
              "Plugins or platform channels",
              "Direct, day-one access",
            ],
            [
              "Performance considerations",
              "Strong for most business apps; lists and animation need care",
              "Strong for custom, animation-heavy UI",
              "Most direct control",
            ],
            [
              "Development complexity",
              "One codebase plus native modules where needed",
              "One codebase plus native code where needed",
              "Two codebases, two skill sets",
            ],
            [
              "Maintenance requirements",
              "Regular RN/Expo upgrades and library updates",
              "Regular Flutter/Dart and package upgrades",
              "Yearly OS and SDK updates per app",
            ],
            [
              "Suitable project types",
              "Teams with React skills, SaaS companions, marketplaces, content and commerce",
              "Brand-led custom UI, MVPs, multi-platform products",
              "Deep platform features, hardware, graphics, one-platform audiences",
            ],
          ],
        },
        {
          type: "list",
          items: [
            {
              label: "React Native",
              text: "is often the better choice when you have React developers or a React web app, or want native platform components.",
            },
            {
              label: "Flutter",
              text: "may suit you better when the app has a highly custom, animation-heavy design that must look identical everywhere.",
            },
            {
              label: "Native",
              text: "is the right investment when the app depends on platform-specific capabilities or targets mainly one platform.",
            },
          ],
        },
        {
          type: "p",
          text: "No option is always faster or cheaper. We build with both React Native and [Flutter](/services/mobile-app-development/flutter-app-development). Read the detailed [Flutter vs React Native comparison](/resources/flutter-vs-react-native).",
        },
      ],
    },
    {
      id: "integrations",
      kicker: "Features",
      heading: "React Native Features and Integrations",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "These are common capabilities. What's possible depends on platform permissions, your technical requirements and whether third-party services support React Native.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Secure user authentication.",
              text: "Email, social login, Sign in with Apple, passkeys and enterprise SSO (OAuth/OIDC), with tokens in Keychain or Keystore.",
            },
            {
              label: "Push notifications.",
              text: "Apple Push Notification service and Firebase Cloud Messaging, with permission prompts timed to make sense to users.",
            },
            {
              label: "Payment gateway integration.",
              text: "Stripe and similar processors, Apple Pay and Google Pay, and in-app purchases for digital goods where store rules require them.",
            },
            {
              label: "Maps and location services.",
              text: "Maps, geofencing and live tracking, following each platform's background-location rules.",
            },
            {
              label: "Camera and media access.",
              text: "Photo and video capture, barcode and document scanning, and image upload.",
            },
            {
              label: "Biometric authentication.",
              text: "Face ID, Touch ID and Android biometrics for login and sensitive actions.",
            },
            {
              label: "Real-time messaging.",
              text: "Chat, live status and notifications over WebSockets or hosted real-time services.",
            },
            {
              label: "Third-party API integration.",
              text: "CRMs, ERPs, support desks, marketing and analytics tools.",
            },
            {
              label: "Database connectivity.",
              text: "Your server database through APIs, plus on-device storage (for example SQLite) for local data.",
            },
            {
              label: "Analytics integration.",
              text: "Event tracking and funnels, declared correctly in App Store privacy details and the Google Play Data safety form.",
            },
            {
              label: "Offline functionality.",
              text: "Cached data and queued actions that sync when the connection returns, where the app needs it.",
            },
            {
              label: "Admin panel connectivity.",
              text: "Apps connected to web dashboards for managing users, content and orders. A React-based admin panel can share types and logic with the app.",
            },
          ],
        },
      ],
    },
    {
      id: "use-cases",
      kicker: "Industries",
      heading: "Industries and Business Applications",
      tone: "cream",
      aside: img(
        "react-native-real-estate-app",
        "Person holding a smartphone showing a house photo in front of a home",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "React Native suits many industries. These are typical use cases; specific industry requirements are confirmed during discovery.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Healthcare.",
              text: "Appointment booking, telehealth companions and patient portals, designed with HIPAA safeguards. See [healthcare app development](/industries/healthcare-app-development).",
            },
            {
              label: "E-commerce.",
              text: "Shopping and loyalty apps with fast checkout, often sharing logic with a React storefront. See [e-commerce app development](/industries/ecommerce-app-development).",
            },
            {
              label: "Education.",
              text: "Course, tutoring and learning apps with video and progress tracking. See [education app development](/industries/education-app-development).",
            },
            {
              label: "Finance and fintech.",
              text: "Budgeting, payments and account apps with biometric login and strict security. See [fintech app development](/industries/fintech-app-development).",
            },
            {
              label: "Logistics.",
              text: "Driver and proof-of-delivery apps with scanning, photos and background location. See [logistics app development](/industries/logistics-app-development).",
            },
            {
              label: "Transportation.",
              text: "Ride, shuttle and fleet apps with live tracking and notifications.",
            },
            {
              label: "Real estate.",
              text: "Listing search, map views, saved searches and agent messaging. See [real estate app development](/industries/real-estate-app-development).",
            },
            {
              label: "Travel and hospitality.",
              text: "Booking, itineraries and guest services with offline trip details. See [travel app development](/industries/travel-app-development).",
            },
            {
              label: "On-demand services.",
              text: "Customer, provider and admin apps for delivery, home services and bookings. See [on-demand app development](/solutions/on-demand-app-development).",
            },
            {
              label: "Enterprise operations.",
              text: "Workforce, inspection and approval apps for mixed iPhone and Android fleets. See [business app development](/solutions/business-app-development).",
            },
          ],
        },
        {
          type: "p",
          text: "React Native also fits [SaaS app development](/solutions/saas-app-development), [marketplace app development](/solutions/marketplace-app-development) and [social media app development](/industries/social-media-app-development).",
        },
      ],
    },
    {
      id: "cost",
      kicker: "Cost",
      heading: "React Native App Development Cost",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "The cost of React Native app development services depends on the scope and technical requirements of your app. That's why we give an estimate only after a short discovery phase. These are the main cost factors:",
        },
        {
          type: "table",
          caption: "What drives React Native app development cost",
          columns: ["Cost factor", "How it affects the budget"],
          rows: [
            [
              "Application complexity",
              "User roles, business rules and workflows",
            ],
            [
              "Number of screens",
              "More screens and states mean more design, build and testing",
            ],
            [
              "UI/UX requirements",
              "Custom animation, theming and platform-specific details add time",
            ],
            [
              "Backend infrastructure",
              "Using an existing backend or Firebase usually costs less than building a custom one",
            ],
            [
              "API integrations",
              "Each payment, CRM, map or analytics integration adds effort",
            ],
            [
              "Native device integrations",
              "Features needing custom Swift/Kotlin modules cost more than ones with mature libraries",
            ],
            [
              "Security requirements",
              "Compliance (HIPAA, PCI DSS), SSO and security reviews add work",
            ],
            [
              "Testing requirements",
              "Automation level and real-device coverage on both platforms",
            ],
            [
              "Maintenance and updates",
              "Scheduled React Native upgrades, library updates and monitoring after launch",
            ],
          ],
        },
        {
          type: "p",
          text: "Two apps with the same number of screens can differ greatly in cost because of integrations, offline needs and native work. Discovery turns your feature list into a scoped plan you can budget against. Read our [mobile app development cost guide](/cost-pricing).",
        },
        {
          type: "cta",
          text: "Request a React Native project estimate, starting with a fit check for your feature list.",
        },
      ],
    },
    {
      id: "why-clickmasters",
      kicker: "Why ClickMasters",
      heading: "Why Work With ClickMasters?",
      tone: "cream",
      aside: img(
        "react-native-development-team",
        "Development team collaborating on laptops around a shared table",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "As a React Native app development company, we put fit, planning and native depth ahead of speed for its own sake. Here's what our React Native app developers bring to a project.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "A fit check before code.",
              text: "We confirm React Native suits your app, and we tell you when Flutter or native would serve you better.",
            },
            {
              label: "Planning that prevents rework.",
              text: "Library audits, an early Expo or bare-workflow decision, reproducible builds, and a written release and OTA policy.",
            },
            {
              label: "Native depth when React Native needs it.",
              text: "We write the Swift and Kotlin modules that libraries don't cover.",
            },
            {
              label: "Clear technical communication.",
              text: "Plans in writing, a shared repository, and TestFlight and Play builds you can install throughout the project. We're a remote-first team working with clients in the United States and worldwide.",
            },
            {
              label: "Quality assurance built in.",
              text: "Automated tests from unit to end-to-end, plus real-device checks on both platforms.",
            },
            {
              label: "Business-focused delivery.",
              text: "Scope is planned around your goals, with a clear first release and a backlog for what can wait.",
            },
            {
              label: "You own your product.",
              text: "An NDA is signed before you share details. Code and IP are assigned to your company. Store accounts are registered to you.",
            },
            {
              label: "Long-term support.",
              text: "Scheduled upgrades, monitoring and new features after launch.",
            },
          ],
        },
        {
          type: "p",
          text: "Prefer to add React Native app developers to your own team? See [hire React Native developers](/hire-developers/react-native-developers).",
        },
      ],
    },
    {
      id: "projects",
      kicker: "What we build",
      heading: "React Native Projects We Can Help You Build",
      tone: "white",
      blocks: [
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "SaaS companion apps",
              text: "that give web customers a mobile version of key workflows, sharing types and logic with the React web app.",
            },
            {
              label: "Marketplaces",
              text: "with buyer, seller and admin experiences, payments and messaging.",
            },
            {
              label: "MVPs",
              text: "launching on both stores with a limited budget.",
            },
            {
              label: "Upgrades",
              text: "of React Native apps several versions behind, including the move to the New Architecture.",
            },
            {
              label: "Brownfield adoption",
              text: "of React Native inside existing native apps.",
            },
          ],
        },
      ],
    },
  ],
  faqHeading:
    "React Native App Development Services: Frequently Asked Questions",
  faqs: [
    {
      q: "What is React Native app development?",
      a: "It's building mobile apps with React Native, Meta's open-source framework, using React and JavaScript or TypeScript. One codebase produces real native iOS and Android apps.",
    },
    {
      q: "Why should businesses choose React Native?",
      a: "It lets one team ship to both app stores. If you already work in React, it also reuses your team's skills and some web code. It fits most business apps well. It's less suitable for graphics-heavy apps or apps that depend mainly on platform-specific features.",
    },
    {
      q: "Can React Native build both iOS and Android applications?",
      a: "Yes. The same TypeScript codebase produces native iOS and Android apps. Platform-specific features are added with libraries or custom Swift and Kotlin modules.",
    },
    {
      q: "How much does React Native app development cost?",
      a: "It depends on complexity, screens, design, backend, integrations, native modules, security and testing. We provide estimates after a short discovery phase. See our [cost guide](/cost-pricing).",
    },
    {
      q: "How long does React Native app development take?",
      a: "As a general guide across mobile projects, a basic app takes about 2–3 months, a medium-complexity app 3–6 months, and an advanced enterprise app 6–12 months or longer. Your timeline is confirmed after discovery, and store review time is built into the launch plan.",
    },
    {
      q: "Is React Native suitable for enterprise applications?",
      a: "Yes, with the right foundations: TypeScript, a modular structure, automated testing, CI/CD, and SSO and MDM support. A React web team inside your company can also contribute to the code.",
    },
    {
      q: "What is the difference between React Native and Flutter?",
      a: "React Native uses TypeScript/JavaScript and renders native platform components. Flutter uses Dart and draws its own widgets. Both are production-ready, and the right choice depends on your team and your design. See our [Flutter vs React Native comparison](/resources/flutter-vs-react-native).",
    },
    {
      q: "Can React Native access native device features?",
      a: "Yes. Libraries cover the camera, location, biometrics, notifications, Bluetooth and payments. For anything else, custom native modules in Swift and Kotlin expose any iOS or Android API to the app.",
    },
    {
      q: "Is React Native suitable for e-commerce applications?",
      a: "Yes. It works well for catalogs, search, carts, Apple Pay and Google Pay, order tracking and notifications. It's especially useful when the online store is already built with React.",
    },
    {
      q: "Can an existing native app be migrated to React Native?",
      a: "Yes. You can rebuild the app in React Native, or adopt it gradually by adding React Native screens to the existing native app one feature at a time. We recommend a path after auditing the current code.",
    },
    {
      q: "Does React Native support third-party API integration?",
      a: "Yes. React Native apps connect to REST and GraphQL APIs and to services such as Stripe, Firebase, CRMs and analytics. Services without a React Native SDK can be connected through their APIs or a custom native module.",
    },
    {
      q: "Can React Native applications be published on the Apple App Store and Google Play Store?",
      a: "Yes. React Native apps are standard iOS and Android builds, and they go through the same App Store and Google Play review as fully native apps. Over-the-air updates must also follow each store's rules.",
    },
  ],
  finalCta: {
    heading: "Start Your React Native Project",
    body: "Planning a new app, an MVP, or a move to React Native? Tell us what the app needs to do and who it's for. We'll check whether React Native is the right fit, outline the architecture and native work, and give you an honest view of scope, timeline and cost.",
    points: [
      "Share your idea under NDA",
      "Get a React Native fit check for your feature list",
      "Receive a clear plan, timeline and pricing within 24 hours",
    ],
    secondaryLabel: "Explore Our Development Services",
    secondaryHref: "/services",
    image: img(
      "react-native-project-consultation",
      "Video call with several participants on a laptop screen",
    ),
  },
  schema: {
    name: "React Native App Development Services",
    serviceType: "React Native mobile application development",
    description:
      "React Native app development for iOS and Android in TypeScript, including native modules, UI implementation, backend and API integration, testing, store releases and maintenance.",
    image:
      "/assets/services/react-native/react-native-app-development-services-hero.webp",
    parent: [
      {
        name: "Cross-Platform App Development",
        path: "/services/mobile-app-development/cross-platform-app-development",
      },
      {
        name: "Mobile App Development Services",
        path: "/services/mobile-app-development",
      },
    ],
  },
};

checkLongformLinks(reactNativeLongform);
