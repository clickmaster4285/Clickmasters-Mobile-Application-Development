import { checkLongformLinks, type LongformPage } from "./longform";

/**
 * /services/mobile-app-development/flutter-app-development: Flutter-specific service page under
 * /services/mobile-app-development/cross-platform-app-development and the mobile app development
 * pillar. Title, description, OG, H1 and intro live on the LandingPage
 * entry in services-core.ts.
 *
 * Images: public/assets/services/flutter (see CREDITS.md there).
 * No case studies: the "projects" section describes project types only.
 */
const img = (name: string, alt: string, width = 1200, height = 675) => ({
  src: `/assets/services/flutter/${name}.webp`,
  alt,
  width,
  height,
});

export const flutterLongform: LongformPage = {
  path: "/services/mobile-app-development/flutter-app-development",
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
      "flutter-app-development-services-hero",
      "Hand holding a smartphone showing a colorful mobile app interface",
    ),
    trust: [
      "NDA before you share details",
      "Reply within 24 hours",
      "Code, IP and store accounts are yours",
    ],
  },
  sections: [
    {
      id: "what-is-flutter",
      kicker: "Overview",
      heading: "What Is Flutter App Development?",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Flutter is Google's open-source UI toolkit for building apps from a single codebase. Developers write the app in Dart, a programming language that compiles to fast native machine code for release builds. During development, Flutter's hot reload shows changes in seconds, which speeds up design iteration.",
        },
        {
          type: "p",
          text: "What makes Flutter different is how it draws the interface. Instead of using each platform's built-in UI components, Flutter renders every pixel itself using its own engine. Your design looks and behaves the same on an iPhone and an Android phone, and it's easy to build a custom, branded interface.",
        },
        {
          type: "image",
          photo: img(
            "flutter-app-architecture",
            "Diagram of Flutter app architecture from Dart code through the Flutter framework and engine to iOS, Android, web and desktop",
            1600,
            900,
          ),
        },
        {
          type: "p",
          text: "Flutter's primary targets are iOS and Android, and the same codebase can also produce web and desktop (Windows, macOS, Linux) builds, with extra design and testing for each. Flutter mobile app development is usually a good fit when:",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "You need iOS and Android",
              text: "but want one team and one codebase.",
            },
            {
              label: "Your brand and UI matter,",
              text: "with custom design, animation and a consistent look everywhere.",
            },
            {
              label: "Your features are mostly standard:",
              text: "accounts, content, forms, payments, maps, notifications and API data.",
            },
            {
              label: "You want to move fast",
              text: "on an MVP or new product without building two apps.",
            },
          ],
        },
        {
          type: "p",
          text: "It is a weaker fit when an app is dominated by very new platform-specific features, needs exact native platform look with little design effort, or must share most of its code with an existing React web app. In that last case, [React Native app development](/services/mobile-app-development/react-native-app-development) may suit you better.",
        },
        {
          type: "p",
          text: "Flutter is one of the [cross-platform app development](/services/mobile-app-development/cross-platform-app-development) approaches we offer, within our [complete mobile app development services](/services/mobile-app-development).",
        },
      ],
    },
    // Kept from the previous version of the page.
    {
      id: "problems",
      kicker: "Challenges we solve",
      heading: "Flutter Problems We Prevent or Fix",
      tone: "white",
      blocks: [
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Builds that fail at signing time.",
              text: "Ignoring the native shells leads to missing entitlements, mismatched bundle identifiers and provisioning errors in the week of submission. We configure signing in CI before the first feature ships.",
            },
            {
              label: "Abandoned or incompatible packages.",
              text: "A plugin that predates current Android embedding or the latest iOS requirements can block a release. We vet each package, record when it was checked, and replace risky ones early.",
            },
            {
              label: "Text and layout overflows.",
              text: "Shared widgets mean one overflow is two store bugs. We run the main flows at large text sizes on a small iPhone and a modest Android phone before every release.",
            },
            {
              label: "Staging builds reaching production.",
              text: "Flavors or dart-define configuration separate development, staging and production endpoints, icons and bundle IDs, and CI names the flavor so a person is not choosing it from memory.",
            },
            {
              label: "Upgrades that break everything.",
              text: "Each Flutter release can touch the native folders. We pin the Flutter version in CI and treat upgrades as scheduled work with release notes and a regression pass.",
            },
          ],
        },
      ],
    },
    {
      id: "services",
      kicker: "Services",
      heading: "Our Flutter App Development Services",
      tone: "cream",
      blocks: [
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "Custom Flutter App Development",
              body: [
                "We build Flutter apps around your users, workflows and integrations, from the first screen to store release.",
              ],
              bullets: [
                {
                  label: "Solves:",
                  text: "templates that don't fit, and the cost and drift of maintaining two separate apps.",
                },
                {
                  label: "Use cases:",
                  text: "customer apps, booking and service apps, membership and loyalty apps, and internal tools.",
                },
                {
                  label: "What to expect:",
                  text: "a fit check and package audit, a design system built as Flutter widgets, and installable builds on both platforms throughout development.",
                },
              ],
            },
            {
              title: "Flutter iOS App Development",
              body: [
                "Your Flutter app ships to the App Store as a real iOS app. We make it feel at home on iPhone and iPad with Cupertino widgets where appropriate, iOS navigation and gesture behavior, and native Swift integrations for features such as Apple Pay, HealthKit or widgets through platform channels. Builds are signed and distributed through TestFlight for testing.",
              ],
              link: "For apps that need a fully native build, see our [iOS app development services](/services/mobile-app-development/ios-app-development).",
            },
            {
              title: "Flutter Android App Development",
              body: [
                "The same codebase produces a Google Play release that respects Android conventions: back navigation, Material 3 components, adaptive layouts for tablets and foldables, and Kotlin integrations for Android-specific features. We test on real Android devices across price tiers, not only on the newest phones.",
              ],
              link: "For Android-only or hardware-heavy apps, see our [Android app development services](/services/mobile-app-development/android-app-development).",
            },
            {
              title: "Enterprise Flutter App Development",
              body: [
                "Enterprise Flutter apps need more than screens: SSO, role-based access, secure local storage, offline work, audit logging, MDM-friendly configuration, and integration with existing ERPs, CRMs and identity systems. We plan these from day one and use a strict architecture (feature modules, clear state management and separate environments through flavors) so large teams can work on the code safely.",
              ],
              bullets: [
                {
                  label: "Use cases:",
                  text: "field-service apps, employee portals, inspection and approval workflows, and partner apps.",
                },
              ],
              link: "See our approach to [enterprise app development](/solutions/enterprise-app-development).",
            },
            {
              title: "Flutter MVP Development",
              body: [
                "Flutter is a strong fit for MVPs that need both app stores at launch. We help founders narrow the scope to one core journey, prototype it, and ship it on iOS and Android together, on an architecture that won't need replacing if the product works.",
              ],
              bullets: [
                {
                  label: "What to expect:",
                  text: "a tight scope, a clickable prototype, and a launch-ready MVP with analytics in place.",
                },
              ],
              link: "Learn more about our [MVP development services](/solutions/mvp-development).",
            },
            {
              title: "Flutter UI/UX Implementation",
              image: img(
                "flutter-ui-ux-design-team",
                "Product design team working on app UI layouts and color palettes",
              ),
              body: [
                "Flutter's strength is the interface, but only if the design system is built carefully. We turn your designs into a reusable widget library with themes, typography, spacing and motion, plus platform-specific touches where users expect them. Accessibility (screen readers, text scaling, contrast) and localization are part of the build, not an afterthought, and text overflow is tested at large font sizes.",
              ],
              link: "See our [mobile app design](/services/app-design-engineering/mobile-app-design) services.",
            },
            {
              title: "Flutter Backend Development and API Integration",
              body: [
                "Most Flutter apps rely on a backend. We connect Flutter to REST and GraphQL APIs, build backends with Node.js or Firebase where appropriate, and integrate services such as payments, maps, analytics and CRMs. With FlutterFire, Firebase handles authentication, Cloud Firestore, Cloud Messaging and Crashlytics for fast-moving products.",
              ],
              link: "See our [backend development](/services/app-design-engineering/backend-development) and [API development and integration](/services/app-design-engineering/api-development) services.",
            },
            {
              title: "Flutter App Migration and Modernization",
              body: [
                "Moving to Flutter doesn't have to mean a risky rewrite. Common paths include:",
              ],
              bullets: [
                {
                  label: "Add-to-app:",
                  text: "embedding Flutter screens inside an existing native iOS or Android app, then migrating one feature at a time.",
                },
                {
                  label: "Rebuilding",
                  text: "an outdated hybrid (Cordova, Ionic or Xamarin) app in Flutter.",
                },
                {
                  label: "Upgrading",
                  text: "an old Flutter codebase with outdated Dart, packages or architecture.",
                },
              ],
              link: "We start with a code and package audit, then plan a migration that keeps releases going. See our [app modernization services](/services/app-lifecycle/app-modernization).",
            },
            {
              title: "Flutter App Testing and Quality Assurance",
              body: [
                "Flutter has a layered testing model, and we use all of it:",
              ],
              bullets: [
                { label: "Unit tests", text: "for business logic." },
                { label: "Widget tests", text: "for UI components." },
                {
                  label: "Golden tests",
                  text: "to catch unintended visual changes.",
                },
                { label: "integration_test", text: "for full user journeys." },
                {
                  label: "Real-device testing",
                  text: "on iPhones and Android phones.",
                },
                {
                  label: "Crash monitoring",
                  text: "with Crashlytics or Sentry after launch.",
                },
              ],
              link: "See our [mobile app testing services](/services/quality-testing/mobile-app-testing).",
            },
            {
              title: "Flutter App Maintenance and Support",
              body: [
                "Flutter, Dart and pub.dev packages change regularly, and Apple and Google update SDK requirements every year. Maintenance covers Flutter and Dart upgrades (with pinned toolchains through FVM), package updates or replacement of abandoned packages, OS compatibility, crash fixes and new features.",
              ],
              link: "Read about [app maintenance and support](/services/app-lifecycle/app-maintenance).",
            },
          ],
        },
      ],
    },
    {
      id: "why-flutter",
      kicker: "Fit check",
      heading: "Why Choose Flutter for Your Mobile Application?",
      tone: "white",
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
                  label: "Shared codebase.",
                  text: "UI, business logic and data handling are written once for iOS and Android.",
                },
                {
                  label: "A consistent user interface.",
                  text: "Flutter renders its own widgets, so your design is identical across devices and OS versions.",
                },
                {
                  label: "Customizable widgets.",
                  text: "Everything is composed from widgets, which makes custom, branded UI and motion practical.",
                },
                {
                  label: "An efficient development workflow.",
                  text: "Hot reload, one backlog and one CI/CD pipeline for both store releases.",
                },
                {
                  label: "Access to native functionality.",
                  text: "Plugins cover camera, location, biometrics, notifications and payments. Platform channels connect to any native Swift or Kotlin API.",
                },
                {
                  label: "A strong ecosystem.",
                  text: "Google maintains Flutter, and pub.dev hosts a large package ecosystem with official Firebase support.",
                },
              ],
            },
            {
              title: "Limitations and considerations",
              body: [],
              bullets: [
                {
                  label: "Platform-specific integrations.",
                  text: "Brand-new iOS or Android features may not have a Flutter package yet, so they need native code.",
                },
                {
                  label: "Package quality varies.",
                  text: "Some pub.dev packages are abandoned or lag behind Flutter releases. We audit packages before relying on them.",
                },
                {
                  label: "App complexity.",
                  text: "Apps dominated by platform-specific features (advanced background processing, deep OS integration, heavy AR) may be better built natively.",
                },
                {
                  label: "Native look and feel.",
                  text: "Flutter doesn't use native UI components, so platform conventions have to be designed in on purpose.",
                },
                {
                  label: "App size and hiring.",
                  text: "Flutter apps include the engine, so the base download is somewhat larger. Dart developers are a smaller talent pool than JavaScript developers.",
                },
              ],
            },
          ],
        },
        {
          type: "p",
          text: "Flutter is a strong choice for many products, but not every product. The fit check at the start of every project is where we decide.",
        },
      ],
    },
    {
      id: "technologies",
      kicker: "Technology",
      heading: "Flutter Technology Stack",
      tone: "cream",
      aside: img(
        "flutter-developer-workspace",
        "Developer workspace with code on a laptop screen for Flutter app development",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Every layer of a Flutter app has its own job. Here is what each part of the stack does and when it is useful.",
        },
        {
          type: "table",
          caption:
            "Flutter technology stack: what each part does and when it is useful",
          columns: ["Technology", "What it does", "When it's useful"],
          rows: [
            [
              "Flutter SDK",
              "The framework, tools and engine for building and compiling Flutter apps",
              "Every Flutter project",
            ],
            [
              "Dart",
              "Flutter's programming language. Compiles to native code for release builds",
              "Every Flutter project. Dart 3 adds sound null safety and records/patterns",
            ],
            [
              "Flutter widgets",
              "The building blocks of every screen: layout, text, input, animation",
              "Custom UI and reusable design systems",
            ],
            [
              "Material Design (Material 3)",
              "Google's design system, implemented as Flutter widgets",
              "Android-style UI, or a base for branded design",
            ],
            [
              "Cupertino widgets",
              "iOS-style components (navigation bars, pickers, switches)",
              "Making iOS screens feel native",
            ],
            [
              "Provider",
              "A simple, widely used state management approach",
              "Smaller apps or straightforward state",
            ],
            [
              "Riverpod",
              "A safer evolution of Provider with compile-time checks and testability",
              "Medium to large apps that need clean, testable state",
            ],
            [
              "BLoC",
              "Event- and stream-based state management with strict separation",
              "Large teams and complex business logic that benefit from strict structure",
            ],
            [
              "Firebase (FlutterFire)",
              "Authentication, Firestore, Cloud Messaging, Crashlytics, Remote Config",
              "MVPs and apps that need fast backend features",
            ],
            [
              "REST API integration",
              "Connecting to your servers and third-party services (for example with Dio)",
              "Almost every business app",
            ],
            [
              "Cloud services",
              "Hosting, storage, functions and scaling on AWS, Google Cloud or Azure",
              "Custom backends and enterprise apps",
            ],
            [
              "Platform channels",
              "A bridge from Dart to native Swift/Kotlin code (Pigeon generates type-safe bindings)",
              "Native APIs or SDKs without a Flutter package",
            ],
            [
              "Native iOS & Android integrations",
              "Swift and Kotlin modules for platform features",
              "Apple Pay, HealthKit, widgets, background work, hardware",
            ],
            [
              "Automated testing",
              "Unit, widget, golden and integration tests",
              "Every production app",
            ],
            [
              "CI/CD workflows",
              "Automated builds, tests, signing and store uploads",
              "Reliable, repeatable releases to both stores",
            ],
          ],
        },
        {
          type: "p",
          text: "Our Flutter work uses the Flutter SDK, Dart, Impeller, Material 3, Cupertino widgets, Riverpod, Bloc, go_router, Dio, Drift, freezed, Firebase/FlutterFire, Node.js, REST, GraphQL, platform channels (Swift and Kotlin), integration_test, golden tests, flavors, Codemagic, GitHub Actions, Fastlane, FVM, Crashlytics and Sentry. State management is chosen per project: Riverpod or Bloc for most production apps, and Provider where an existing codebase already uses it.",
        },
        {
          type: "p",
          text: "See all the [technologies we work with](/technologies) and [Firebase development](/technologies/firebase-development).",
        },
      ],
    },
    {
      id: "process",
      kicker: "Process",
      heading: "Our Flutter App Development Process",
      tone: "dark",
      blocks: [
        {
          type: "image",
          photo: img(
            "flutter-app-development-process",
            "Eight-step Flutter app development process from discovery to store submission and maintenance",
            1600,
            900,
          ),
        },
        {
          type: "steps",
          items: [
            {
              title: "Discovery and requirement analysis",
              body: "Goals, users, features and integrations. We also run a Flutter fit check, flagging any features that need native code.",
              output:
                "Requirements summary, feature list and a fit recommendation.",
            },
            {
              title: "Technical planning and architecture",
              body: "State management choice, folder and module structure, package audit, environments (flavors) and a pinned Flutter version.",
              output: "Architecture notes and a vetted package list.",
            },
            {
              title: "UI/UX design",
              body: "Flows, wireframes and visual design, built as a widget-based design system with platform-specific details.",
              output: "Prototype and design system.",
            },
            {
              title: "Flutter development",
              body: "Sprints deliver features to both platforms, with signed builds through TestFlight and Google Play's internal track.",
              output: "Installable builds every sprint and demos.",
            },
            {
              title: "Backend and API integration",
              body: "APIs, Firebase services, payments, push notifications and native modules connected and tested with real data.",
              output: "Working integrations and API documentation.",
            },
            {
              title: "Testing and quality assurance",
              body: "Unit, widget, golden and integration tests, plus real-device, performance and accessibility testing.",
              output: "Test report and release candidate.",
            },
            {
              title: "Deployment and app store submission",
              body: "Store listings, privacy declarations, App Review and Google Play review, and staged rollouts.",
              output: "The app live on both stores under your accounts.",
            },
            {
              title: "Ongoing maintenance and improvements",
              body: "Flutter and package upgrades, OS compatibility, monitoring and new features.",
              output: "Regular releases and a prioritized backlog.",
            },
          ],
        },
        {
          type: "p",
          text: "For how projects run across all platforms, see our [app development process](/resources/app-development-process).",
        },
      ],
    },
    {
      id: "comparison",
      kicker: "Choosing an approach",
      heading: "Flutter vs React Native vs Native Development",
      tone: "white",
      blocks: [
        {
          type: "table",
          caption: "Flutter, React Native and native development compared",
          columns: [
            "Factor",
            "Flutter",
            "React Native",
            "Native (Swift / Kotlin)",
          ],
          rows: [
            [
              "Development approach",
              "Dart; Flutter draws its own UI",
              "JavaScript/TypeScript; renders native components",
              "Separate apps per platform",
            ],
            [
              "Code reuse",
              "High across iOS and Android (plus web/desktop)",
              "High across iOS and Android; some sharing with React web",
              "None across platforms",
            ],
            [
              "UI customization",
              "Very high; pixel-level control",
              "High; based on native components",
              "Full, within each platform's toolkit",
            ],
            [
              "Native integration",
              "Plugins or platform channels",
              "Libraries or native modules",
              "Direct, immediate",
            ],
            [
              "Performance considerations",
              "Strong for UI-heavy apps; own rendering engine",
              "Good for most business apps; heavy native work via modules",
              "Most direct control",
            ],
            [
              "Development complexity",
              "One codebase plus native code where needed",
              "One codebase plus native modules where needed",
              "Two codebases, two skill sets",
            ],
            [
              "Suitable project types",
              "Brand-led apps, MVPs, multi-platform products",
              "Teams with React skills, content and commerce apps",
              "Deep platform features, hardware, one-platform audiences",
            ],
          ],
        },
        {
          type: "p",
          text: "When to choose each: Flutter suits a custom, consistent UI on both platforms from one team. React Native suits teams that already work in React or want to share logic with a React website. Native is often the better investment when the app depends on platform-specific capabilities or mainly targets one platform.",
        },
        {
          type: "p",
          text: "We build with both Flutter and React Native, so our recommendation is based on your app. Read the full [Flutter vs React Native comparison](/resources/flutter-vs-react-native).",
        },
      ],
    },
    {
      id: "features",
      kicker: "Features",
      heading: "Flutter App Features and Integrations",
      tone: "cream",
      aside: img(
        "flutter-ecommerce-payment-app",
        "Customer using a mobile shopping app and card to complete a payment",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Which features you need depends on your project, and how each one is built depends on platform support and store policies.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "User authentication.",
              text: "Email, phone, social and Sign in with Apple, biometric unlock and enterprise SSO, with tokens kept in secure storage (Keychain or Keystore).",
            },
            {
              label: "Push notifications.",
              text: "Firebase Cloud Messaging for both platforms, with iOS and Android permission flows handled separately.",
            },
            {
              label: "Payment gateway integration.",
              text: "Stripe and similar processors, Apple Pay and Google Pay, and in-app purchases for digital goods where store rules require them.",
            },
            {
              label: "Maps and location services.",
              text: "Maps, geofencing and tracking, respecting each platform's background location rules.",
            },
            {
              label: "Real-time communication.",
              text: "Chat, live order status and dashboards over WebSockets or Firestore.",
            },
            {
              label: "Third-party API integration.",
              text: "CRMs, ERPs, analytics, support and marketing tools.",
            },
            {
              label: "Database connectivity.",
              text: "Remote databases through APIs, plus local storage with Drift (SQLite) for structured offline data.",
            },
            {
              label: "Admin dashboards.",
              text: "Web dashboards for managing users, content and orders. These can sometimes be built with Flutter web, or with a separate web stack when that is better suited.",
            },
            {
              label: "Analytics integration.",
              text: "Event tracking and funnels, declared correctly in App Store privacy labels and the Google Play Data safety form.",
            },
            {
              label: "Security-conscious development.",
              text: "Secure storage, certificate pinning where justified, obfuscated release builds, and no secrets in the app bundle.",
            },
            {
              label: "Offline functionality where appropriate.",
              text: "Local data and sync rules, so key tasks work without a connection.",
            },
          ],
        },
      ],
    },
    {
      id: "industries",
      kicker: "Industries",
      heading: "Industries We Can Support",
      tone: "white",
      aside: img(
        "flutter-healthcare-app",
        "Healthcare professional using a mobile app on a smartphone",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Flutter app development solutions work well across many industries. These are typical use cases; specific industry requirements are confirmed during discovery.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Healthcare.",
              text: "Appointment booking, patient portals and wellness apps, designed with HIPAA safeguards and native health-data integrations. See [healthcare app development](/industries/healthcare-app-development).",
            },
            {
              label: "E-commerce and retail.",
              text: "Branded shopping apps, loyalty programs and fast checkout on both platforms. See [e-commerce app development](/industries/ecommerce-app-development).",
            },
            {
              label: "Education.",
              text: "Course, tutoring and learning apps for students on any phone or tablet. See [education app development](/industries/education-app-development).",
            },
            {
              label: "Finance and fintech.",
              text: "Budgeting, payment and investment apps with biometric login and secure storage. See [fintech app development](/industries/fintech-app-development).",
            },
            {
              label: "Logistics and transportation.",
              text: "Driver, tracking and proof-of-delivery apps, with native modules for scanning and background location. See [logistics app development](/industries/logistics-app-development).",
            },
            {
              label: "Real estate.",
              text: "Listing search, map views, virtual tours and agent messaging. See [real estate app development](/industries/real-estate-app-development).",
            },
            {
              label: "Travel and hospitality.",
              text: "Booking, itineraries and guest apps with offline trip details. See [travel app development](/industries/travel-app-development).",
            },
            {
              label: "On-demand services.",
              text: "Customer, provider and admin apps for delivery, home services and bookings. See [on-demand app development](/solutions/on-demand-app-development) and [food delivery app development](/industries/food-delivery-app-development).",
            },
            {
              label: "Enterprise businesses.",
              text: "Workforce apps for mixed iPhone and Android fleets. See [business app development](/solutions/business-app-development).",
            },
          ],
        },
      ],
    },
    {
      id: "cost",
      kicker: "Cost",
      heading: "Flutter App Development Cost",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Flutter app development cost depends on the app you're building, so an accurate estimate requires a short discovery phase. These factors drive the budget:",
        },
        {
          type: "table",
          caption: "What drives Flutter app development cost",
          columns: ["Cost factor", "Effect on budget"],
          rows: [
            [
              "Application complexity",
              "Number of screens, user roles and business rules",
            ],
            [
              "Number of features",
              "Payments, real-time features, offline sync and media each add significant work",
            ],
            [
              "UI/UX requirements",
              "Custom animation, multiple themes and platform-specific details add design and build time",
            ],
            [
              "Backend infrastructure",
              "Firebase or an existing backend usually costs less than building a custom one",
            ],
            [
              "Third-party integrations",
              "Each integration, especially one without a Flutter package, adds effort",
            ],
            [
              "Security requirements",
              "Compliance (HIPAA, PCI DSS), biometrics and security reviews add work",
            ],
            [
              "Testing requirements",
              "Test automation level and device coverage on both platforms",
            ],
            [
              "Maintenance and support",
              "Ongoing Flutter and package upgrades, OS updates and monitoring",
            ],
          ],
        },
        {
          type: "p",
          text: "Why discovery comes first: two apps with the same screen count can differ greatly in cost, depending on integrations, offline needs and how many features require native code. Discovery turns a feature list into a scoped plan you can budget against. Read our [mobile app development cost guide](/cost-pricing).",
        },
        {
          type: "cta",
          text: "Discuss your Flutter project requirements and get a Flutter fit check for your feature list.",
        },
      ],
    },
    {
      id: "why-clickmasters",
      kicker: "Why ClickMasters",
      heading: "Why Work With ClickMasters?",
      tone: "white",
      blocks: [
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Fit check before code.",
              text: "We confirm Flutter is right for your app before you commit, and we say so when React Native or native would serve you better.",
            },
            {
              label: "Technical planning that prevents rework.",
              text: "Package audits, a pinned toolchain, separate staging and production builds, and a clear state management approach from day one.",
            },
            {
              label: "Native depth when Flutter needs it.",
              text: "We write the Swift and Kotlin platform channel code that plugins don't cover.",
            },
            {
              label: "Quality assurance built in.",
              text: "Layered automated tests, golden tests and real-device checks on both platforms.",
            },
            {
              label: "Transparent remote collaboration.",
              text: "We're a remote-first team, working with written plans, shared repositories, and TestFlight and Play builds you can install throughout the project.",
            },
            {
              label: "Business-focused delivery.",
              text: "Scope is planned around your goals, with a clear view of what goes into the first release and what can wait.",
            },
            {
              label: "You own your product.",
              text: "An NDA is signed before you share details, code and IP are assigned to your company, and store accounts are registered to you.",
            },
            {
              label: "Ongoing support.",
              text: "Flutter upgrades, package maintenance and new features after launch.",
            },
          ],
        },
        {
          type: "p",
          text: "Prefer to extend your own team with Flutter app developers? See [hire Flutter developers](/hire-developers/flutter-developers).",
        },
      ],
    },
    {
      id: "projects",
      kicker: "What we build",
      heading: "Flutter Projects We Can Help You Build",
      tone: "cream",
      blocks: [
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Launch MVPs",
              text: "that need both app stores on a limited budget.",
            },
            {
              label: "Branded consumer apps",
              text: "with custom UI and motion.",
            },
            {
              label: "E-commerce and food ordering apps",
              text: "with payments and order tracking.",
            },
            {
              label: "Internal business apps",
              text: "for mixed-device teams.",
            },
            {
              label: "Migrations",
              text: "of aging hybrid apps, or of two drifting native apps, to one Flutter codebase.",
            },
          ],
        },
      ],
    },
  ],
  faqHeading: "Flutter App Development Services: Frequently Asked Questions",
  faqs: [
    {
      q: "What is Flutter app development?",
      a: "It is building mobile apps with Google's Flutter toolkit and the Dart language, so one codebase produces apps for iOS and Android, and optionally web and desktop. Flutter draws its own UI, which keeps the design consistent across devices.",
    },
    {
      q: "Why should a business choose Flutter for mobile app development?",
      a: "Flutter lets one team ship to both app stores with a consistent, custom-branded interface, which suits MVPs and products where design matters. It's worth choosing when most features are standard and a shared codebase fits your plans. It's less suitable when the app depends on many platform-specific features.",
    },
    {
      q: "Can Flutter build both iOS and Android applications?",
      a: "Yes. The same Dart codebase compiles into a native iOS app and a native Android app. Platform-specific features are added through plugins or native Swift and Kotlin code.",
    },
    {
      q: "How much does Flutter app development cost?",
      a: "It depends on complexity, features, design, backend, integrations, security and testing. Building both platforms from one codebase avoids duplicating most of the work, but any features that need native code add effort. A short discovery phase produces a reliable estimate. See our [cost guide](/cost-pricing).",
    },
    {
      q: "How long does it take to develop a Flutter application?",
      a: "As a general guide across mobile projects, a basic app takes about 2–3 months, a medium-complexity app 3–6 months, and an advanced enterprise app 6–12 months or longer. Timelines are confirmed after discovery, and App Store and Google Play reviews should be built into the launch plan.",
    },
    {
      q: "Is Flutter suitable for enterprise applications?",
      a: "Yes, with the right architecture. Enterprise Flutter apps need strict state management (for example Bloc or Riverpod), modular code, separate environments, automated testing, and integrations for SSO, MDM and internal systems. Flutter's single codebase helps keep business rules identical across a mixed device fleet.",
    },
    {
      q: "How does Flutter compare with React Native?",
      a: "Flutter uses Dart and renders its own widgets, which gives pixel-consistent UI. React Native uses JavaScript or TypeScript and renders native components, which suits teams with React experience. Both are production-ready. See the full [Flutter vs React Native comparison](/resources/flutter-vs-react-native).",
    },
    {
      q: "Can Flutter applications integrate with native device features?",
      a: "Yes. Plugins cover the camera, location, biometrics, Bluetooth, notifications and payments. For anything without a reliable plugin, platform channels connect Dart to native Swift and Kotlin code, so any native API or SDK can be used.",
    },
    {
      q: "Is Flutter suitable for e-commerce applications?",
      a: "Yes. Flutter works well for branded shopping apps: product catalogs, search, carts, Apple Pay and Google Pay, order tracking and push notifications. The consistent UI also helps keep the brand experience the same across devices.",
    },
    {
      q: "Can an existing mobile application be migrated to Flutter?",
      a: "Yes. You can rebuild the app in Flutter, or use add-to-app to embed Flutter screens in an existing native app and migrate one feature at a time. The right path depends on the size and condition of the current codebase, which we assess first.",
    },
    {
      q: "Does Flutter support app maintenance and updates?",
      a: "Yes. Flutter apps are updated like any other app, through new store releases. Maintenance also includes keeping Flutter, Dart and packages current, replacing abandoned packages, and adapting to Apple's and Google's yearly SDK requirements.",
    },
    {
      q: "Can Flutter applications be published on the Apple App Store and Google Play Store?",
      a: "Yes. Flutter apps are compiled into standard iOS and Android builds and go through the same App Store and Google Play review as native apps. Approval depends on meeting each store's guidelines (privacy, payments, content), not on the framework used.",
    },
  ],
  finalCta: {
    heading: "Start Your Flutter App Project",
    body: "Have an app idea, an MVP to launch, or an existing app that should move to Flutter? Tell us what it needs to do and who it's for. We'll check whether Flutter is the right fit, outline the architecture and integrations, and give you an honest view of scope, timeline and cost.",
    points: [
      "Share your idea under NDA",
      "Get a Flutter fit check for your feature list",
      "Receive a clear plan, timeline and pricing within 24 hours",
    ],
    secondaryLabel: "Discuss Your Flutter App Project",
    image: img(
      "flutter-app-project-consultation",
      "Client and project lead shaking hands at the start of a Flutter app project",
    ),
  },
  schema: {
    name: "Flutter App Development Services",
    serviceType: "Flutter mobile application development",
    description:
      "Flutter app development for iOS and Android from one Dart codebase, including UI implementation, native integrations, backend and API work, testing, store releases and maintenance.",
    image:
      "/assets/services/flutter/flutter-app-development-services-hero.webp",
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

checkLongformLinks(flutterLongform);
