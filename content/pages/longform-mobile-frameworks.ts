import {
  checkLongformLinks,
  type Card,
  type LongformHead,
  type LongformPage,
} from "./longform";

/**
 * /technologies/mobile-frameworks: Mobile Frameworks pillar, the second
 * category pillar under the Technology Stack page (/technologies). Built from
 * the Mobile Frameworks pillar SEO brief (December 15, 2026). Targets
 * "mobile app development frameworks".
 *
 * The brief plans six child pages under /technologies/mobile-frameworks/<x>
 * and says not to build them in this task. Until a page exists (set `live`
 * in FRAMEWORK_PAGES and register the route in paths.ts and in
 * codeLongformPaths in ./index.ts), each card is clickable to the closest
 * existing page (the matching service or guide) and says a dedicated guide
 * is coming soon.
 *
 * Accuracy: native iOS and native Android are presented as native approaches
 * and platform ecosystems, not as cross-platform frameworks. Flutter, React
 * Native, Ionic and .NET MAUI are described by how each renders UI, because
 * they are not the same type of framework.
 *
 * Cannibalization: the Flutter and React Native services, the cross-platform
 * service and /resources/flutter-vs-react-native cover the commercial and
 * comparison intents; this page is the overview and links to them.
 *
 * Images: public/assets/technologies/mobile-frameworks (see ../CREDITS.md).
 * Framework tiles are original typographic illustrations, not official
 * logos.
 */

const A = "/assets/technologies/mobile-frameworks";
const DEV = "/services/mobile-app-development";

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

export const mobileFrameworksHead: LongformHead = {
  section: "technologies",
  navLabel: "Mobile Frameworks",
  eyebrow: "Technology stack · Mobile frameworks",
  h1: "Mobile App Development Frameworks",
  intro: [
    "The framework or approach behind a mobile app decides how its code is organized, how its screens are drawn, which device features it can reach, how it performs and how much work it takes to maintain on iOS and Android for years to come.",
    "This guide covers six options: four cross-platform frameworks (Flutter, React Native, Ionic and .NET MAUI) and the two native approaches, native iOS and native Android. They work in different ways, so the right choice depends on your product, your platforms and your team.",
  ],
};

/** Planned child pages. Flip `live` once a page exists (see file comment). */
const FRAMEWORK_PAGES: Record<string, { path: string; live: boolean }> = {
  flutter: { path: "/technologies/mobile-frameworks/flutter", live: false },
  "react-native": {
    path: "/technologies/mobile-frameworks/react-native",
    live: false,
  },
  ionic: { path: "/technologies/mobile-frameworks/ionic", live: false },
  "dotnet-maui": {
    path: "/technologies/mobile-frameworks/dotnet-maui",
    live: false,
  },
  "native-ios": {
    path: "/technologies/mobile-frameworks/native-ios",
    live: false,
  },
  "native-android": {
    path: "/technologies/mobile-frameworks/native-android",
    live: false,
  },
};

type Framework = {
  key: keyof typeof FRAMEWORK_PAGES;
  name: string;
  kind: string;
  alt: string;
  overview: string;
  howItWorks: string;
  capabilities: string;
  useCases: string;
  advantages: string;
  limitations: string;
  /** Closest existing page: the card's destination until its guide is live. */
  fallback: { href: string; label: string };
  related: string;
};

