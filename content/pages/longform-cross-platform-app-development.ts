import { checkLongformLinks, type LongformPage } from "./longform";

/**
 * /services/mobile-app-development/cross-platform-app-development: commercial cluster page under
 * the /services/mobile-app-development pillar. Title, description, OG and
 * H1 live on the LandingPage entry in services-core.ts.
 *
 * Images: public/assets/services/cross-platform (see CREDITS.md there).
 * No case-study section until verified cross-platform projects exist.
 * Industry pages are linked once, from the Industries section; the
 * "Types of applications" list links only to solution pages.
 */
const img = (name: string, alt: string, width = 1200, height = 675) => ({
  src: `/assets/services/cross-platform/${name}.webp`,
  alt,
  width,
  height,
});

export const crossPlatformLongform: LongformPage = {
  path: "/services/mobile-app-development/cross-platform-app-development",
  breadcrumbName: "Cross-Platform App Development",
  parents: [
    {
      name: "Mobile App Development",
      path: "/services/mobile-app-development",
    },
  ],
  hero: {
    image: img(
      "cross-platform-app-development-hero",
      "Two smartphones side by side running the same cross-platform app on different devices",
    ),
    trust: [
      "NDA before you share details",
      "Reply within 24 hours",
      "Your code, your store accounts",
    ],
  },
  sections: [
    {
      id: "overview",
      kicker: "Overview",
      heading:
        "Build Applications for iOS and Android with Cross-Platform Development",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Most businesses need their app on both iPhone and Android. Building two separate native apps means two codebases, two teams and features that often reach one platform weeks after the other. Cross-platform app development takes a different route: much of the app is written once in a shared codebase and released to both the App Store and Google Play.",
        },
        {
          type: "p",
          text: "ClickMasters provides cross-platform app development services for US startups and businesses, using Flutter, React Native and Kotlin Multiplatform. We pick the framework based on your app, not on what is trending. Cross-platform is one part of our [full mobile app development services](/services/mobile-app-development). When an app is better served by native code, we say so, and we can build it natively too.",
        },
        { type: "p", text: "What a shared codebase can give you:" },
        {
          type: "list",
          items: [
            {
              label: "iOS and Android from one team.",
              text: "Business logic, data handling and, with Flutter or React Native, most of the interface are written once.",
            },
            {
              label: "A consistent experience.",
              text: "Features, fixes and design updates reach both platforms together.",
            },
            {
              label: "Simpler long-term maintenance.",
              text: "One codebase to update, test and document, although framework upgrades and native modules still need care.",
            },
          ],
        },
        {
          type: "p",
          text: "Cross-platform is not automatically the right answer. Apps that depend heavily on new platform features, advanced graphics, or deep hardware or background processing may need substantial native code, and sometimes a fully native build is the better investment. The right approach depends on your app's complexity, performance requirements, features and business goals. That is the first thing we work out with you.",
        },
        {
          type: "cta",
          text: "Wondering whether your app can share code? Send us your feature list under NDA and get a clear plan, timeline and pricing within 24 hours.",
        },
      ],
    },
    // Kept from the previous version of the page.
    {
      id: "problems",
      kicker: "Choosing for the right reasons",
      heading: "What a Good Cross-Platform Decision Avoids",
      tone: "white",
      blocks: [
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Two native apps that keep drifting apart.",
              text: "Separate iOS and Android teams often ship features months apart and implement the same rule two slightly different ways. Shared code gives you one implementation to test and fix.",
            },
            {
              label: "Native edges discovered too late.",
              text: "Background location, Bluetooth, custom camera work and subscription billing often need platform code. Identifying them during scoping keeps them from surfacing as a surprise in launch week.",
            },
            {
              label: "Depending on abandoned plugins.",
              text: "A package that has not been updated for current OS versions becomes your problem to maintain. We check release history and open issues before adopting any dependency.",
            },
            {
              label: "A design that feels foreign on both phones.",
              text: "Sharing every pixel can ignore platform habits such as back gestures, sheets and date pickers. We share tokens and layout while letting a thin platform layer handle familiar behavior.",
            },
            {
              label: "Picking a framework because of a headline.",
              text: "Benchmarks and trend charts rarely reflect your app. We recommend a stack based on your screens, integrations and team, and we say so when two native apps are the better scope.",
            },
          ],
        },
      ],
    },
    {
      id: "services",
      kicker: "Services",
      heading: "Our Cross-Platform App Development Services",
      tone: "cream",
      blocks: [
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "Custom Cross-Platform App Development",
              body: [
                "We build apps around your workflows, users and integrations, with a single codebase that ships to iPhone and Android.",
              ],
              bullets: [
                {
                  label: "Solves:",
                  text: "templates that don't fit your process, and the cost of building and syncing two separate apps.",
                },
                {
                  label: "Suitable for:",
                  text: "customer-facing products, booking and service apps, membership apps and internal tools.",
                },
                {
                  label: "Development considerations:",
                  text: "we list every feature at the start and flag the ones that will need native code, so there are no late surprises.",
                },
              ],
              link: "See our [custom app development](/services/mobile-app-development/custom-app-development) approach.",
            },
            {
              title: "iOS and Android Cross-Platform Development",
              body: [
                "One codebase does not mean one identical design. Users notice when an app ignores their platform's navigation, gestures, back behavior or system fonts. We build shared components that adapt to platform conventions, use native modules for Apple- and Google-specific features, and run one CI/CD pipeline that produces both store releases.",
              ],
              bullets: [
                {
                  label: "Important features:",
                  text: "platform-aware navigation, adaptive layouts, native permissions flows, and coordinated App Store and Google Play releases.",
                },
              ],
              link: "For apps that need a fully native build, see our [iOS app development](/services/mobile-app-development/ios-app-development) and [Android app development](/services/mobile-app-development/android-app-development) services.",
            },
            {
              title: "Cross-Platform Enterprise App Development",
              body: [
                "Enterprise teams often need one app for a mixed fleet: employees with iPhones, Android handhelds in the warehouse, and tablets in the field. Cross-platform software development fits well here, provided the requirements for SSO, MDM compatibility, offline work, role-based access and integration with existing systems are planned from the start.",
              ],
              bullets: [
                {
                  label: "Business benefit:",
                  text: "one app, one set of business rules and one release process for the whole workforce.",
                },
              ],
              link: "Learn more about [enterprise app development](/solutions/enterprise-app-development).",
            },
            {
              title: "Cross-Platform MVP Development",
              image: img(
                "cross-platform-mvp-planning",
                "Startup team planning a cross-platform MVP at a whiteboard",
              ),
              body: [
                "For startups, cross-platform is often the practical way to launch on both stores with a small budget and team. The key is choosing an architecture that won't need to be thrown away if the product succeeds. We help founders cut the scope to one core journey and ship it to iOS and Android together.",
              ],
              bullets: [
                {
                  label: "Solves:",
                  text: "having to pick one platform first, or running out of budget building two apps.",
                },
              ],
              link: "See our [MVP development services](/solutions/mvp-development).",
            },
            {
              title: "Cross-Platform UI/UX Design",
              image: img(
                "cross-platform-app-wireframes",
                "Mobile app wireframe sketches for a cross-platform app design",
              ),
              body: [
                "Good cross-platform design is a deliberate balance: one brand and design system, with platform details where users expect them, such as navigation patterns, date pickers, haptics and typography. We design the component library once, mark where iOS and Android should differ, and test both versions as prototypes.",
              ],
              link: "See our [mobile app design](/services/app-design-engineering/mobile-app-design) services.",
            },
            {
              title: "Cross-Platform Backend Development",
              body: [
                "A cross-platform app is only as good as the backend behind it. We build APIs, authentication, databases, push notification services and admin tools that serve both platforms, plus purchase verification for both the App Store and Google Play when the app sells subscriptions.",
              ],
              link: "See our [backend development services](/services/app-design-engineering/backend-development).",
            },
            {
              title: "API Integration",
              body: [
                "Payments, maps, CRMs, ERPs, analytics and identity providers all need to work the same way on both platforms. Many integrations have official SDKs for Flutter or React Native. When they don't, we write a thin native wrapper in Swift and Kotlin and expose it to the shared code.",
              ],
              link: "Learn about [API development and integration](/services/app-design-engineering/api-development).",
            },
            {
              title: "Cross-Platform App Testing",
              body: [
                "Shared code reduces duplicate testing, but it does not remove the need to test on both platforms. Layout, permissions, background behavior and performance differ between iOS and Android. Our testing covers shared unit tests, widget and component tests, end-to-end tests on both platforms, and real-device checks on iPhones and Android phones across price tiers.",
              ],
              link: "See our [mobile app testing services](/services/quality-testing/mobile-app-testing).",
            },
            {
              title: "Application Maintenance and Support",
              body: [
                "Cross-platform apps have a maintenance layer that native apps don't: the framework itself. Flutter and React Native release regular updates, third-party plugins can be abandoned, and Apple and Google change SDK requirements every year. We keep the framework, plugins and native shells up to date, replace risky dependencies, and keep both store releases compliant.",
              ],
              link: "Read about [app maintenance and support](/services/app-lifecycle/app-maintenance).",
            },
            {
              title: "Cross-Platform App Modernization",
              body: [
                "Common starting points include an outdated hybrid app, two native apps that have drifted apart, or a React Native app stuck on an old version. We modernize step by step: upgrading framework versions, adopting newer React Native architecture, moving old Cordova or Ionic screens to Flutter or React Native, or adding shared code to existing native apps one feature at a time.",
              ],
              link: "Explore our [app modernization services](/services/app-lifecycle/app-modernization).",
            },
          ],
        },
      ],
    },
    {
      id: "frameworks",
      kicker: "Frameworks",
      heading: "Cross-Platform Development Frameworks and Technologies",
      tone: "white",
      aside: img(
        "cross-platform-development-team",
        "Software developers collaborating on shared code for a cross-platform app",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "ClickMasters builds with Flutter, React Native and Kotlin Multiplatform. .NET MAUI and Ionic are described below so you can compare options. Whether they suit your project is assessed case by case, because each framework has real strengths and real limits.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              title: "Flutter",
              body: [],
              bullets: [
                {
                  label: "Language and UI:",
                  text: "Dart, with a widget-based UI that Flutter draws itself, so the design looks the same on every device.",
                },
                {
                  label: "Strengths:",
                  text: "consistent branded interfaces, smooth custom animation, and one codebase that can also target web and desktop.",
                },
                {
                  label: "Limitations:",
                  text: "Dart has a smaller talent pool than JavaScript. Platform conventions must be designed in deliberately, and new platform APIs need plugins or platform channels.",
                },
                {
                  label: "Suitable for:",
                  text: "MVPs, e-commerce, fintech dashboards and brand-led consumer apps.",
                },
              ],
              link: "See our [Flutter app development services](/services/mobile-app-development/flutter-app-development).",
            },
            {
              title: "React Native",
              body: [],
              bullets: [
                {
                  label: "Language and UI:",
                  text: "JavaScript or TypeScript with React, rendering real native UI components.",
                },
                {
                  label: "Strengths:",
                  text: "reuses React skills and some business logic from your web app, has a large ecosystem, and supports over-the-air updates for JavaScript changes within store rules.",
                },
                {
                  label: "Limitations:",
                  text: "quality varies across third-party libraries, and heavy native work requires native modules. Upgrades between major versions need planning.",
                },
                {
                  label: "Suitable for:",
                  text: "companies with React web teams, content and commerce apps, and marketplaces.",
                },
              ],
              link: "See our [React Native app development services](/services/mobile-app-development/react-native-app-development).",
            },
            {
              title: "Kotlin Multiplatform",
              body: [],
              bullets: [
                {
                  label: "Approach:",
                  text: "shares business logic (networking, validation, pricing rules, local data) in Kotlin, while each platform can keep a native UI. Compose Multiplatform can share UI as well.",
                },
                {
                  label: "Strengths:",
                  text: "a native look and feel with shared logic, and an easy fit for teams that already have Android Kotlin code.",
                },
                {
                  label: "Limitations:",
                  text: "a smaller ecosystem than Flutter or React Native. Sharing UI on iOS is newer than the other options.",
                },
                {
                  label: "Suitable for:",
                  text: "existing native apps that need matching logic, and products where native UI matters.",
                },
              ],
              link: "Read our [Kotlin Multiplatform guide](/cross-platform-flutter-rn/kotlin-multiplatform).",
            },
            {
              title: ".NET MAUI",
              body: [],
              bullets: [
                {
                  label: "Language and approach:",
                  text: "C# and .NET, the successor to Xamarin.Forms, with one project targeting iOS, Android, Windows and macOS.",
                },
                {
                  label: "Strengths:",
                  text: "a good fit for companies already invested in Microsoft technology (.NET backends, Azure, Entra ID), and it reuses C# skills and libraries.",
                },
                {
                  label: "Limitations:",
                  text: "a smaller mobile community and fewer mobile-specific libraries than Flutter or React Native.",
                },
                {
                  label: "Suitable for:",
                  text: "internal enterprise apps in Microsoft-centric organizations.",
                },
              ],
            },
            {
              title: "Ionic",
              body: [],
              bullets: [
                {
                  label: "Approach:",
                  text: "web technologies (HTML, CSS, JavaScript with Angular, React or Vue) running in a native container through Capacitor. This is hybrid app development.",
                },
                {
                  label: "Strengths:",
                  text: "fast for teams with web skills, and can reuse an existing web app or progressive web app.",
                },
                {
                  label: "Limitations:",
                  text: "web-rendered UI can feel less native, and performance-heavy or animation-heavy apps are a weaker fit.",
                },
                {
                  label: "Suitable for:",
                  text: "content apps, internal tools and companion apps for existing web products.",
                },
              ],
              link: "Learn more about [hybrid app development](/how-to-build-an-app/hybrid-app-development).",
            },
          ],
        },
        {
          type: "p",
          text: "Our delivery stack includes Dart, Riverpod, Bloc, go_router, TypeScript, Expo, Hermes, Reanimated, Ktor, SQLDelight, Compose Multiplatform, GitHub Actions, Codemagic, EAS Build, Fastlane, Firebase and Sentry. Native modules are written in Swift and Kotlin. Browse all [mobile frameworks and technologies](/technologies#mobile-frameworks).",
        },
      ],
    },
    {
      id: "process",
      kicker: "Process",
      heading: "How Cross-Platform App Development Works",
      tone: "dark",
      blocks: [
        {
          type: "image",
          photo: img(
            "cross-platform-app-development-process",
            "Ten-step cross-platform app development process from discovery to deployment and maintenance",
            1600,
            900,
          ),
        },
        {
          type: "steps",
          items: [
            {
              title: "Business discovery",
              body: "We clarify goals, users, target platforms and the full feature list.",
            },
            {
              title: "Technical planning",
              body: "Each feature is marked as shared, needing a plugin, or needing native code. This is the step that decides whether cross-platform is right for you.",
            },
            {
              title: "Shared application architecture",
              body: "We design the shared layers (state management, data, networking and business rules) and where native code plugs in.",
            },
            {
              title: "UI/UX design",
              body: "We create one design system with platform-specific details where users expect them, and test it as a prototype.",
            },
            {
              title: "Framework selection",
              body: "We confirm Flutter, React Native or Kotlin Multiplatform based on your features, team skills, existing code and long-term ownership.",
            },
            {
              title: "Application development",
              body: "Sprints deliver features to both platforms, with test builds through TestFlight and Google Play's testing tracks.",
            },
            {
              title: "Native integrations",
              body: "Platform-specific features are built as Swift and Kotlin modules and connected to the shared code.",
            },
            {
              title: "Backend and API integration",
              body: "APIs, push notifications, payments and third-party services are connected and tested with real data.",
            },
            {
              title: "Multi-platform testing",
              body: "Automated tests plus real-device testing on iPhones and Android devices, including performance and accessibility checks.",
            },
            {
              title: "Deployment and maintenance",
              body: "Coordinated App Store and Google Play releases, then ongoing framework, plugin and SDK updates.",
            },
          ],
        },
      ],
    },
    {
      id: "benefits",
      kicker: "Benefits",
      heading: "Benefits of Cross-Platform Mobile App Development",
      tone: "cream",
      blocks: [
        {
          type: "image",
          photo: img(
            "cross-platform-shared-code-architecture",
            "Diagram of shared code layers and native iOS and Android layers in a cross-platform app",
            1600,
            900,
          ),
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Shared codebase.",
              text: "Business rules, data handling and often most of the UI are written once, so logic stays consistent across platforms.",
            },
            {
              label: "Multi-platform reach.",
              text: "Launch to iPhone and Android users together, instead of leaving half your market waiting.",
            },
            {
              label: "Consistent user experience.",
              text: "One design system and feature set across platforms, with platform details where they matter.",
            },
            {
              label: "A simpler development workflow.",
              text: "One team, one backlog, one CI/CD pipeline and one release schedule.",
            },
            {
              label: "Easier code maintenance.",
              text: "Bug fixes and refactors happen once. However, framework and plugin upgrades add their own maintenance work.",
            },
            {
              label: "Faster feature development.",
              text: "New features usually reach both platforms in the same release.",
            },
            {
              label: "Business scalability.",
              text: "A shared architecture can extend to tablets, web or desktop, depending on the framework.",
            },
          ],
        },
        {
          type: "p",
          text: "A balanced view: how much code can be shared, and how much you save, depends on the app. An app with many platform-specific features may share less and need more native work. Cross-platform performance is excellent for most business apps, but it is not identical to native in every case. That is why we assess your feature list before recommending an approach.",
        },
      ],
    },
    {
      id: "cross-platform-vs-native",
      kicker: "Choosing an approach",
      heading: "Cross-Platform vs Native App Development",
      tone: "white",
      blocks: [
        {
          type: "table",
          caption:
            "Native iOS, native Android, Flutter and React Native compared",
          columns: [
            "Factor",
            "Native iOS",
            "Native Android",
            "Flutter",
            "React Native",
          ],
          rows: [
            [
              "Development approach",
              "Swift, SwiftUI/UIKit",
              "Kotlin, Jetpack Compose",
              "Dart; renders its own widgets",
              "JavaScript/TypeScript; renders native components",
            ],
            [
              "Platform compatibility",
              "iPhone, iPad, Apple Watch",
              "Android phones, tablets, Wear OS, TV",
              "iOS, Android, web, desktop",
              "iOS and Android",
            ],
            [
              "Code reuse",
              "None across platforms",
              "None across platforms",
              "High for UI and logic",
              "High for UI and logic; some sharing with React web",
            ],
            [
              "Performance considerations",
              "Most direct control",
              "Most direct control",
              "Strong UI performance; native work via platform channels",
              "Good for most business apps; heavy native work via modules",
            ],
            [
              "Native API access",
              "Immediate, full",
              "Immediate, full",
              "Via plugins or custom platform channels",
              "Via libraries or custom native modules",
            ],
            [
              "UI flexibility",
              "Platform-native UI",
              "Platform-native UI",
              "Very high; pixel-level custom UI",
              "Native components; custom UI possible",
            ],
            [
              "Maintenance",
              "Separate codebase",
              "Separate codebase",
              "One codebase + framework and plugin upgrades",
              "One codebase + framework and library upgrades",
            ],
            [
              "Suitable project types",
              "Apple-first, deep iOS integration",
              "Hardware, enterprise devices, Android-first",
              "MVPs, brand-led apps, multi-platform products",
              "Teams with React skills, content and commerce apps",
            ],
          ],
        },
        {
          type: "list",
          items: [
            {
              label: "Choose cross-platform",
              text: "when you need both platforms, most features are standard (forms, content, payments, maps, notifications), and one team should own the product.",
            },
            {
              label: "Choose native",
              text: "when the app relies on platform-specific capabilities (advanced camera or AR, HealthKit or Wear OS, heavy background processing, rugged-device hardware), or when one platform dominates your user base.",
            },
            {
              label: "Consider Kotlin Multiplatform",
              text: "when you want native UI on each platform but shared business logic.",
            },
          ],
        },
        {
          type: "p",
          text: "For a deeper comparison of the two most common frameworks, read [Flutter vs React Native](/resources/flutter-vs-react-native).",
        },
        {
          type: "cta",
          text: "How much of your app can be shared? Send us your feature list and we'll mark each feature as shared, plugin or native, free and under NDA.",
        },
      ],
    },
    {
      id: "app-types",
      kicker: "What we build",
      heading: "Types of Applications We Can Develop",
      tone: "cream",
      aside: img(
        "cross-platform-ecommerce-app",
        "Customer browsing products in a cross-platform e-commerce app",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "A shared codebase suits most products that need to reach customers or staff on both platforms. These are the kinds of apps we build cross-platform most often.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "E-commerce applications.",
              text: "Catalogs, carts, wallets and loyalty features that work the same on both platforms.",
            },
            {
              label: "Business applications.",
              text: "Approvals, field reporting and internal dashboards for mixed-device teams. See [business app development](/solutions/business-app-development).",
            },
            {
              label: "Healthcare applications.",
              text: "Appointment booking, patient portals and telehealth, with native modules for HealthKit or Health Connect.",
            },
            {
              label: "Fintech applications.",
              text: "Budgeting, payments and investment apps with biometric login and secure storage on both platforms.",
            },
            {
              label: "On-demand applications.",
              text: "Customer, provider and admin apps that share logic for booking, tracking and payments. See [on-demand app development](/solutions/on-demand-app-development).",
            },
            {
              label: "Education applications.",
              text: "Course and tutoring apps for students on any device.",
            },
            {
              label: "Logistics applications.",
              text: "Driver and dispatch apps, with native modules where scanners or background location require them.",
            },
            {
              label: "Marketplace applications.",
              text: "Listings, messaging, reviews and split payments for both sides of the market. See [marketplace app development](/solutions/marketplace-app-development).",
            },
            {
              label: "Enterprise applications.",
              text: "One workforce app across iPhones, Android handhelds and tablets.",
            },
            {
              label: "Customer engagement applications.",
              text: "Loyalty, membership and community apps that need to reach every customer.",
            },
          ],
        },
      ],
    },
    {
      id: "features",
      kicker: "Features",
      heading: "Essential Features of Cross-Platform Applications",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Most features are built once in shared code. Some behave differently on iOS and Android and need platform-specific work.",
        },
        {
          type: "table",
          caption: "Shared and platform-specific work for common app features",
          columns: [
            "Feature",
            "Shared approach",
            "Where iOS and Android differ",
          ],
          rows: [
            [
              "Authentication",
              "Shared login flows and token handling",
              "Sign in with Apple is generally required on iOS when third-party social login is offered; credential storage uses Keychain vs Keystore",
            ],
            [
              "Push notifications",
              "Shared notification logic via Firebase Cloud Messaging",
              "APNs on iOS; notification channels and runtime permission on Android 13+",
            ],
            [
              "Payment integration",
              "Shared checkout UI and Stripe/processor integration",
              "Apple Pay vs Google Pay; digital goods follow each store's billing rules",
            ],
            [
              "Location services",
              "Shared map and geofence logic",
              "Different permission models and background location limits",
            ],
            [
              "Real-time synchronization",
              "Shared WebSocket or real-time backend client",
              "Background execution limits differ by platform",
            ],
            [
              "Offline functionality",
              "Shared local database and sync rules",
              "Background sync scheduling differs (BGTaskScheduler vs WorkManager)",
            ],
            ["API integration", "Fully shared in most cases", "Rarely differs"],
            [
              "Analytics",
              "Shared event tracking",
              "iOS App Tracking Transparency prompt; Play Data safety declarations",
            ],
            [
              "Cloud integration",
              "Shared SDKs (Firebase, AWS Amplify, etc.)",
              "Rarely differs",
            ],
            [
              "User management",
              "Shared profiles, roles and account deletion",
              "Both stores require in-app account deletion",
            ],
            [
              "Accessibility",
              "Shared semantics and labels",
              "Tested separately with VoiceOver and TalkBack",
            ],
            [
              "Platform-specific features",
              "Exposed to shared code through a common interface",
              "Built natively: widgets, Live Activities, HealthKit, Wear OS, hardware APIs",
            ],
          ],
        },
      ],
    },
    {
      id: "cost",
      kicker: "Cost",
      heading: "Cross-Platform App Development Cost",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Cross-platform app development cost depends on what the app must do. It often costs less than building two separate native apps, but not always, and the difference varies by project. These factors drive the budget:",
        },
        {
          type: "table",
          caption: "What drives cross-platform app development cost",
          columns: ["Cost factor", "Effect on budget"],
          rows: [
            [
              "Application complexity",
              "Number of screens, user roles and business rules",
            ],
            [
              "Framework selection",
              "Affects available libraries, team skills and how much native work is needed",
            ],
            [
              "Number of platforms",
              "Adding web, tablet or desktop builds adds design and testing work",
            ],
            [
              "UI/UX requirements",
              "Custom animation and platform-specific design details add time",
            ],
            [
              "Native integrations",
              "Every feature that needs Swift and Kotlin modules adds work on both platforms",
            ],
            [
              "Backend architecture",
              "Using an existing backend costs less than building a new one",
            ],
            [
              "Third-party APIs",
              "Each integration, especially one without a cross-platform SDK, adds effort",
            ],
            [
              "Testing requirements",
              "Device coverage on both platforms and the level of test automation",
            ],
            [
              "Maintenance",
              "Ongoing framework upgrades, plugin replacements and yearly store SDK changes",
            ],
          ],
        },
        {
          type: "p",
          text: "Ways to control cost: confirm early which features need native code, prefer well-maintained plugins, launch with one core journey, and add platform-specific extras in later releases.",
        },
        {
          type: "p",
          text: "Read our [mobile app development cost guide](/cost-pricing), or [request a free consultation](/contact) for an estimate based on your feature list.",
        },
      ],
    },
    {
      id: "industries",
      kicker: "Industries",
      heading: "Cross-Platform Development for Different Industries",
      tone: "white",
      blocks: [
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Healthcare.",
              text: "Patient apps and telehealth on both platforms, designed with HIPAA safeguards and native health-data modules. See [healthcare app development](/industries/healthcare-app-development).",
            },
            {
              label: "Fintech.",
              text: "Wallets and budgeting apps with shared business rules, biometric login and secure storage. See [fintech app development](/industries/fintech-app-development).",
            },
            {
              label: "Banking.",
              text: "Customer banking apps with one feature set across platforms and strict security review. See [banking app development](/industries/banking-app-development).",
            },
            {
              label: "E-commerce.",
              text: "Shopping and loyalty apps that launch on both stores together. See [e-commerce app development](/industries/ecommerce-app-development).",
            },
            {
              label: "Education.",
              text: "Learning apps for students on any phone or tablet. See [education app development](/industries/education-app-development).",
            },
            {
              label: "Logistics.",
              text: "Driver and customer tracking apps, with native modules for scanning and background location. See [logistics app development](/industries/logistics-app-development).",
            },
            {
              label: "Real estate.",
              text: "Listing search, map views and agent messaging. See [real estate app development](/industries/real-estate-app-development).",
            },
            {
              label: "Food delivery.",
              text: "Customer, restaurant and courier apps sharing order and dispatch logic. See [food delivery app development](/industries/food-delivery-app-development).",
            },
            {
              label: "Travel and hospitality.",
              text: "Booking, itineraries and mobile check-in for travelers on any device. See [travel app development](/industries/travel-app-development).",
            },
            {
              label: "Fitness and wellness.",
              text: "Workout and class-booking apps, with native modules for HealthKit and Health Connect. See [fitness app development](/industries/fitness-app-development).",
            },
          ],
        },
      ],
    },
    {
      id: "why-clickmasters",
      kicker: "Why ClickMasters",
      heading: "Why Choose ClickMasters for Cross-Platform App Development?",
      tone: "cream",
      blocks: [
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Framework chosen for the right reasons.",
              text: "We recommend Flutter, React Native, Kotlin Multiplatform or fully native based on your feature list, team and long-term plans, and we explain why.",
            },
            {
              label: "Native depth included.",
              text: "Our team writes the Swift and Kotlin modules a shared codebase needs, so platform-specific features are not left unfinished.",
            },
            {
              label: "Custom development around your requirements.",
              text: "No templates. The app is planned around your users and business goals.",
            },
            {
              label: "Scalable shared architecture.",
              text: "Clean state management, data layers and module boundaries that grow with the product.",
            },
            {
              label: "Multi-platform planning.",
              text: "One backlog and one pipeline that release to both stores together.",
            },
            {
              label: "Quality assurance on both platforms.",
              text: "Real-device testing on iPhone and Android, not just simulators.",
            },
            {
              label: "Clear remote communication.",
              text: "Written plans, shared repositories and test builds on your own phones throughout the project.",
            },
            {
              label: "Ownership and confidentiality.",
              text: "An NDA is signed before you share details, code lives in your repository, and store accounts are registered to your company.",
            },
            {
              label: "Ongoing support.",
              text: "Framework upgrades, plugin maintenance and store compliance after launch.",
            },
          ],
        },
        {
          type: "p",
          text: "Prefer to extend your own team? [Hire Flutter developers](/hire-developers/flutter-developers) or [hire React Native developers](/hire-developers/react-native-developers).",
        },
      ],
    },
  ],
  faqHeading: "Frequently Asked Questions About Cross-Platform App Development",
  faqs: [
    {
      q: "What is cross-platform app development?",
      a: "It is building a mobile app from a shared codebase that runs on both iOS and Android, using frameworks such as Flutter, React Native or Kotlin Multiplatform, instead of writing two separate native apps.",
    },
    {
      q: "How does cross-platform mobile app development work?",
      a: "Developers write the shared parts once (business logic, data handling and, with Flutter or React Native, most of the UI). The framework compiles or runs that code on each platform. Platform-specific features are added through native modules written in Swift and Kotlin.",
    },
    {
      q: "What are the benefits of cross-platform applications?",
      a: "Both platforms launch together, features and fixes stay consistent, one team owns the product, and there is one main codebase to maintain. How much you gain depends on how many features need platform-specific work.",
    },
    {
      q: "Is Flutter suitable for cross-platform development?",
      a: "Yes. Flutter is a mature framework for iOS and Android apps, especially those with custom, brand-led interfaces. It is less ideal for teams that want to reuse existing React code or need the exact native look on each platform with little design work.",
    },
    {
      q: "Should I choose Flutter or React Native for a cross-platform app?",
      a: "Flutter uses Dart and draws its own UI, so the design looks identical on every device. React Native uses JavaScript or TypeScript and renders native components, and it suits teams with React experience. Read the full [Flutter vs React Native comparison](/resources/flutter-vs-react-native).",
    },
    {
      q: "Is cross-platform development better than native development?",
      a: "Neither is better for every app. Cross-platform suits most business apps that need both platforms. Native is often the better choice for apps that rely on advanced device features, heavy graphics or deep platform integration, or that target mainly one platform.",
    },
    {
      q: "Can one application work on both iOS and Android?",
      a: "Yes. A cross-platform app is one product released as two store builds, one on the App Store and one on Google Play, from a shared codebase.",
    },
    {
      q: "Do cross-platform apps support native device features?",
      a: "Yes. Camera, location, biometrics, Bluetooth, notifications and payments are supported through official or community plugins. When a plugin doesn't exist or isn't reliable, we write a native module in Swift and Kotlin.",
    },
    {
      q: "How much does cross-platform app development cost?",
      a: "It depends on complexity, features, native integrations, design, backend and testing. It often costs less than building two separate native apps, but the difference varies by project. See our [cost guide](/cost-pricing).",
    },
    {
      q: "How long does cross-platform development take?",
      a: "As a general guide across mobile projects, a basic app takes about 2–3 months, a medium-complexity app 3–6 months, and an advanced enterprise app 6–12 months or longer. Building both platforms from one codebase avoids doing the work twice, but App Store and Google Play reviews still need time in the plan.",
    },
    {
      q: "Can cross-platform applications be integrated with existing APIs?",
      a: "Yes. Cross-platform apps connect to REST and GraphQL APIs exactly as native apps do. We can also extend your existing backend for mobile use. See [API development and integration](/services/app-design-engineering/api-development).",
    },
    {
      q: "Do cross-platform apps require ongoing maintenance?",
      a: "Yes. Beyond normal bug fixes and features, cross-platform apps need regular framework upgrades, plugin updates or replacements, and changes for Apple's and Google's yearly SDK requirements.",
    },
  ],
  finalCta: {
    heading: "Start Your Cross-Platform App Development Project",
    body: "The quickest way to find out whether cross-platform fits your app is to look at your feature list together. Share your idea, the users you want to reach on iPhone and Android, and the systems the app must connect to. We'll show you which parts can be shared, which need native work, and which framework fits best, with an honest view of timeline and cost.",
    points: [
      "Share your app idea, under NDA",
      "Find out how much of your app can share code",
      "Get a clear plan, timeline and pricing within 24 hours",
    ],
    secondaryLabel: "Discuss Your App Idea",
    image: img(
      "cross-platform-app-consultation",
      "Product team discussing a cross-platform app project in a planning meeting",
    ),
  },
  schema: {
    name: "Cross-Platform App Development Services",
    serviceType: "Cross-platform mobile application development",
    description:
      "Cross-platform iOS and Android app development with Flutter, React Native and Kotlin Multiplatform, including native modules, backend integration, testing, store releases and maintenance.",
    image:
      "/assets/services/cross-platform/cross-platform-app-development-hero.webp",
    parent: {
      name: "Mobile App Development Services",
      path: "/services/mobile-app-development",
    },
  },
};

checkLongformLinks(crossPlatformLongform);
