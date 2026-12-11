import { pillarFaqs } from "./pillar-mobile-app-development";
import { stripLinks } from "./longform";
import { androidLongform } from "./longform-android-app-development";
import { crossPlatformLongform } from "./longform-cross-platform-app-development";
import { flutterLongform } from "./longform-flutter-app-development";
import { customLongform } from "./longform-custom-app-development";
import { iosLongform } from "./longform-ios-app-development";
import { reactNativeLongform } from "./longform-react-native-app-development";
import type { LandingPage } from "./types";

export const servicesCore: LandingPage[] = [
  // 1. Umbrella service page
  {
    section: "services",
    slug: "mobile-app-development",
    navLabel: "Mobile App Development",
    navBlurb: "End-to-end iOS, Android, and cross-platform builds",
    title: "Mobile App Development Services for iOS & Android | ClickMasters",
    description:
      "Custom mobile app development services for US startups and businesses: iOS, Android, Flutter and React Native apps, backend, testing and long-term support.",
    og: {
      title: "Mobile App Development Services | ClickMasters",
      description:
        "From idea to App Store and Google Play: design, native and cross-platform development, backend, QA and post-launch support for US businesses.",
    },
    h1: "Mobile App Development Services for Businesses & Startups",
    eyebrow: "Mobile app development services",
    primaryKeyword: "mobile app development services",
    secondaryKeywords: [
      "mobile app development company",
      "mobile app development agency",
      "custom mobile app development",
      "mobile application development services",
      "business mobile app development",
      "cross-platform app development",
      "mobile app developers",
      "mobile app development services for startups",
    ],
    serviceType: "Mobile application development",
    intro: [
      "Custom mobile app development for US startups and businesses: iOS, Android, Flutter and React Native apps, the backend behind them, testing, App Store and Google Play release, and long-term support from one team.",
    ],
    overview: {
      heading: "One team for the whole mobile lifecycle",
      paragraphs: [
        "Most app projects stall at the handoffs: a design engineering cannot build, an API that was never meant for a phone, a release blocked on a store account nobody created. Our mobile app development services keep those pieces inside one plan. The people who estimate the work also design the flows, write the client and server code, and prepare the store submission, so nothing important falls between vendors.",
        "We choose the stack per product, not per habit. Native Swift and Kotlin fit apps that live on platform features such as HealthKit, widgets, background location, or Bluetooth hardware. Flutter or React Native fit products where both phones do the same job and a shared codebase removes real duplication. When the choice is close, we write down the trade-off before any code is committed, so you are deciding with evidence instead of a sales pitch.",
        "You own the result. Source code lives in a repository under your organization, store accounts are registered to your company, and the build pipeline is documented well enough that another team could pick it up. That is the standard we hold ourselves to, whether we support the app for years or hand it to your in-house developers.",
      ],
    },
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
    features: {
      heading: "What our mobile app development services cover",
      items: [
        {
          title: "Product discovery",
          body: "Working sessions that turn business goals into user flows, a first-release scope, an integration list, and a written estimate with its assumptions spelled out.",
        },
        {
          title: "UX and UI design",
          body: "Wireframes and high-fidelity screens in Figma, a component library that respects iOS and Android conventions, and accessibility designed into each component rather than bolted on.",
        },
        {
          title: "Native iOS and Android engineering",
          body: "Swift with SwiftUI and Kotlin with Jetpack Compose for products that depend on platform frameworks or must feel completely at home on each operating system.",
        },
        {
          title: "Cross-platform builds",
          body: "Flutter or React Native when one codebase can serve both stores well, with native modules written in Swift or Kotlin wherever a plugin falls short.",
        },
        {
          title: "Backend and API work",
          body: "Node.js services, Firebase, or your existing systems shaped for mobile: authentication, push notifications, media uploads, background sync, and versioned endpoints.",
        },
        {
          title: "Testing and release",
          body: "Automated unit and UI tests, checks on physical devices, TestFlight and Play testing tracks, store listings, privacy declarations, and staged rollouts.",
        },
        {
          title: "Maintenance and growth",
          body: "OS upgrade work, dependency updates, crash triage, analytics review, and the next round of features once real usage shows where the value is.",
        },
      ],
    },
    process: {
      heading: "How a build moves from idea to the stores",
      steps: [
        {
          title: "Discovery and scope",
          body: "We map the users, flows, data sources, and integrations, then agree on a first-release scope and an estimate whose assumptions you can review line by line.",
        },
        {
          title: "Design and prototype",
          body: "A clickable prototype lets stakeholders try the main task before engineering starts. Design tokens and components carry straight into code.",
        },
        {
          title: "Thin vertical slice",
          body: "Sign-in, the core task, and a real build on a real phone come first. The slice proves the architecture and the riskiest integration early, while changes are still cheap.",
        },
        {
          title: "Iterative build",
          body: "Short cycles with installable builds, a visible backlog, and regular demos. Analytics and crash reporting are wired in from the start, not added before launch.",
        },
        {
          title: "Hardening and release",
          body: "Regression testing, performance checks on mid-range hardware, store metadata, privacy forms, and a phased rollout you can pause if something looks wrong.",
        },
        {
          title: "Support and iteration",
          body: "Monitoring, readiness work ahead of each major iOS and Android release, and a roadmap shaped by how people actually use the app.",
        },
      ],
    },
    technologies: {
      heading: "Technologies we work with",
      intro:
        "We pick tools per product. If you already run a stack, we design around it rather than replacing it by default.",
      groups: [
        {
          label: "Mobile",
          items: [
            "Swift",
            "SwiftUI",
            "UIKit",
            "Kotlin",
            "Jetpack Compose",
            "Flutter",
            "Dart",
            "React Native",
            "Expo",
            "TypeScript",
          ],
        },
        {
          label: "Backend and data",
          items: [
            "Node.js",
            "Firebase",
            "PostgreSQL",
            "GraphQL",
            "REST",
            "AWS",
            "Google Cloud",
          ],
        },
        {
          label: "Quality and delivery",
          items: [
            "XCTest",
            "Espresso",
            "Detox",
            "Maestro",
            "GitHub Actions",
            "Fastlane",
            "Firebase Crashlytics",
            "Sentry",
          ],
        },
      ],
    },
    useCases: {
      heading: "Specialist services that plug into a build",
      items: [
        {
          title: "Mobile app design",
          body: "Research, flows, and interface design as a standalone engagement or as the first phase of a build.",
          href: "/services/app-design-engineering/mobile-app-design",
        },
        {
          title: "Backend development",
          body: "APIs, databases, and cloud infrastructure designed for the way mobile clients actually behave.",
          href: "/services/app-design-engineering/backend-development",
        },
        {
          title: "Mobile app testing",
          body: "Test strategy, automation, and device coverage for an app we build or one your team already ships.",
          href: "/services/quality-testing/mobile-app-testing",
        },
        {
          title: "App maintenance",
          body: "Ongoing OS compatibility, dependency upgrades, monitoring, and small feature work after launch.",
          href: "/services/app-lifecycle/app-maintenance",
        },
        {
          title: "App modernization",
          body: "Incremental upgrades for aging codebases, from Objective-C and Java to Swift, Kotlin, or a shared stack.",
          href: "/services/app-lifecycle/app-modernization",
        },
      ],
    },
    // Rendered by components/pages/MobileAppDevelopmentPillar.tsx.
    faqs: pillarFaqs,
    cta: {
      heading: "Plan your app with a team that ships it",
      body: "Tell us who the app is for, what it must do first, and which systems it has to talk to. We will reply with questions, a suggested approach, and the next step toward an estimate.",
    },
    related: [
      "/services/mobile-app-development/ios-app-development",
      "/services/mobile-app-development/android-app-development",
      "/services/mobile-app-development/cross-platform-app-development",
      "/services/mobile-app-development/flutter-app-development",
      "/services/mobile-app-development/react-native-app-development",
      "/services/mobile-app-development/custom-app-development",
    ],
    guides: [
      "/resources/app-development-process",
      "/how-to-build-an-app",
      "/cost-pricing",
      "/resources/ios-vs-android",
    ],
  },

  // 2. iOS
  {
    section: "services",
    slug: "ios-app-development",
    parentSlug: "mobile-app-development",
    navLabel: "iOS App Development",
    navBlurb: "Native Swift and SwiftUI apps for Apple devices",
    title: "iOS App Development Services for iPhone & iPad | ClickMasters",
    description:
      "Native iOS app development services for US businesses: custom iPhone and iPad apps in Swift and SwiftUI, backend, App Store release and long-term support.",
    og: {
      title: "iOS App Development Services | ClickMasters",
      description:
        "Custom iPhone and iPad apps built natively in Swift, designed to Apple's guidelines, and taken through App Store review for US businesses and startups.",
      image: {
        url: "/assets/services/ios/ios-app-development-services-og.jpg",
        width: 1200,
        height: 630,
        alt: "iPhone and iPad on a desk showing a native iOS app",
      },
    },
    h1: "Professional iOS App Development Services for Businesses",
    eyebrow: "iOS development services",
    primaryKeyword: "ios app development services",
    secondaryKeywords: [
      "ios app development company",
      "ios app development agency",
      "custom ios app development",
      "iphone app development",
      "ios application development",
      "native ios app development",
      "ios software development",
      "ios app developers",
      "enterprise ios app development",
    ],
    serviceType: "iOS app development",
    intro: [
      "Native iOS app development services for iPhone and iPad: Swift and SwiftUI engineering, design to Apple's guidelines, backend integration, App Store release and long-term support for US businesses and startups.",
    ],
    overview: {
      heading: "Native iOS work, built the way Apple expects",
      paragraphs: [
        "iPhone users notice when an app does not behave like iOS. Text that ignores Dynamic Type, controls without VoiceOver labels, a broken swipe-back gesture, or a permission prompt that appears with no context all erode trust. Those details are where native development earns its cost, and they are where our iOS engineers spend their attention.",
        "Most new work is SwiftUI with Swift concurrency, using async/await and actors to keep the main thread free for the interface. UIKit still shows up where a mature control or a third-party SDK requires it, and mixing the two is normal. We split the app into feature modules with Swift Package Manager so screens can be built against fake data, previewed in Xcode, and tested in isolation.",
        "We also build the platform surfaces that keep an app in daily use: home screen and lock screen widgets, Live Activities, App Intents for Siri and Shortcuts, rich push notifications, and Sign in with Apple. Each one is scoped deliberately, because every extension is another target to sign, test, and keep current.",
      ],
    },
    problems: {
      heading: "iOS problems teams bring to us",
      items: [
        {
          title: "An app that feels like a website",
          body: "Thin web wrappers frustrate users and can fall foul of App Store guidelines on minimum functionality. Native navigation, gestures, and offline behavior are what fix that, not a new coat of paint.",
        },
        {
          title: "Repeated App Store rejections",
          body: "Incomplete privacy nutrition labels, a missing privacy manifest, paywalls that obscure terms, and demo credentials that do not work are common reasons a build bounces. We prepare all of them before the first submission.",
        },
        {
          title: "An aging Objective-C or UIKit codebase",
          body: "Older apps can be modernized screen by screen, moving to Swift and SwiftUI where behavior is changing. That avoids a risky full rewrite while steadily lowering maintenance cost.",
        },
        {
          title: "Crashes, freezes, and battery complaints",
          body: "We profile with Instruments, remove main-thread work and memory leaks, and add crash reporting so problems surface in dashboards before they surface in reviews.",
        },
        {
          title: "No real iPad or Apple Watch experience",
          body: "A stretched iPhone layout wastes an iPad screen. We design adaptive layouts and, where it genuinely helps users, a focused watchOS companion.",
        },
      ],
    },
    features: {
      heading: "What our iOS developers deliver",
      items: [
        {
          title: "SwiftUI interfaces",
          body: "Declarative screens with previews, shared components, and state that lives in clear observable models instead of global singletons.",
        },
        {
          title: "Apple framework integration",
          body: "HealthKit, Apple Pay, Core Location, Core Bluetooth, AVFoundation, ARKit, and Core ML, wired in with the permission copy and entitlements each one requires.",
        },
        {
          title: "Subscriptions and in-app purchases",
          body: "StoreKit 2 purchase flows, App Store Server Notifications, entitlement checks on your backend, and paywalls that state terms the way review expects.",
        },
        {
          title: "Widgets, Live Activities, and App Intents",
          body: "WidgetKit and ActivityKit extensions plus App Intents so key actions are available from the lock screen, Siri, Shortcuts, and Spotlight.",
        },
        {
          title: "Offline data and sync",
          body: "SwiftData or Core Data persistence, background refresh, and conflict rules so drafts and carts survive a lost connection.",
        },
        {
          title: "Accessibility and localization",
          body: "Dynamic Type, VoiceOver, sufficient contrast, and string catalogs set up from the first screen rather than retrofitted at the end.",
        },
        {
          title: "App Store release management",
          body: "Certificates, provisioning, TestFlight groups, metadata, privacy declarations, and phased release, documented so your team can run it too.",
        },
      ],
    },
    process: {
      heading: "Our iOS development process",
      steps: [
        {
          title: "Platform scope",
          body: "We settle the minimum iOS version, the devices in scope, and the Apple frameworks that are truly required, because each of those choices shapes the architecture.",
        },
        {
          title: "Design to Apple conventions",
          body: "Flows and screens follow the Human Interface Guidelines, with your brand expressed through type, color, and motion rather than by fighting system behavior.",
        },
        {
          title: "Architecture and first TestFlight build",
          body: "Feature modules, an API client behind a protocol, and a signed TestFlight build with sign-in and the core task, ready for stakeholders to install.",
        },
        {
          title: "Feature sprints",
          body: "Regular TestFlight releases with notes on what changed, so feedback arrives from real devices instead of screenshots.",
        },
        {
          title: "Hardening",
          body: "XCTest and XCUITest coverage on the critical paths, Instruments profiling, large-text and VoiceOver passes, and checks on older supported iPhones.",
        },
        {
          title: "Submission and ongoing support",
          body: "App Store submission with complete metadata, a phased release, then readiness work each year when Apple previews the next major iOS version.",
        },
      ],
    },
    technologies: {
      heading: "Our iOS toolset",
      groups: [
        {
          label: "Language and UI",
          items: ["Swift", "SwiftUI", "UIKit", "Swift Concurrency", "Combine"],
        },
        {
          label: "Apple frameworks",
          items: [
            "SwiftData",
            "Core Data",
            "StoreKit 2",
            "HealthKit",
            "WidgetKit",
            "ActivityKit",
            "App Intents",
            "MapKit",
            "Core ML",
          ],
        },
        {
          label: "Tooling and release",
          items: [
            "Xcode",
            "Swift Package Manager",
            "XCTest",
            "XCUITest",
            "Instruments",
            "Xcode Cloud",
            "Fastlane",
            "TestFlight",
          ],
        },
      ],
    },
    useCases: {
      heading: "Where native iOS earns its keep",
      items: [
        {
          title: "Fitness and wellness",
          body: "HealthKit data, workout tracking, and Apple Watch companions depend on frameworks a cross-platform layer only partly reaches.",
          href: "/industries/fitness-app-development",
        },
        {
          title: "Fintech",
          body: "Face ID, Keychain storage, Apple Pay, and careful handling of sensitive screens in the app switcher.",
          href: "/industries/fintech-app-development",
        },
        {
          title: "Healthcare",
          body: "Patient-facing apps that need accessibility, secure local storage, and HealthKit or device integrations.",
          href: "/industries/healthcare-app-development",
        },
        {
          title: "Subscription products",
          body: "SaaS companions and consumer subscriptions built on StoreKit 2 with server-side entitlement checks.",
          href: "/solutions/saas-app-development",
        },
      ],
    },
    // Rendered by LongformTemplate from longform-ios-app-development.ts.
    faqs: iosLongform.faqs.map((f) => ({ q: f.q, a: stripLinks(f.a) })),
    cta: {
      heading: "Talk to our iOS team",
      body: "Share the flows your app needs, the Apple frameworks you expect to use, and the date you want a TestFlight build in hand. We will come back with questions and a proposed plan.",
    },
    related: [
      "/services/mobile-app-development/android-app-development",
      "/services/mobile-app-development/cross-platform-app-development",
      "/services/app-design-engineering/mobile-app-design",
      "/services/quality-testing/mobile-app-testing",
      "/services/app-lifecycle/app-modernization",
      "/services/mobile-app-development",
    ],
    guides: [
      "/ios-development",
      "/ios-development/swift-app-development",
      "/ios-development/app-store-optimization",
      "/resources/ios-vs-android",
    ],
  },

  // 3. Android
  {
    section: "services",
    slug: "android-app-development",
    parentSlug: "mobile-app-development",
    navLabel: "Android App Development",
    navBlurb: "Native Kotlin and Jetpack Compose apps",
    title: "Android App Development Services for Business | ClickMasters",
    description:
      "Native Android app development services for US businesses: custom Kotlin and Jetpack Compose apps for phones, tablets and enterprise devices, on Google Play.",
    og: {
      title: "Android App Development Services | ClickMasters",
      description:
        "Kotlin and Jetpack Compose apps built for real Android devices, from mid-range phones to rugged enterprise handhelds, and released on Google Play.",
      image: {
        url: "/assets/services/android/android-app-development-services-og.jpg",
        width: 1200,
        height: 630,
        alt: "Business professional using a custom Android app on a smartphone",
      },
    },
    h1: "Professional Android App Development Services for Businesses",
    eyebrow: "Android development services",
    primaryKeyword: "android app development services",
    secondaryKeywords: [
      "android app development company",
      "android app development agency",
      "custom android app development",
      "android application development",
      "native android app development",
      "android app developers",
      "enterprise android app development",
      "custom android application development",
      "android mobile app development",
    ],
    serviceType: "Android app development",
    intro: [
      "Native Android app development services for phones, tablets and enterprise devices: Kotlin and Jetpack Compose engineering, Material Design, backend integration, Google Play release and long-term support for US businesses and startups.",
    ],
    overview: {
      heading: "Engineering for the Android ecosystem as it really is",
      paragraphs: [
        "Android runs on thousands of device models from many manufacturers, each with its own screen sizes, chipsets, and battery management rules. An app that feels smooth on a flagship can stutter on the mid-range phones that make up much of a typical US user base. We test on physical devices across price tiers and use Android vitals data after launch to find the models that need attention.",
        "Our architecture follows Google's current guidance: unidirectional data flow, ViewModels exposing state as Kotlin Flow, Hilt for dependency injection, Room or DataStore for local data, and WorkManager for anything that must finish in the background. Gradle modules keep build times manageable and let features be tested without launching the whole app.",
        "Google Play has its own rules to respect. Target SDK requirements rise on a published schedule, the data safety form must match the SDKs in your bundle, and some permissions need a declared justification. We track those deadlines alongside your roadmap so an update is never blocked by paperwork.",
      ],
    },
    problems: {
      heading: "Android challenges we solve",
      items: [
        {
          title: "Jank on mid-range devices",
          body: "Heavy recomposition, oversized images, and work on the main thread show up first on affordable phones. We profile with Android Studio tools and ship Baseline Profiles to speed up startup and scrolling.",
        },
        {
          title: "Background tasks that silently stop",
          body: "Aggressive battery optimization on some manufacturers' devices kills naive background code. WorkManager, foreground services with clear notifications, and push-triggered sync make the behavior dependable.",
        },
        {
          title: "Blocked updates from Play policy",
          body: "Missing a target SDK deadline or submitting a data safety form that disagrees with the bundle can stop releases. We keep both current as part of normal maintenance.",
        },
        {
          title: "Legacy Java and XML codebases",
          body: "Kotlin and Compose interoperate with existing Java and XML views, so we migrate screen by screen while features keep shipping.",
        },
        {
          title: "Crashes that only appear in release builds",
          body: "R8 shrinking can strip classes that reflection-based libraries need. We run minified release builds on real devices from the first week to catch this early.",
        },
      ],
    },
    features: {
      heading: "What our Android development covers",
      items: [
        {
          title: "Jetpack Compose UI",
          body: "Material 3 components themed to your brand, dynamic color where it fits, and layouts that adapt to phones, tablets, and foldables.",
        },
        {
          title: "Modern Kotlin architecture",
          body: "Coroutines and Flow, ViewModels, Hilt, Room, and a repository layer that keeps networking and caching out of the UI.",
        },
        {
          title: "Notifications and background work",
          body: "Firebase Cloud Messaging, notification channels, the runtime notification permission, WorkManager jobs, and foreground services that meet Play's declared-use rules.",
        },
        {
          title: "Hardware and enterprise features",
          body: "Bluetooth LE, NFC, CameraX with ML Kit barcode scanning, and Android Enterprise support for company-managed devices.",
        },
        {
          title: "Wear OS and Android TV",
          body: "Companion watch apps and leanback-style TV experiences built with the right focus handling and input models for each form factor.",
        },
        {
          title: "Google Play Billing",
          body: "One-time products and subscriptions through the Play Billing Library, with purchase verification on your backend.",
        },
        {
          title: "Release and monitoring",
          body: "Android App Bundles, Play App Signing, testing tracks, staged rollouts, and Crashlytics plus Android vitals to watch stability after launch.",
        },
      ],
    },
    process: {
      heading: "Our Android development process",
      steps: [
        {
          title: "Device and SDK scope",
          body: "We set the minimum SDK, target SDK, and a device list based on your audience or analytics, and note the Play deadlines that apply.",
        },
        {
          title: "Material design adapted to your brand",
          body: "Screens follow Android navigation and back-gesture conventions, including predictive back, while carrying your visual identity.",
        },
        {
          title: "Architecture and first release build",
          body: "Gradle modules, dependency injection, and a minified build installed on a physical device, so release-only issues surface immediately.",
        },
        {
          title: "Feature sprints on the internal track",
          body: "Each cycle ships to the Play internal testing track so stakeholders install real builds with one tap.",
        },
        {
          title: "Testing across devices",
          body: "Unit tests, Compose UI tests, Espresso where needed, and runs on Firebase Test Lab plus our own physical devices.",
        },
        {
          title: "Staged rollout and support",
          body: "Production release in stages, close watch on crash and ANR rates, and yearly work to meet each new target SDK requirement.",
        },
      ],
    },
    technologies: {
      heading: "Our Android toolset",
      groups: [
        {
          label: "Language and UI",
          items: [
            "Kotlin",
            "Jetpack Compose",
            "Material 3",
            "Android Views (legacy)",
          ],
        },
        {
          label: "Jetpack and libraries",
          items: [
            "Coroutines",
            "Flow",
            "Hilt",
            "Room",
            "DataStore",
            "WorkManager",
            "Navigation",
            "Retrofit",
            "Ktor",
            "CameraX",
          ],
        },
        {
          label: "Tooling and release",
          items: [
            "Android Studio",
            "Gradle Kotlin DSL",
            "R8",
            "JUnit",
            "Espresso",
            "Firebase Test Lab",
            "Crashlytics",
            "Play Console",
          ],
        },
      ],
    },
    useCases: {
      heading: "Where native Android is the strong choice",
      items: [
        {
          title: "Logistics and field operations",
          body: "Offline-first apps on rugged devices with barcode scanning, proof of delivery, and reliable sync when coverage returns.",
          href: "/industries/logistics-app-development",
        },
        {
          title: "On-demand driver and provider apps",
          body: "Background location, foreground services, and notifications that keep working through long shifts.",
          href: "/solutions/on-demand-app-development",
        },
        {
          title: "Enterprise and managed devices",
          body: "Apps deployed through mobile device management with managed configurations and work-profile support.",
          href: "/solutions/enterprise-app-development",
        },
        {
          title: "Android TV",
          body: "Living-room apps built around remote-control focus, wide banners, and playback that survives a flaky network.",
          href: "/android-development/android-tv-app-development",
        },
      ],
    },
    // Rendered by LongformTemplate from longform-android-app-development.ts.
    faqs: androidLongform.faqs.map((f) => ({ q: f.q, a: stripLinks(f.a) })),
    cta: {
      heading: "Start your Android app",
      body: "Send us your target users, the devices they carry, and the features that matter most. We will reply with questions and a suggested plan for a first Play Store release.",
    },
    related: [
      "/services/mobile-app-development/ios-app-development",
      "/services/mobile-app-development/cross-platform-app-development",
      "/services/app-design-engineering/backend-development",
      "/services/quality-testing/mobile-app-testing",
      "/services/app-lifecycle/app-maintenance",
      "/services/mobile-app-development",
    ],
    guides: [
      "/android-development",
      "/android-development/android-software-development",
      "/android-development/publish-to-google-play",
      "/resources/ios-vs-android",
    ],
  },

  // 4. Cross-platform
  {
    section: "services",
    slug: "cross-platform-app-development",
    parentSlug: "mobile-app-development",
    navLabel: "Cross-Platform Development",
    navBlurb: "Flutter, React Native, or Kotlin Multiplatform",
    title: "Cross-Platform App Development Services | ClickMasters",
    description:
      "Cross-platform app development for iOS and Android. Flutter, React Native and Kotlin Multiplatform apps with native features where needed, for US businesses.",
    og: {
      title: "Cross-Platform App Development Services | ClickMasters",
      description:
        "One shared codebase for iPhone and Android, with native modules where your app needs them. Planned around your features, not a framework headline.",
      image: {
        url: "/assets/services/cross-platform/cross-platform-app-development-og.jpg",
        width: 1200,
        height: 630,
        alt: "Two smartphones side by side running the same cross-platform app",
      },
    },
    h1: "Cross-Platform App Development Services for Modern Businesses",
    eyebrow: "Cross-platform development services",
    primaryKeyword: "cross platform app development",
    secondaryKeywords: [
      "cross platform app development services",
      "cross platform app development company",
      "cross platform mobile app development",
      "cross platform application development",
      "custom cross platform app development",
      "multi platform app development",
      "cross platform app developers",
      "ios and android app development",
      "cross platform software development",
    ],
    serviceType: "Cross-platform app development",
    intro: [
      "Cross-platform app development for iPhone and Android from one shared codebase, using Flutter, React Native and Kotlin Multiplatform, with native Swift and Kotlin modules where your app needs them.",
    ],
    overview: {
      heading: "Three ways to share code, and what each one shares",
      paragraphs: [
        "Flutter shares both interface and logic. It is written in Dart and draws its own widgets with the Impeller renderer, so screens look the same on both platforms unless you deliberately branch them. That is ideal for a strong custom visual language. React Native also shares UI and logic, but it renders real native views from React components written in TypeScript, which suits companies that already have React developers on the web.",
        "Kotlin Multiplatform shares a different layer. Networking, validation, pricing rules, and local data live in one Kotlin module, while the interfaces stay native in SwiftUI and Jetpack Compose. It fits teams that want both apps to feel fully native but are tired of the two disagreeing about business rules. Compose Multiplatform can extend sharing into the UI where that makes sense.",
        "No approach removes Apple and Google from the picture. You still have two store listings, two signing setups, two review processes, and native code at the edges: in-app purchases, push, camera, and anything tied to a fresh OS release. A realistic plan budgets for those edges on day one.",
      ],
    },
    problems: {
      heading: "What a good cross-platform decision avoids",
      items: [
        {
          title: "Two native apps that keep drifting apart",
          body: "Separate iOS and Android teams often ship features months apart and implement the same rule two slightly different ways. Shared code gives you one implementation to test and fix.",
        },
        {
          title: "Native edges discovered too late",
          body: "Background location, Bluetooth, custom camera work, and subscription billing often need platform code. Identifying them during scoping keeps them from surfacing as a surprise in launch week.",
        },
        {
          title: "Depending on abandoned plugins",
          body: "A package that has not been updated for current OS versions becomes your problem to maintain. We check release history and open issues before adopting any dependency.",
        },
        {
          title: "A design that feels foreign on both phones",
          body: "Sharing every pixel can ignore platform habits such as back gestures, sheets, and date pickers. We share tokens and layout while letting a thin platform layer handle familiar behavior.",
        },
        {
          title: "Picking a framework because of a headline",
          body: "Benchmarks and trend charts rarely reflect your app. We recommend a stack based on your screens, integrations, and team, and we say so when two native apps are the better scope.",
        },
      ],
    },
    features: {
      heading: "What our cross-platform service includes",
      items: [
        {
          title: "Stack decision",
          body: "A written recommendation comparing Flutter, React Native, Kotlin Multiplatform, and fully native for your specific feature list, with the shared and native parts named.",
        },
        {
          title: "Shared architecture",
          body: "A clear separation between shared business logic, shared UI, and platform-specific code, so the boundary stays small and testable.",
        },
        {
          title: "Native modules and platform channels",
          body: "Swift and Kotlin code for the capabilities no maintained library covers, exposed to the shared layer through small, typed interfaces.",
        },
        {
          title: "Platform-aware design system",
          body: "Shared components that still respect iOS and Android conventions for navigation, typography, and system dialogs.",
        },
        {
          title: "One pipeline, two releases",
          body: "CI that builds an iOS archive and an Android App Bundle from the same commit, with signing, versioning, and store uploads automated.",
        },
        {
          title: "Testing on both platforms",
          body: "Shared unit tests run once, and end-to-end flows run on real iPhones and Android devices before each release.",
        },
        {
          title: "Incremental adoption",
          body: "Flutter add-to-app or React Native in an existing native app lets you share new features without rewriting the screens that already work.",
        },
      ],
    },
    process: {
      heading: "How we run a cross-platform project",
      steps: [
        {
          title: "Assess the feature list",
          body: "We mark each feature as shareable, partly shareable, or native-only, and that map drives the framework recommendation.",
        },
        {
          title: "Pilot slice on both platforms",
          body: "Sign-in, the core task, and a store-ready build on iOS and Android. If the slice is painful, we learn that before the full build, not after.",
        },
        {
          title: "Build shared features and native edges together",
          body: "The riskiest native module is built early alongside shared screens, so integration surprises are found while there is still room in the plan.",
        },
        {
          title: "Release to both stores",
          body: "Separate listings, screenshots, and privacy declarations for each store, submitted from the same tested commit.",
        },
        {
          title: "Maintain the framework and the shells",
          body: "Framework upgrades, plugin updates, and yearly OS changes are scheduled tasks with their own testing, not background chores.",
        },
      ],
    },
    technologies: {
      heading: "Cross-platform technologies we use",
      groups: [
        {
          label: "Flutter",
          items: [
            "Dart",
            "Flutter SDK",
            "Impeller",
            "Riverpod",
            "Bloc",
            "go_router",
          ],
        },
        {
          label: "React Native",
          items: [
            "TypeScript",
            "Expo",
            "Hermes",
            "React Navigation",
            "Expo Router",
            "Reanimated",
          ],
        },
        {
          label: "Kotlin Multiplatform",
          items: [
            "Kotlin",
            "Ktor",
            "SQLDelight",
            "Compose Multiplatform",
            "SKIE",
          ],
        },
        {
          label: "Delivery",
          items: [
            "GitHub Actions",
            "Codemagic",
            "EAS Build",
            "Fastlane",
            "Firebase",
            "Sentry",
          ],
        },
      ],
    },
    useCases: {
      heading: "Where shared code tends to pay off",
      items: [
        {
          title: "MVPs that need both stores",
          body: "Validating an idea with iPhone and Android users at once, without funding two separate teams.",
          href: "/solutions/mvp-development",
        },
        {
          title: "Marketplaces",
          body: "Listings, search, messaging, and checkout flows that behave identically for buyers and sellers on any phone.",
          href: "/solutions/marketplace-app-development",
        },
        {
          title: "Ecommerce",
          body: "Catalog, cart, and order tracking screens that are largely the same job on both platforms.",
          href: "/industries/ecommerce-app-development",
        },
        {
          title: "Internal business apps",
          body: "Workflow and reporting tools for staff who carry a mix of iPhones and Android devices.",
          href: "/solutions/business-app-development",
        },
      ],
    },
    // Rendered by LongformTemplate from longform-cross-platform-app-development.ts.
    faqs: crossPlatformLongform.faqs.map((f) => ({
      q: f.q,
      a: stripLinks(f.a),
    })),
    cta: {
      heading: "Find out how much of your app can be shared",
      body: "Send us your feature list and target launch window. We will mark what can be shared, what should stay native, and which framework we would recommend, and explain why.",
    },
    related: [
      "/services/mobile-app-development/flutter-app-development",
      "/services/mobile-app-development/react-native-app-development",
      "/services/mobile-app-development/ios-app-development",
      "/services/mobile-app-development/android-app-development",
      "/solutions/mvp-development",
      "/services/mobile-app-development",
    ],
    guides: [
      "/resources/flutter-vs-react-native",
      "/cross-platform-flutter-rn",
      "/cross-platform-flutter-rn/kotlin-multiplatform",
      "/how-to-build-an-app/hybrid-app-development",
    ],
  },

  // 5. Flutter
  {
    section: "services",
    slug: "flutter-app-development",
    parentSlug: "mobile-app-development",
    navLabel: "Flutter App Development",
    navBlurb: "One Dart codebase for iOS and Android",
    title: "Flutter App Development Services for iOS & Android | ClickMasters",
    description:
      "Flutter app development services for US businesses: custom iOS and Android apps from one Dart codebase, with native integrations, testing and store releases.",
    og: {
      title: "Flutter App Development Services | ClickMasters",
      description:
        "One Dart codebase for iPhone and Android, built with a clear architecture, native integrations where needed, and a tested path to both app stores.",
      image: {
        url: "/assets/services/flutter/flutter-app-development-og.jpg",
        width: 1200,
        height: 630,
        alt: "Hand holding a smartphone showing a colorful mobile app interface",
      },
    },
    h1: "Flutter App Development Services for Modern Businesses",
    eyebrow: "Flutter development services",
    primaryKeyword: "flutter app development services",
    secondaryKeywords: [
      "flutter app development company",
      "flutter app development agency",
      "custom flutter app development",
      "flutter mobile app development",
      "flutter app developers",
      "flutter application development",
      "enterprise flutter app development",
      "flutter development services",
      "flutter app development solutions",
    ],
    serviceType: "Flutter app development",
    intro: [
      "Flutter lets you build one app and release it on both iPhone and Android, with a polished interface that looks the same on every device. ClickMasters provides Flutter app development services for US startups, growing businesses and enterprise teams that want a single, well-built codebase instead of two separate apps.",
      "We help with new products, MVPs, customer-facing apps, internal business tools, and existing apps that need to move to Flutter. Every project starts with a fit check, because Flutter is an excellent choice for many apps but not for all of them.",
    ],
    overview: {
      heading: "How a production Flutter app is put together",
      paragraphs: [
        "Flutter builds the iOS and Android interfaces from a single widget tree in Dart, rendered by Flutter's own engine rather than by platform controls. That gives pixel-level consistency and smooth custom animation. It also means accessibility is your responsibility: semantic labels do not appear on a custom control by magic, and a layout that overflows at a large text size is a bug in both stores at once.",
        "The ios and android folders inside a Flutter project are real native apps. They hold permissions, icons, entitlements, build settings, and any platform channel that calls Swift or Kotlin. Teams that treat those folders as generated noise usually discover them during the first failed signing attempt. We treat them as product code, review changes to them, and keep them in CI from day one.",
        "Flutter mobile app development also changes how you manage dependencies. Every package from pub.dev needs a maintainer, recent releases, and support for the OS versions you target. An abandoned package eventually becomes native code you own, so we decide early whether to adopt, fork, or write the platform channel ourselves.",
      ],
    },
    problems: {
      heading: "Flutter problems we prevent or fix",
      items: [
        {
          title: "Builds that fail at signing time",
          body: "Ignoring the native shells leads to missing entitlements, mismatched bundle identifiers, and provisioning errors in the week of submission. We configure signing in CI before the first feature ships.",
        },
        {
          title: "Abandoned or incompatible packages",
          body: "A plugin that predates current Android embedding or the latest iOS requirements can block a release. We vet each package, record when it was checked, and replace risky ones early.",
        },
        {
          title: "Text and layout overflows",
          body: "Shared widgets mean one overflow is two store bugs. We run the main flows at large text sizes on a small iPhone and a modest Android phone before every release.",
        },
        {
          title: "Staging builds reaching production",
          body: "Flavors or dart-define configuration separate development, staging, and production endpoints, icons, and bundle IDs, and CI names the flavor so a person is not choosing it from memory.",
        },
        {
          title: "Upgrades that break everything",
          body: "Each Flutter release can touch the native folders. We pin the Flutter version in CI and treat upgrades as scheduled work with release notes and a regression pass.",
        },
      ],
    },
    features: {
      heading: "What our Flutter developers deliver",
      items: [
        {
          title: "Consistent app architecture",
          body: "One state management approach, usually Riverpod or Bloc, chosen at the start and applied everywhere, so no screen invents a second pattern.",
        },
        {
          title: "Custom UI and motion",
          body: "Branded interfaces, complex animation, and charts that take advantage of Flutter's rendering, with Material and Cupertino widgets where platform feel matters.",
        },
        {
          title: "Platform channels and native plugins",
          body: "Swift and Kotlin code behind small Dart APIs for hardware, SDKs, and OS features that no healthy package covers.",
        },
        {
          title: "Environments and flavors",
          body: "Separate configurations for development, staging, and production, each with its own endpoints, app icon, and identifier.",
        },
        {
          title: "Layered testing",
          body: "Unit and widget tests for logic and components, golden tests for visual regressions, and integration tests that walk the main task on both platforms.",
        },
        {
          title: "Accessibility and localization",
          body: "Semantics labels on custom controls, respect for system text scaling, and localized strings through Flutter's internationalization tooling.",
        },
        {
          title: "Store release and privacy paperwork",
          body: "App Store privacy labels and Google Play data safety forms that list every SDK in the binary, including analytics and crash reporting plugins.",
        },
        {
          title: "Add-to-app",
          body: "Flutter modules embedded in an existing native app, so new features can be shared without rewriting what already works.",
        },
      ],
    },
    process: {
      heading: "Our Flutter delivery process",
      steps: [
        {
          title: "Fit check and package audit",
          body: "We confirm Flutter suits the feature list and check every package the app will need for maintenance status and platform support.",
        },
        {
          title: "Design system in widgets",
          body: "Design tokens and core components are built first, with accessibility semantics and text scaling handled at the component level.",
        },
        {
          title: "Pinned toolchain and first builds",
          body: "The Flutter version is pinned in CI, flavors are configured, and signed iOS and Android builds go to TestFlight and the Play internal track.",
        },
        {
          title: "Feature development",
          body: "Shared features and any native channels are built together, with widget and integration tests running on every pull request.",
        },
        {
          title: "Device and release checks",
          body: "Main flows are tested on physical devices at large text sizes, then store listings and privacy declarations are completed for both stores.",
        },
        {
          title: "Upgrades and support",
          body: "Flutter and package upgrades are scheduled tasks, and renderer or device-specific issues are reproduced and fixed rather than worked around.",
        },
      ],
    },
    technologies: {
      heading: "Our Flutter stack",
      groups: [
        {
          label: "Core",
          items: [
            "Flutter SDK",
            "Dart",
            "Impeller",
            "Material 3",
            "Cupertino widgets",
          ],
        },
        {
          label: "State, data, and navigation",
          items: ["Riverpod", "Bloc", "go_router", "Dio", "Drift", "freezed"],
        },
        {
          label: "Backend and services",
          items: ["Firebase", "FlutterFire", "Node.js", "REST", "GraphQL"],
        },
        {
          label: "Delivery and quality",
          items: [
            "integration_test",
            "Codemagic",
            "GitHub Actions",
            "Fastlane",
            "FVM",
            "Crashlytics",
            "Sentry",
          ],
        },
      ],
    },
    useCases: {
      heading: "Products that suit Flutter",
      items: [
        {
          title: "Ecommerce and retail",
          body: "Brand-heavy shopping experiences where catalog, cart, and checkout should look identical on every phone.",
          href: "/industries/ecommerce-app-development",
        },
        {
          title: "Education",
          body: "Interactive lessons, quizzes, and progress views that benefit from rich custom UI and animation.",
          href: "/industries/education-app-development",
        },
        {
          title: "Food delivery",
          body: "Customer ordering apps with a consistent experience across a wide mix of devices.",
          href: "/industries/food-delivery-app-development",
        },
        {
          title: "MVPs",
          body: "Launching on both stores quickly with one team, while keeping the option to add native modules later.",
          href: "/solutions/mvp-development",
        },
      ],
    },
    // Rendered by LongformTemplate from longform-flutter-app-development.ts.
    faqs: flutterLongform.faqs.map((f) => ({ q: f.q, a: stripLinks(f.a) })),
    cta: {
      heading: "Build your app once for both stores",
      body: "Tell us about your product, your design ambitions, and any hardware or platform features it relies on. We will confirm whether Flutter fits and propose a plan for a first release.",
    },
    related: [
      "/services/mobile-app-development/cross-platform-app-development",
      "/services/mobile-app-development/react-native-app-development",
      "/services/app-design-engineering/mobile-app-design",
      "/services/app-design-engineering/backend-development",
      "/services/quality-testing/mobile-app-testing",
      "/solutions/mvp-development",
    ],
    guides: [
      "/cross-platform-flutter-rn",
      "/resources/flutter-vs-react-native",
      "/how-to-build-an-app/hybrid-app-development",
    ],
    legacy: ["/cross-platform-flutter-rn/flutter-mobile-app-development"],
  },

  // 6. React Native
  {
    section: "services",
    slug: "react-native-app-development",
    parentSlug: "mobile-app-development",
    navLabel: "React Native App Development",
    navBlurb: "TypeScript and React apps for iOS and Android",
    title: "React Native App Development Services | ClickMasters",
    description:
      "React Native app development services for US businesses: iOS and Android apps in TypeScript, with native modules, testing, store releases and maintenance.",
    og: {
      title: "React Native App Development Services | ClickMasters",
      description:
        "Ship one React Native app to iPhone and Android, built in TypeScript with real native components, native modules where needed, and a tested release process.",
      image: {
        url: "/assets/services/react-native/react-native-app-development-og.jpg",
        width: 1200,
        height: 630,
        alt: "Smartphone on a stand showing an app interface next to a monitor with code",
      },
    },
    h1: "React Native App Development Services for Growing Businesses",
    eyebrow: "React Native development services",
    primaryKeyword: "react native app development services",
    secondaryKeywords: [
      "react native app development company",
      "react native app development agency",
      "custom react native app development",
      "react native mobile app development",
      "react native app developers",
      "react native application development",
      "react native development services",
      "enterprise react native app development",
      "expo app development",
    ],
    serviceType: "React Native development",
    intro: [
      "React Native lets your business build one mobile app for both iPhone and Android, written in the same React and TypeScript that many web teams already use. ClickMasters provides React Native app development services for US startups, growing companies and enterprise teams. We build customer apps, MVPs, SaaS companion apps, marketplaces and internal tools that need to ship on both app stores.",
      "We start by checking whether React Native fits your product. Then we plan the architecture, write native code where the app needs it, and set up a release process you can rely on after launch.",
    ],
    overview: {
      heading: "What a React Native app really is",
      paragraphs: [
        "A React Native app is a native iOS app and a native Android app that render a tree of React components. The JavaScript runs on the Hermes engine, and components map to real UIKit and Android views. Screens built from standard controls feel at home on each phone. Screens that fight the platform with custom gestures on every row will feel custom on both, for better or worse.",
        "The New Architecture, with Fabric rendering and TurboModules, is what current React Native releases expect. Libraries that still depend on the legacy bridge need checking before you adopt them, and GitHub stars are not a compatibility test. We read the issue tracker for the OS versions you must support and try the library in a sample build first.",
        "Expo has become the default starting point for new projects. Development builds, config plugins, EAS Build, and EAS Update cover most needs, and you can still write custom native modules with the Expo Modules API. For apps with heavy native requirements or an existing native codebase, we use the bare workflow or brownfield integration instead.",
      ],
    },
    problems: {
      heading: "React Native problems we are called in to solve",
      items: [
        {
          title: "Libraries stuck on the old architecture",
          body: "Unmaintained packages block upgrades and New Architecture adoption. We replace, patch, or rewrite them as small native modules so the app can move forward.",
        },
        {
          title: "Lists that stutter on mid-range Android",
          body: "Lists that do not recycle well look fine in a simulator with ten items and fall apart with real data. We profile with production-sized datasets and use virtualized lists built for the job.",
        },
        {
          title: "Over-the-air updates that crash the app",
          body: "A JavaScript bundle that expects native code the installed binary lacks will crash on launch. We tie updates to runtime versions so a bundle never loads on an incompatible shell.",
        },
        {
          title: "Builds that only work on one machine",
          body: "Unpinned Node, CocoaPods, and Gradle versions make builds unreproducible. We document a clean-checkout setup and produce release builds only in CI.",
        },
        {
          title: "Upgrade debt",
          body: "Apps several React Native versions behind face blocked store updates and broken dependencies. We plan stepwise upgrades with native file diffs reviewed at each step.",
        },
      ],
    },
    features: {
      heading: "What our React Native team delivers",
      items: [
        {
          title: "TypeScript app architecture",
          body: "Typed navigation with Expo Router or React Navigation, server state with TanStack Query, and a lightweight store such as Zustand or Redux Toolkit where it is needed.",
        },
        {
          title: "Expo or bare workflow",
          body: "Expo development builds and config plugins for most products, and a bare setup when the app embeds heavy native SDKs or lives inside an existing native project.",
        },
        {
          title: "Native modules in Swift and Kotlin",
          body: "Small, typed modules built with the Expo Modules API or TurboModules: a typed function in, a result or an error out, never an entire vendor SDK dumped into JavaScript.",
        },
        {
          title: "Performance tuning",
          body: "Reanimated for animations off the JavaScript thread, efficient list rendering, image caching, and Hermes profiling on real devices.",
        },
        {
          title: "Over-the-air updates with guardrails",
          body: "EAS Update or a custom pipeline for JavaScript-only fixes, with runtime version checks and a rollback plan, used within Apple and Google policy.",
        },
        {
          title: "Shared code with your web app",
          body: "Common TypeScript types, validation schemas, and API clients shared between your React web app and the mobile app through a monorepo.",
        },
        {
          title: "New Architecture migration",
          body: "Moving older apps to Fabric and TurboModules, replacing incompatible libraries, and verifying behavior on both platforms.",
        },
      ],
    },
    process: {
      heading: "Our React Native delivery process",
      steps: [
        {
          title: "Library and architecture review",
          body: "We confirm the features suit React Native, choose Expo or bare, and check every key library for New Architecture support.",
        },
        {
          title: "Reproducible project setup",
          body: "Pinned Node and React Native versions, a documented clean-checkout command, and CI that builds an iOS archive and Android bundle from each commit.",
        },
        {
          title: "Core slice",
          body: "Sign-in, the main task, and any risky native module are built first and installed on real iPhones and Android phones.",
        },
        {
          title: "Feature sprints",
          body: "Jest and React Native Testing Library for components, plus end-to-end flows in Detox or Maestro on both platforms.",
        },
        {
          title: "Release and update policy",
          body: "Store submissions for both platforms, and a written rule for when over-the-air updates are allowed and which native versions they may target.",
        },
        {
          title: "Scheduled upgrades",
          body: "React Native and Expo upgrades are planned work, because they touch native files and need a full regression pass.",
        },
      ],
    },
    technologies: {
      heading: "Our React Native stack",
      groups: [
        {
          label: "Core",
          items: [
            "React Native",
            "TypeScript",
            "Hermes",
            "Expo",
            "Expo Router",
            "React Navigation",
          ],
        },
        {
          label: "UI and state",
          items: [
            "Reanimated",
            "Gesture Handler",
            "FlashList",
            "TanStack Query",
            "Zustand",
            "Redux Toolkit",
          ],
        },
        {
          label: "Native layer",
          items: [
            "Swift",
            "Kotlin",
            "Expo Modules API",
            "TurboModules",
            "CocoaPods",
            "Gradle",
          ],
        },
        {
          label: "Delivery and quality",
          items: [
            "EAS Build",
            "EAS Update",
            "Jest",
            "React Native Testing Library",
            "Detox",
            "Maestro",
            "Sentry",
          ],
        },
      ],
    },
    useCases: {
      heading: "Where React Native fits well",
      items: [
        {
          title: "SaaS companion apps",
          body: "Mobile versions of a React web product that can share types, validation, and API clients with the existing codebase.",
          href: "/solutions/saas-app-development",
        },
        {
          title: "Marketplaces",
          body: "Two-sided apps with search, chat, and payments where both platforms need the same features on the same day.",
          href: "/solutions/marketplace-app-development",
        },
        {
          title: "Social and community apps",
          body: "Feeds, profiles, and messaging built from standard platform views with fast iteration on product features.",
          href: "/industries/social-media-app-development",
        },
        {
          title: "On-demand services",
          body: "Customer apps for booking and tracking, paired with native modules for location and notifications.",
          href: "/solutions/on-demand-app-development",
        },
      ],
    },
    // Rendered by LongformTemplate from longform-react-native-app-development.ts.
    faqs: reactNativeLongform.faqs.map((f) => ({ q: f.q, a: stripLinks(f.a) })),
    cta: {
      heading: "Put your React skills on both app stores",
      body: "Tell us about your web stack, the app you want to build, and any native features it depends on. We will recommend Expo or bare, flag risky libraries, and outline a first release.",
    },
    related: [
      "/services/mobile-app-development/cross-platform-app-development",
      "/services/mobile-app-development/flutter-app-development",
      "/services/mobile-app-development/ios-app-development",
      "/services/mobile-app-development/android-app-development",
      "/services/app-lifecycle/app-modernization",
      "/services/app-design-engineering/api-development",
    ],
    guides: [
      "/cross-platform-flutter-rn",
      "/resources/flutter-vs-react-native",
      "/resources/app-development-process",
    ],
    legacy: ["/cross-platform-flutter-rn/react-native-apps"],
  },

  // 7. Custom
  {
    section: "services",
    slug: "custom-app-development",
    parentSlug: "mobile-app-development",
    navLabel: "Custom App Development",
    navBlurb: "Bespoke apps built around your workflows",
    title: "Custom Mobile App Development Services | ClickMasters",
    description:
      "Custom mobile app development for US businesses: iOS and Android apps built around your workflows and systems, with secure backends and full code ownership.",
    og: {
      title: "Custom Mobile App Development Services | ClickMasters",
      description:
        "Mobile apps built around how your business actually works: your workflows, your systems, your data, and code you fully own.",
      image: {
        url: "/assets/services/custom/custom-mobile-app-development-og.jpg",
        width: 1200,
        height: 630,
        alt: "Business professional reviewing data charts in a mobile app on a tablet",
      },
    },
    h1: "Custom Mobile App Development Services for Your Business",
    eyebrow: "Custom app development",
    primaryKeyword: "custom mobile app development",
    secondaryKeywords: [
      "custom mobile app development services",
      "custom mobile app development company",
      "custom app development company",
      "custom mobile app development agency",
      "custom mobile application development",
      "bespoke mobile app development",
      "business mobile app development",
      "enterprise mobile app development",
      "tailored mobile app solutions",
    ],
    serviceType: "Custom mobile application development",
    intro: [
      "When off-the-shelf software forces your team to work around it, a custom mobile app can work the way your business does. ClickMasters provides custom mobile app development for US startups, growing companies and enterprises, with tailored mobile app solutions built around your specific workflows, customers and existing systems.",
      "Every project starts by checking whether custom development is the right investment. You own the code, the infrastructure and the store listings.",
    ],
    overview: {
      heading: "When custom is the right call, and when it is not",
      paragraphs: [
        "Buying software is usually faster and cheaper when your process matches what the product assumes. Custom development earns its cost when it does not: when staff work around the tool, when data is retyped between systems, when an approval chain or pricing rule cannot be expressed in someone else's settings screen, or when the app itself is the product you sell. We start every engagement with an honest build-versus-buy conversation.",
        "A custom app gives you control of four things a template cannot. The data model matches your business, not a generic schema. Integrations connect directly to your CRM, ERP, or scheduling system instead of passing through a third-party sync tool. The roadmap is yours, so a feature is not waiting on another company's priorities. And the intellectual property, including source code and infrastructure, belongs to you.",
        "Regulated work needs particular care. For apps handling health, payment, or financial data, we design the architecture to support your compliance program for regimes such as HIPAA, PCI DSS, or SOC 2: encryption in transit and at rest, audit logging, least-privilege access, and keeping regulated data off the device where possible. Your compliance and legal teams remain the authority on what the regime requires of your organization.",
      ],
    },
    problems: {
      heading: "Signs it is time for a custom app",
      items: [
        {
          title: "You have outgrown a no-code builder",
          body: "Performance limits, missing offline support, or logic that cannot be expressed visually are common reasons teams move to code. We can rebuild while preserving your existing data.",
        },
        {
          title: "Staff work around your SaaS tools",
          body: "Spreadsheets, side channels, and manual steps appear when software forces a process that does not match reality. A custom app models the process you actually run.",
        },
        {
          title: "Systems that do not talk to each other",
          body: "When orders, inventory, or customer records are retyped between platforms, errors creep in. Direct integrations remove the double entry.",
        },
        {
          title: "A white-label app that looks like everyone else's",
          body: "Template apps make it hard to differentiate and often limit what you can change. Custom design and features let the app reflect your brand and your service.",
        },
        {
          title: "Your data is locked in a vendor",
          body: "Export limits and proprietary formats make it hard to leave or to analyze your own information. A custom build keeps the data in infrastructure you control.",
        },
      ],
    },
    features: {
      heading: "What our custom app development includes",
      items: [
        {
          title: "Build-versus-buy assessment",
          body: "A short engagement that maps your workflows against available products and tells you plainly whether custom development is justified.",
        },
        {
          title: "Domain and workflow modeling",
          body: "Roles, permissions, approval steps, and business rules captured in a data model your app, admin tools, and reports all share.",
        },
        {
          title: "System integrations",
          body: "Connections to platforms such as Salesforce, HubSpot, NetSuite, Shopify, Stripe, and Twilio, or to your own internal APIs, with retry and reconciliation handling.",
        },
        {
          title: "Admin and back-office tools",
          body: "Web dashboards in React or Next.js for staff to manage content, users, orders, and support cases alongside the mobile app.",
        },
        {
          title: "Security by design",
          body: "Authentication with OAuth 2.0 and OpenID Connect, role-based access, encrypted storage, audit trails, and architecture that supports your compliance requirements.",
        },
        {
          title: "Scalable backend",
          body: "Node.js services, PostgreSQL, and managed cloud infrastructure sized for today's load with a clear path to grow.",
        },
        {
          title: "Full ownership and handover",
          body: "Source code, infrastructure as code, documentation, and credentials transferred to your organization, so you are never dependent on us to operate the app.",
        },
      ],
    },
    process: {
      heading: "How we deliver a custom app",
      steps: [
        {
          title: "Workflow discovery",
          body: "We interview the people who do the work today, document the exceptions they handle, and identify the systems the app must connect to.",
        },
        {
          title: "Solution architecture",
          body: "We choose platforms, define the data model and integration approach, and write down security and compliance assumptions for your review.",
        },
        {
          title: "Design and prototype",
          body: "Prototypes are tested with real users from each role, including staff and administrators, before engineering begins.",
        },
        {
          title: "Incremental build",
          body: "The highest-value workflow ships first, end to end, including its integration, so the business sees working software early.",
        },
        {
          title: "User acceptance and launch",
          body: "Your team tests against real scenarios, we fix what they find, and we roll out to a pilot group before the full organization or public launch.",
        },
        {
          title: "Handover and support",
          body: "Documentation, training for your administrators, and either ongoing support from us or a structured transfer to your in-house team.",
        },
      ],
    },
    technologies: {
      heading: "Technologies behind our custom apps",
      groups: [
        {
          label: "Mobile clients",
          items: ["Swift", "Kotlin", "Flutter", "React Native"],
        },
        {
          label: "Web and admin",
          items: ["React", "Next.js", "TypeScript"],
        },
        {
          label: "Backend and data",
          items: [
            "Node.js",
            "NestJS",
            "PostgreSQL",
            "Redis",
            "Firebase",
            "GraphQL",
          ],
        },
        {
          label: "Cloud and security",
          items: [
            "AWS",
            "Google Cloud",
            "Docker",
            "Terraform",
            "OAuth 2.0",
            "OpenID Connect",
          ],
        },
      ],
    },
    useCases: {
      heading: "Where custom apps make the biggest difference",
      items: [
        {
          title: "Healthcare",
          body: "Patient, clinician, and care-team apps that connect to existing clinical systems with careful handling of protected health information.",
          href: "/industries/healthcare-app-development",
        },
        {
          title: "Logistics",
          body: "Dispatch, driver, and warehouse apps built around your routes, proof-of-delivery rules, and transport management system.",
          href: "/industries/logistics-app-development",
        },
        {
          title: "Real estate",
          body: "Listing, showing, and property management tools tied to your own data sources and agent workflows.",
          href: "/industries/real-estate-app-development",
        },
        {
          title: "Enterprise operations",
          body: "Internal apps for field teams and managers that integrate with ERP, HR, and identity systems.",
          href: "/solutions/enterprise-app-development",
        },
        {
          title: "AI-powered features",
          body: "Custom apps that add search, summarization, or recommendations on top of your own data.",
          href: "/solutions/ai-mobile-app-development",
        },
      ],
    },
    // Rendered by LongformTemplate from longform-custom-app-development.ts.
    faqs: customLongform.faqs.map((f) => ({ q: f.q, a: stripLinks(f.a) })),
    cta: {
      heading: "Find out if a custom app is worth it",
      body: "Walk us through the workflow you want to improve and the systems involved. We will give you an honest view on build versus buy and, if custom fits, a plan for the first release.",
    },
    related: [
      "/solutions/business-app-development",
      "/solutions/enterprise-app-development",
      "/services/app-design-engineering/api-development",
      "/services/app-design-engineering/backend-development",
      "/solutions/mvp-development",
      "/services/mobile-app-development",
    ],
    guides: [
      "/how-to-build-an-app/build-an-app-for-my-business",
      "/cost-pricing",
      "/resources/app-development-process",
      "/how-to-build-an-app",
    ],
  },
];