const frameworks: Framework[] = [
  {
    key: "flutter",
    name: "Flutter",
    kind: "Cross-platform UI framework",
    alt: "Illustration tile for Flutter: monogram Fl with the label Cross-platform UI toolkit, Dart",
    overview:
      "Flutter is Google's open-source UI toolkit for building apps for iOS, Android, web and desktop from one codebase. Flutter apps are written in Dart: Dart is the language, Flutter is the framework.",
    howItWorks:
      "Interfaces are built from composable widgets. Instead of using each platform's UI controls, Flutter draws every pixel with its own rendering engine, so the app looks the same on every device. Release builds are compiled ahead of time to native code, and device features are reached through plugins or platform channels to Swift and Kotlin code.",
    capabilities:
      "hot reload during development, a large widget library with Material and Cupertino styles, custom animation and graphics, and packages on pub.dev for common device features.",
    useCases:
      "consumer apps with custom, branded designs; MVPs that need both stores; business apps where most screens are shared.",
    advantages:
      "one codebase for most UI and logic, consistent rendering, fast UI iteration.",
    limitations:
      "matching each platform's native look takes deliberate work, some features need native plugins, and the engine adds to app size.",
    fallback: {
      href: `${DEV}/flutter-app-development`,
      label: "Explore Flutter Development",
    },
    related: `Compare it with React Native in our [Flutter vs React Native guide](/resources/flutter-vs-react-native).`,
  },
  {
    key: "react-native",
    name: "React Native",
    kind: "Cross-platform framework with native UI components",
    alt: "Illustration tile for React Native: monogram RN with the label Native components, JavaScript and TypeScript",
    overview:
      "React Native is Meta's open-source framework for building iOS and Android apps with React. Apps are written in JavaScript or, more commonly today, TypeScript.",
    howItWorks:
      "React components describe the interface, and React Native renders them as real native UI components on each platform. Native modules written in Swift, Objective-C, Kotlin or Java expose platform APIs that JavaScript code can call. Many teams build with Expo, the framework the React Native documentation recommends for new apps.",
    capabilities:
      "native components and gestures, fast refresh, a large npm ecosystem, over-the-air JavaScript updates within store rules, and code sharing with React web apps.",
    useCases:
      "apps for teams with React or web experience, products with a companion web app, content, commerce and business apps.",
    advantages:
      "a widely known language and model, native look and feel, a large community.",
    limitations:
      "not everything can be shared: platform-specific screens, native modules and UI differences still need work on each platform, and dependency upgrades need care.",
    fallback: {
      href: `${DEV}/react-native-app-development`,
      label: "Explore React Native Development",
    },
    related: `See the languages behind it: [JavaScript](/technologies/programming-languages/javascript) and [TypeScript](/technologies/programming-languages/typescript).`,
  },
  {
    key: "ionic",
    name: "Ionic",
    kind: "Web-based hybrid framework",
    alt: "Illustration tile for Ionic: monogram Io with the label Web technologies, Capacitor",
    overview:
      "Ionic is an open-source UI toolkit for building mobile and web apps with HTML, CSS and JavaScript or TypeScript. Its components work with Angular, React and Vue, or with plain JavaScript.",
    howItWorks:
      "The app is a web application that runs inside a native WebView. Capacitor, Ionic's native runtime, packages it for the App Store and Google Play and gives JavaScript access to device features through plugins. The same code can also ship as a Progressive Web App.",
    capabilities:
      "mobile-styled UI components, Capacitor plugins for camera, files, notifications and more, custom native plugins, and web deployment from the same codebase.",
    useCases:
      "internal business apps, forms and data-entry tools, content apps, and products where a web team wants a store presence.",
    advantages:
      "reuses web skills and code, one codebase across mobile and web.",
    limitations:
      "WebView rendering is less suited to apps with heavy animation, graphics or extensive native interactions, and the experience depends on how well the web layer is optimized.",
    fallback: {
      href: "/how-to-build-an-app/hybrid-app-development",
      label: "Explore Hybrid App Development",
    },
    related: `Ionic is a hybrid approach; see [cross-platform app development](${DEV}/cross-platform-app-development) for how it compares.`,
  },
  {
    key: "dotnet-maui",
    name: ".NET MAUI",
    kind: "Cross-platform framework with native controls",
    alt: "Illustration tile for .NET MAUI: monogram MA with the label C# and XAML, .NET",
    overview:
      ".NET Multi-platform App UI (.NET MAUI) is Microsoft's framework for building Android, iOS, macOS and Windows apps with C# and XAML from one project. It is the successor to Xamarin.Forms, whose support ended in May 2024.",
    howItWorks:
      "Shared C# code and XAML layouts are mapped to native platform controls through handlers, so each platform shows its own native UI. Platform-specific code can be added where needed, and Blazor Hybrid lets teams reuse Razor web components inside a native app.",
    capabilities:
      "one project for mobile and desktop, native controls, full access to .NET libraries, and integration with Microsoft services and tooling.",
    useCases:
      "enterprise and line-of-business apps, field-service and internal tools, and organizations with existing C# and .NET teams or systems.",
    advantages:
      "reuses C# skills and .NET code, adds desktop targets from the same project.",
    limitations:
      "a smaller mobile ecosystem than Flutter or React Native, some features need platform-specific code, and building for iOS still requires a Mac.",
    fallback: {
      href: `${DEV}/cross-platform-app-development`,
      label: "Explore Cross-Platform Development",
    },
    related: `Moving an older Xamarin app? See [app modernization](/services/app-lifecycle/app-modernization).`,
  },
  {
    key: "native-ios",
    name: "Native iOS Development",
    kind: "Native approach, Apple platform ecosystem",
    alt: "Illustration tile for native iOS development: monogram iOS with the label Swift, SwiftUI and UIKit",
    overview:
      "Native iOS development means building an app specifically for Apple platforms with Apple's own language, frameworks and tools. It is a development approach, not a cross-platform framework.",
    howItWorks:
      "Apps are written in Swift, with SwiftUI or UIKit for the interface, and built, tested and profiled in Xcode. They call Apple's platform APIs directly and are released through TestFlight and App Store Connect, following Apple's review guidelines.",
    capabilities:
      "immediate access to new iOS features, Apple frameworks such as HealthKit, Apple Pay, ARKit and Core ML, widgets, Live Activities and Apple Watch apps.",
    useCases:
      "iOS-first products, apps with deep Apple integration, and experiences that should follow Apple's platform conventions closely.",
    advantages:
      "first access to platform features, native performance and behavior, excellent tooling.",
    limitations:
      "covers Apple platforms only, so Android needs a separate app or a cross-platform approach.",
    fallback: {
      href: `${DEV}/ios-app-development`,
      label: "Explore iOS App Development",
    },
    related: `Read about [Swift](/technologies/programming-languages/swift), the language behind it.`,
  },
  {
    key: "native-android",
    name: "Native Android Development",
    kind: "Native approach, Android platform ecosystem",
    alt: "Illustration tile for native Android development: monogram And with the label Kotlin, Jetpack Compose",
    overview:
      "Native Android development means building an app specifically for Android with Google's language, libraries and tools. Like native iOS, it is a development approach rather than a cross-platform framework.",
    howItWorks:
      "Apps are written in Kotlin, with Java in many existing codebases, using Jetpack Compose or Android Views for the interface in Android Studio. They call Android platform APIs directly and are released through the Google Play Console as Android App Bundles.",
    capabilities:
      "full access to Android APIs and hardware, background work, widgets, Wear OS and Android TV, and integration with Google Play services.",
    useCases:
      "Android-first products, apps for specific devices or hardware, and apps that rely on deep Android integration.",
    advantages:
      "direct platform access, native behavior across the wide range of Android devices.",
    limitations:
      "covers Android only, and device variety means testing across many screen sizes and OS versions.",
    fallback: {
      href: `${DEV}/android-app-development`,
      label: "Explore Android App Development",
    },
    related: `Read about [Kotlin](/technologies/programming-languages/kotlin) and [Java](/technologies/programming-languages/java).`,
  },
];

const frameworkCards: Card[] = frameworks.map((fw) => {
  const page = FRAMEWORK_PAGES[fw.key];
  return {
    id: fw.key,
    title: fw.name,
    image: tile(`mobile-frameworks-${fw.key}-illustration`, fw.alt),
    body: [fw.overview, fw.howItWorks],
    bullets: [
      { label: "Type:", text: fw.kind },
      { label: "Main capabilities:", text: fw.capabilities },
      { label: "Suitable for:", text: fw.useCases },
      { label: "Advantages:", text: fw.advantages },
      { label: "Limitations:", text: fw.limitations },
    ],
    href: page.live ? page.path : fw.fallback.href,
    hrefLabel: page.live ? `Explore ${fw.name}` : fw.fallback.label,
    link: page.live
      ? fw.related
      : `A dedicated ${fw.name} guide is coming soon. ${fw.related}`,
  };
});

export const mobileFrameworksLongform: LongformPage = {
  path: "/technologies/mobile-frameworks",
  breadcrumbName: "Mobile Frameworks",
  hero: {
    image: photo(
      "mobile-frameworks-smartphone-and-devices-on-desk",
      "Smartphone lying on a desk next to a tablet, stylus, mouse and keyboard",
    ),
    cta: {
      primaryLabel: "Discuss Your Mobile App Project",
      secondaryLabel: "Explore the Frameworks",
      secondaryHref: "#frameworks",
    },
    trust: [
      "NDA before you share details",
      "Reply within 24 hours",
      "You own the code and app store accounts",
    ],
  },
  sections: [
    {
      id: "frameworks",
      kicker: "Six options",
      heading: "Explore Mobile App Development Frameworks",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Mobile app development frameworks differ most in how they draw the interface and reach the device. That one difference explains much of their trade-offs in look, performance and code sharing.",
        },
        {
          type: "image",
          photo: {
            src: `${A}/mobile-frameworks-ui-rendering-approaches-diagram.webp`,
            alt: "Diagram comparing how mobile approaches render the interface: native iOS and native Android use platform UI directly; React Native maps JavaScript components to native UI; .NET MAUI maps C# controls to native controls through handlers; Flutter draws its own UI with its rendering engine; Ionic runs a web app inside a native WebView with Capacitor",
            width: 1600,
            height: 900,
          },
          caption:
            "Four ways to put an interface on screen. Native approaches and three cross-platform frameworks use different rendering models.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Framework vs. language.",
              text: "A language is what code is written in (Dart, TypeScript, C#, Swift, Kotlin). A framework is a structure built with a language that provides UI components, app structure and tooling.",
            },
            {
              label: "Native vs. cross-platform.",
              text: "Native approaches build one app per platform with the platform's own tools; cross-platform frameworks share a codebase across platforms.",
            },
          ],
        },
        { type: "cards", columns: 2, items: frameworkCards },
      ],
    },
    {
      id: "native-vs-cross-platform",
      kicker: "Approach",
      heading: "Native vs Cross-Platform App Development",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Neither approach is better for every app. Native development gives each platform its own app; cross-platform development shares most of the work and adds a layer between your code and the platform.",
        },
        {
          type: "table",
          caption: "Native and cross-platform approaches compared",
          columns: [
            "",
            "Native iOS / Android",
            "Flutter",
            "React Native",
            "Ionic",
            ".NET MAUI",
          ],
          rows: [
            [
              "Language",
              "Swift / Kotlin (Java)",
              "Dart",
              "TypeScript or JavaScript",
              "HTML, CSS, TypeScript",
              "C# and XAML",
            ],
            [
              "UI rendering",
              "Platform UI",
              "Own rendering engine",
              "Native components",
              "WebView",
              "Native controls via handlers",
            ],
            [
              "Code sharing",
              "None between platforms",
              "Most UI and logic",
              "Most logic, much UI",
              "Most code, plus web",
              "Most code, plus desktop",
            ],
            [
              "Device access",
              "Direct",
              "Plugins and platform channels",
              "Native modules",
              "Capacitor plugins",
              "Platform APIs from C#",
            ],
            [
              "Typical fit",
              "Deep platform features",
              "Custom, branded UI",
              "React and web teams",
              "Web teams, simpler apps",
              ".NET organizations",
            ],
          ],
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Performance.",
              text: "Native and well-built cross-platform apps both perform well for most business and consumer apps; graphics-heavy or real-time features need closer evaluation.",
            },
            {
              label: "Platform integration.",
              text: "Native code reaches new platform features first; frameworks reach them through plugins and native modules.",
            },
            {
              label: "Development and maintenance.",
              text: "Native means two codebases; cross-platform means one main codebase plus framework and plugin upgrades.",
            },
            {
              label: "Testing.",
              text: "Every approach still needs testing on real iOS and Android devices.",
            },
            {
              label: "Long-term flexibility.",
              text: "Cross-platform apps can add native code where needed; native apps can share logic with tools such as Kotlin Multiplatform.",
            },
            {
              label: "Team.",
              text: "Existing skills often decide which option can be delivered and maintained well.",
            },
          ],
        },
        {
          type: "p",
          text: `Go deeper with our [cross-platform app development](${DEV}/cross-platform-app-development) service, the [iOS vs Android guide](/resources/ios-vs-android) and the [Flutter vs React Native comparison](/resources/flutter-vs-react-native).`,
        },
      ],
    },
    {
      id: "how-to-choose",
      kicker: "Choosing",
      heading: "How to Choose the Right Mobile Framework",
      tone: "white",
      aside: photo(
        "mobile-frameworks-planning-sticky-notes",
        "Sticky notes on a wooden table with app planning notes such as API, login, search and test",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Start from the product, not the framework. These factors usually decide the choice.",
        },
        {
          type: "list",
          columns: 1,
          items: [
            {
              label: "Target platforms.",
              text: "iOS, Android, both, plus web or desktop.",
            },
            {
              label: "Application complexity.",
              text: "Number of screens, offline needs, background work.",
            },
            {
              label: "User experience.",
              text: "Platform-native feel or a custom branded design.",
            },
            {
              label: "Device hardware access.",
              text: "Bluetooth, sensors, camera, wearables, payments.",
            },
            {
              label: "Performance expectations.",
              text: "Animation, graphics, real-time updates.",
            },
            {
              label: "Existing skills.",
              text: "React, web, .NET, Swift or Kotlin experience in your team.",
            },
            {
              label: "Third-party integrations.",
              text: "Which SDKs exist for each option.",
            },
            {
              label: "Budget and delivery.",
              text: "One codebase or two, and launch timing.",
            },
            {
              label: "Long-term maintenance and scalability.",
              text: "Who maintains the app, and how it will grow.",
            },
          ],
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "Custom design on both stores",
              body: ["Flutter is often a strong fit."],
            },
            {
              title: "React web team adding mobile",
              body: ["React Native lets the team reuse skills and some code."],
            },
            {
              title: "Internal tool from a web team",
              body: ["Ionic with Capacitor can reuse the existing web app."],
            },
            {
              title: "Microsoft-centric enterprise",
              body: [".NET MAUI reuses C# code and adds desktop."],
            },
            {
              title: "Deep Apple or Android features",
              body: ["Native iOS or native Android development."],
            },
            {
              title: "Native UIs with shared logic",
              body: [
                "[Kotlin Multiplatform](/cross-platform-flutter-rn/kotlin-multiplatform) shares business code.",
              ],
            },
          ],
        },
        {
          type: "cta",
          text: "Not sure which approach fits? Tell us about your app and we will recommend a framework and explain the trade-offs.",
          primaryLabel: "Choose the Right Mobile Framework",
          secondaryLabel: "Talk to Our Development Team",
          secondaryHref: "/contact",
        },
      ],
    },
    {
      id: "by-application-type",
      kicker: "By application type",
      heading: "Frameworks for Different Types of Mobile Applications",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "The type of app changes which considerations matter most. These are starting points, not fixed rules.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              title: "Startup MVP",
              body: [
                "Cross-platform frameworks help validate on both stores with one team.",
              ],
              link: "See [MVP development](/solutions/mvp-development).",
            },
            {
              title: "E-commerce",
              body: [
                "Fast browsing, payments and push notifications; cross-platform or native both work.",
              ],
              link: "See [e-commerce app development](/industries/ecommerce-app-development).",
            },
            {
              title: "Enterprise",
              body: [
                "Integration, security and device management often matter more than UI choice.",
              ],
              link: "See [enterprise app development](/solutions/enterprise-app-development).",
            },
            {
              title: "On-demand",
              body: [
                "Real-time location, maps and background updates for several apps.",
              ],
              link: "See [on-demand app development](/solutions/on-demand-app-development).",
            },
            {
              title: "Social networking",
              body: ["Media, feeds and real-time messaging test performance."],
              link: "See [social media app development](/industries/social-media-app-development).",
            },
            {
              title: "Healthcare",
              body: [
                "Wearables, HealthKit or Health Connect, and privacy controls.",
              ],
              link: "See [healthcare app development](/industries/healthcare-app-development).",
            },
            {
              title: "Fintech",
              body: [
                "Secure storage, biometrics and careful dependency control.",
              ],
              link: "See [fintech app development](/industries/fintech-app-development).",
            },
            {
              title: "Real-time apps",
              body: [
                "Live updates and sockets; evaluate background limits on each platform.",
              ],
              link: "See [backend development](/services/app-design-engineering/backend-development).",
            },
            {
              title: "AI-powered apps",
              body: [
                "On-device models favor native code; cloud AI works with any approach.",
              ],
              link: "See [AI-powered mobile applications](/solutions/ai-mobile-app-development).",
            },
          ],
        },
      ],
    },
    {
      id: "languages-and-frameworks",
      kicker: "Languages",
      heading: "Programming Languages and Mobile Frameworks",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Every framework is tied to one or more languages. Choosing a framework usually decides the language your team will write.",
        },
        {
          type: "table",
          caption: "Languages used with each mobile framework or approach",
          columns: ["Framework or approach", "Language", "Relationship"],
          rows: [
            [
              "Flutter",
              "[Dart](/technologies/programming-languages/dart)",
              "Flutter apps are written in Dart",
            ],
            [
              "React Native",
              "[JavaScript](/technologies/programming-languages/javascript) or [TypeScript](/technologies/programming-languages/typescript)",
              "React components in JavaScript or TypeScript drive native UI",
            ],
            [
              "Ionic",
              "HTML, CSS and JavaScript or TypeScript",
              "A web app packaged with Capacitor",
            ],
            [".NET MAUI", "C# and XAML", "C# logic with XAML or C# layouts"],
            [
              "Native iOS",
              "[Swift](/technologies/programming-languages/swift)",
              "Swift with SwiftUI or UIKit",
            ],
            [
              "Native Android",
              "[Kotlin](/technologies/programming-languages/kotlin) and [Java](/technologies/programming-languages/java)",
              "Kotlin for new code; Java in existing apps",
            ],
          ],
        },
        {
          type: "p",
          text: "Compare all seven languages in our guide to [programming languages for mobile app development](/technologies/programming-languages).",
        },
      ],
    },
    {
      id: "performance-security-maintainability",
      kicker: "Quality",
      heading: "Performance, Security and Maintainability",
      tone: "dark",
      aside: photo(
        "mobile-frameworks-ui-component-design",
        "Laptop screen showing four button style options in a user interface design tool",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Security and performance depend on architecture, implementation, dependencies and development practices, not on the framework's name.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Performance and UI responsiveness.",
              text: "Profile on real devices and keep heavy work off the UI thread.",
            },
            {
              label: "Platform compatibility.",
              text: "Track supported OS versions and store requirements.",
            },
            {
              label: "Secure storage.",
              text: "Keychain and Keystore for secrets, whatever the framework.",
            },
            {
              label: "Authentication and authorization.",
              text: "Enforced on the server, not only in the app.",
            },
            {
              label: "API communication.",
              text: "TLS, token handling and input validation.",
            },
            {
              label: "Third-party dependencies.",
              text: "Review, update and limit plugins and packages.",
            },
            {
              label: "Testing and debugging.",
              text: "Unit, UI and device testing with each framework's tools.",
            },
            {
              label: "Framework updates.",
              text: "Plan regular upgrades of the framework and plugins.",
            },
            {
              label: "Long-term maintenance.",
              text: "Clear architecture and documentation for future teams.",
            },
          ],
        },
        {
          type: "p",
          text: "Quality checks are part of our [mobile app testing](/services/quality-testing/mobile-app-testing) and [app maintenance](/services/app-lifecycle/app-maintenance) work.",
        },
      ],
    },
    {
      id: "process",
      kicker: "Process",
      heading: "Our Mobile App Development Process",
      tone: "cream",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Project Discovery and Requirements",
              body: "Goals, users, platforms, features and constraints.",
              output: "Requirements and priorities",
            },
            {
              title: "Platform and Framework Evaluation",
              body: "Native and cross-platform options weighed against your requirements and team.",
              output: "Recommended approach with trade-offs",
            },
            {
              title: "Architecture and Technical Planning",
              body: "App structure, backend, data and integrations.",
              output: "Technical plan",
            },
            {
              title: "UX/UI Design",
              body: "Flows, wireframes and visual design suited to the chosen approach.",
              output: "Designs and prototype",
            },
            {
              title: "Mobile Application Development",
              body: "Iterative builds with regular demos.",
              output: "Working app builds",
            },
            {
              title: "Native API and Third-Party Integrations",
              body: "Device features, payments, maps, analytics and your systems.",
              output: "Integrated features",
            },
            {
              title: "Testing and Quality Assurance",
              body: "Functional, device, performance and security testing.",
              output: "Release candidate",
            },
            {
              title: "App Store and Google Play Preparation",
              body: "Store listings, privacy details, review requirements and release.",
              output: "Published app",
            },
            {
              title: "Maintenance and Optimization",
              body: "OS and framework updates, monitoring and improvements.",
              output: "A healthy, current app",
            },
          ],
        },
        {
          type: "p",
          text: "Read more about our [app development process](/resources/app-development-process) and [mobile app design](/services/app-design-engineering/mobile-app-design).",
        },
      ],
    },
    {
      id: "why-clickmasters",
      kicker: "Why ClickMasters",
      heading: "Why Choose ClickMasters for Mobile App Development?",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "We recommend the approach that fits your product, and explain why, before any code is written.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              title: "Technology evaluation",
              body: [
                "Native and cross-platform options compared for your app.",
              ],
              link: `See [mobile app development services](${DEV}).`,
            },
            {
              title: "Native and cross-platform",
              body: [
                "Swift and Kotlin, Flutter or React Native, chosen per project.",
              ],
              link: `See [custom app development](${DEV}/custom-app-development).`,
            },
            {
              title: "Custom architecture",
              body: ["Apps, backend and data designed to work together."],
              link: "See [backend development](/services/app-design-engineering/backend-development).",
            },
            {
              title: "UI/UX design",
              body: ["Interfaces designed for the platform and the framework."],
              link: "See [mobile app design](/services/app-design-engineering/mobile-app-design).",
            },
            {
              title: "Backend and API integrations",
              body: ["Secure APIs and connections to your systems."],
              link: "See [API development](/services/app-design-engineering/api-development).",
            },
            {
              title: "QA, maintenance and support",
              body: ["Testing before release and updates after it."],
              link: "See [app maintenance](/services/app-lifecycle/app-maintenance).",
            },
          ],
        },
        {
          type: "p",
          text: "Every project starts with an NDA, a reply within 24 hours and full ownership of your code and app store accounts. [Explore our technology stack](/technologies) to see how frameworks fit with languages, backend, cloud and data.",
        },
      ],
    },
  ],
  faqHeading: "Mobile Framework FAQs",
  faqs: [
    {
      q: "What are mobile app development frameworks?",
      a: "They are toolkits that provide the structure, UI components and tooling for building mobile apps. Cross-platform frameworks such as Flutter, React Native, Ionic and .NET MAUI share code across iOS and Android; native development uses each platform's own frameworks, such as SwiftUI and Jetpack Compose.",
    },
    {
      q: "What is the difference between native and cross-platform development?",
      a: "Native development builds a separate app for each platform with its own language and tools. Cross-platform development shares one main codebase across platforms, with native code added where needed.",
    },
    {
      q: "Which mobile framework is suitable for iOS and Android?",
      a: "Flutter, React Native, Ionic and .NET MAUI all target both. The right one depends on your design, device needs, team skills and long-term plans; native iOS and Android apps are another option when deep platform features matter.",
    },
    {
      q: "What is the difference between Flutter and React Native?",
      a: "Flutter uses Dart and draws its own UI with its rendering engine. React Native uses JavaScript or TypeScript and renders native platform components. See our [Flutter vs React Native comparison](/resources/flutter-vs-react-native).",
    },
    {
      q: "What is Ionic used for in mobile app development?",
      a: "Ionic builds apps with web technologies that run inside a native WebView, packaged for the stores with Capacitor. It suits web teams, internal tools and content apps more than graphics-heavy apps.",
    },
    {
      q: "What is .NET MAUI?",
      a: ".NET MAUI is Microsoft's cross-platform framework for building Android, iOS, macOS and Windows apps with C# and XAML. It succeeded Xamarin.Forms, whose support ended in May 2024.",
    },
    {
      q: "What is native iOS development?",
      a: "Building an app specifically for Apple platforms with Swift, SwiftUI or UIKit and Xcode, using Apple's APIs directly and releasing through the App Store.",
    },
    {
      q: "What is native Android development?",
      a: "Building an app specifically for Android with Kotlin (and Java), Jetpack Compose and Android Studio, using Android APIs directly and releasing through Google Play.",
    },
    {
      q: "Can a single codebase support iOS and Android?",
      a: "Yes. Cross-platform frameworks share most code between iOS and Android. Some platform-specific code, design adjustments and testing on each platform are still needed.",
    },
    {
      q: "Which mobile framework should a startup choose?",
      a: "Many startups choose a cross-platform framework such as Flutter or React Native to launch on both stores with one team. Native can be better if the product depends on deep platform features or targets one platform first. See [MVP development](/solutions/mvp-development).",
    },
    {
      q: "Do cross-platform applications have access to native device features?",
      a: "Yes, through plugins, native modules or platform-specific code. Most common features are covered; new or specialized features may need custom native code.",
    },
    {
      q: "How do you select the right framework for a business application?",
      a: "We review platforms, features, device access, performance needs, integrations, your team's skills, budget and maintenance plans, then recommend an approach with its trade-offs. [Contact us](/contact) to discuss your app.",
    },
  ],
  finalCta: {
    primaryLabel: "Get a Custom Development Quote",
    heading: "Build Your iOS and Android App With the Right Framework",
    body: "Tell us about your product, platforms, design and team. We will recommend native or cross-platform development, name the framework that fits, explain the trade-offs and outline a practical plan.",
    points: [
      "Share your idea under NDA",
      "Get a framework recommendation with trade-offs",
      "Hear back within 24 hours",
    ],
    secondaryLabel: "Talk to Our Development Team",
    secondaryHref: "/contact",
  },
  schema: {
    name: "Mobile App Development Frameworks",
    serviceType: "Mobile application development",
    description:
      "An overview of mobile app development frameworks and approaches (Flutter, React Native, Ionic, .NET MAUI, native iOS and native Android) and how ClickMasters chooses between native and cross-platform development.",
    image: `${A}/mobile-frameworks-smartphone-and-devices-on-desk.webp`,
    parent: { name: "Technology Stack", path: "/technologies" },
  },
};

checkLongformLinks(mobileFrameworksLongform);
