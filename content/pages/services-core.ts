import type { LandingPage } from "./types";

export const servicesCore: LandingPage[] = [
  // 1. Umbrella service page
  {
    section: "services",
    slug: "mobile-app-development",
    navLabel: "Mobile App Development",
    navBlurb: "End-to-end iOS, Android, and cross-platform builds",
    title: "Mobile App Development Services | ClickMasters",
    description:
      "Mobile app development services for iOS, Android, Flutter, and React Native: discovery, design, engineering, QA, store release, and long-term support.",
    h1: "Mobile app development services, from first sketch to store release",
    eyebrow: "Mobile app development services",
    primaryKeyword: "mobile app development services",
    secondaryKeywords: [
      "mobile app developers",
      "iphone and android app development",
      "end-to-end app development",
      "app development services for business",
      "mobile application developers usa",
    ],
    serviceType: "Mobile application development",
    intro: [
      "ClickMasters provides mobile app development services for US businesses that need a working product on iPhone, Android, or both. We take an idea or an existing roadmap through discovery, product design, engineering, testing, and App Store and Google Play release, then stay on to support what shipped.",
      "We are a remote-first team, so the work runs on written plans, shared repositories, and frequent builds you can install on your own phone. You judge progress by using the app on TestFlight and the Play internal track, not by reading status slides.",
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
          href: "/services/mobile-app-design",
        },
        {
          title: "Backend development",
          body: "APIs, databases, and cloud infrastructure designed for the way mobile clients actually behave.",
          href: "/services/backend-development",
        },
        {
          title: "Mobile app testing",
          body: "Test strategy, automation, and device coverage for an app we build or one your team already ships.",
          href: "/services/mobile-app-testing",
        },
        {
          title: "App maintenance",
          body: "Ongoing OS compatibility, dependency upgrades, monitoring, and small feature work after launch.",
          href: "/services/app-maintenance",
        },
        {
          title: "App modernization",
          body: "Incremental upgrades for aging codebases, from Objective-C and Java to Swift, Kotlin, or a shared stack.",
          href: "/services/app-modernization",
        },
      ],
    },
    faqs: [
      {
        q: "What is included in your mobile app development services?",
        a: "A full engagement covers discovery, UX and UI design, client and backend engineering, testing, store submission, and post-launch support. You can also engage us for a single phase, such as design or a technical audit, and bring the rest in-house.",
      },
      {
        q: "Should we build native apps or one cross-platform app?",
        a: "It depends on what the app does. If it leans heavily on platform features like HealthKit, background location, or custom hardware, native usually wins. If both phones perform the same job with a shared design, Flutter or React Native can save real effort, and we will put that recommendation in writing during discovery.",
      },
      {
        q: "How much does it cost to develop a mobile app?",
        a: "Cost follows scope: the number of flows, user roles, integrations, and platforms, plus how complete the design is when engineering starts. We give a written estimate after discovery, and our cost guide explains the main drivers so you can compare quotes on equal terms.",
      },
      {
        q: "How long does a typical app project take?",
        a: "Timelines depend on scope and on how quickly decisions and integrations become available. We plan around milestones rather than a single deadline: a working slice first, then the remaining first-release flows, then store submission with a buffer for review feedback.",
      },
      {
        q: "Do we own the source code and store accounts?",
        a: "Yes. Code lives in a repository under your organization, and we recommend that your company enrolls in the Apple Developer Program and Google Play Console so the listings and signing keys belong to you. Our team is added as members with the access the work requires.",
      },
      {
        q: "Can you work alongside our existing developers?",
        a: "Yes. We often own the mobile client while an internal team owns the backend, or the reverse. We agree on API contracts, branching, and review rules early so the two teams are not stepping on each other.",
      },
      {
        q: "How can I find full-service digital agencies that handle UI/UX design and coding?",
        a: "Look for agencies providing business analysis, UI/UX design, wireframing, prototyping, mobile development, backend integration, testing, and deployment. One coordinated team can improve project communication, design consistency, and delivery efficiency.",
      },
      {
        q: "What is the typical timeline for an app development project managed by a professional studio?",
        a: "A basic app may take about 2–3 months, a medium-complexity app 3–6 months, and an advanced enterprise app 6–12 months or longer. Timelines depend on requirements, integrations, design, testing, approvals, and team availability.",
      },
      {
        q: "What App Store submission services do mobile development companies provide?",
        a: "Services may include app packaging, code signing, metadata, screenshots, privacy disclosures, testing, and submission to the Apple App Store and Google Play. Providers may also help respond to review feedback, resolve publishing issues, and manage updates.",
      },
    ],
    cta: {
      heading: "Plan your app with a team that ships it",
      body: "Tell us who the app is for, what it must do first, and which systems it has to talk to. We will reply with questions, a suggested approach, and the next step toward an estimate.",
    },
    related: [
      "/services/ios-app-development",
      "/services/android-app-development",
      "/services/cross-platform-app-development",
      "/services/flutter-app-development",
      "/services/react-native-app-development",
      "/services/custom-app-development",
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
    navLabel: "iOS App Development",
    navBlurb: "Native Swift and SwiftUI apps for Apple devices",
    title: "iOS App Development Company | ClickMasters",
    description:
      "ClickMasters is an iOS app development company building native Swift and SwiftUI apps for iPhone, iPad, and Apple Watch, from design to App Store launch.",
    h1: "iOS app development company for native iPhone and iPad apps",
    eyebrow: "iOS development services",
    primaryKeyword: "ios app development company",
    secondaryKeywords: [
      "iphone app development",
      "swiftui development",
      "ipad app development",
      "apple watch app development",
      "ios app developers",
    ],
    serviceType: "iOS app development",
    intro: [
      "ClickMasters is an iOS app development company that builds native apps for iPhone, iPad, and Apple Watch in Swift. We design to Apple's Human Interface Guidelines, build with SwiftUI and UIKit, and handle the App Store Connect work that turns a finished binary into a live listing.",
      "A native iOS build makes sense when the product leans on Apple frameworks, when most of your customers carry iPhones, or when the experience has to feel as considered as Apple's own apps. If Android must launch in the same season, we will tell you plainly whether a shared codebase would serve you better.",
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
    faqs: [
      {
        q: "Why hire an iOS app development company instead of going cross-platform?",
        a: "Native Swift gives you same-day access to new Apple APIs, the most predictable behavior with system features, and the smallest gap between your app and Apple's design language. If the product does not depend on those advantages and must launch on Android too, we will recommend a shared codebase instead.",
      },
      {
        q: "Do you build with SwiftUI or UIKit?",
        a: "SwiftUI is our default for new screens. We still use UIKit where a mature control, complex text input, or a third-party SDK needs it, and we are comfortable maintaining mixed apps. We rewrite a working UIKit screen only when its behavior is changing.",
      },
      {
        q: "Can you help us get through App Store review?",
        a: "Yes. We prepare the metadata, screenshots, privacy nutrition label, privacy manifest, and reviewer notes with a working demo account. If Apple sends a build back, we address the guideline cited and resubmit.",
      },
      {
        q: "Do you build iPad and Apple Watch apps as well?",
        a: "Yes, when they serve users. iPad apps get adaptive layouts designed for the larger canvas, and watchOS companions focus on glanceable information and quick actions rather than shrinking the phone app.",
      },
      {
        q: "Who should own the Apple Developer account?",
        a: "Your company should. Enrolling as an organization keeps the listing, the signing certificates, and the revenue under your legal entity. We join as team members with the roles the work requires.",
      },
      {
        q: "Can you take over an existing iOS app?",
        a: "Yes. We start with a code and build audit covering dependencies, crash data, test coverage, and how releases are produced, then propose a stabilization plan before adding new features.",
      },
    ],
    cta: {
      heading: "Talk to our iOS team",
      body: "Share the flows your app needs, the Apple frameworks you expect to use, and the date you want a TestFlight build in hand. We will come back with questions and a proposed plan.",
    },
    related: [
      "/services/android-app-development",
      "/services/cross-platform-app-development",
      "/services/mobile-app-design",
      "/services/mobile-app-testing",
      "/services/app-modernization",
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
    navLabel: "Android App Development",
    navBlurb: "Native Kotlin and Jetpack Compose apps",
    title: "Android App Development Company | ClickMasters",
    description:
      "ClickMasters is an Android app development company building native Kotlin and Jetpack Compose apps for phones, tablets, foldables, and Google Play.",
    h1: "Android app development company for Kotlin and Jetpack Compose apps",
    eyebrow: "Android development services",
    primaryKeyword: "android app development company",
    secondaryKeywords: [
      "jetpack compose development",
      "android app developers",
      "google play app development",
      "android tablet app development",
    ],
    serviceType: "Android app development",
    intro: [
      "ClickMasters is an Android app development company that builds native apps in Kotlin with Jetpack Compose. We design for Material 3, engineer for the wide range of devices your customers actually own, and manage the Google Play Console work from internal testing to staged production rollout.",
      "Android is the right first platform when your audience skews toward it, when the app needs deep system integration such as reliable background work or managed enterprise devices, or when you need hardware that only Android supports well, like rugged scanners and kiosks.",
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
    faqs: [
      {
        q: "Why choose a dedicated Android app development company over a cross-platform build?",
        a: "Native Kotlin gives you direct access to background execution, system integrations, and device hardware, and it avoids waiting on a plugin when Google changes an API. If your app does not need that depth and must ship on iOS too, we will discuss Flutter or React Native openly.",
      },
      {
        q: "Do you use Jetpack Compose or XML layouts?",
        a: "Compose is our default for new UI. Existing XML screens can stay in place because the two interoperate, and we convert a screen when its behavior is changing rather than rewriting everything at once.",
      },
      {
        q: "How do you keep up with Google Play target SDK requirements?",
        a: "We track Google's published schedule and plan the upgrade work ahead of the deadline, including behavior changes in the new SDK level. Missing it can block updates, so we treat it as scheduled maintenance, not an emergency.",
      },
      {
        q: "How do you test across so many Android devices?",
        a: "We combine automated tests in CI, runs on Firebase Test Lab, and manual checks on physical phones at different price points. After launch, Android vitals and crash reporting show which specific models need fixes.",
      },
      {
        q: "Can you build for tablets, foldables, Wear OS, or Android TV?",
        a: "Yes. Compose supports adaptive layouts for large and folding screens, and we build Wear OS and Android TV apps with the input and navigation patterns those devices require.",
      },
      {
        q: "Can you take over an older Java Android app?",
        a: "Yes. We audit the build, dependencies, and crash data first, bring the project up to a supported target SDK, and then migrate to Kotlin and Compose incrementally while keeping releases flowing.",
      },
    ],
    cta: {
      heading: "Start your Android app",
      body: "Send us your target users, the devices they carry, and the features that matter most. We will reply with questions and a suggested plan for a first Play Store release.",
    },
    related: [
      "/services/ios-app-development",
      "/services/cross-platform-app-development",
      "/services/backend-development",
      "/services/mobile-app-testing",
      "/services/app-maintenance",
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
    navLabel: "Cross-Platform Development",
    navBlurb: "Flutter, React Native, or Kotlin Multiplatform",
    title: "Cross-Platform App Development Services | ClickMasters",
    description:
      "Cross-platform app development with Flutter, React Native, or Kotlin Multiplatform, starting with an honest call on whether shared code fits your app.",
    h1: "Cross-platform app development, chosen for the right reasons",
    eyebrow: "Cross-platform development services",
    primaryKeyword: "cross platform app development",
    secondaryKeywords: [
      "cross platform mobile app development",
      "multiplatform app development",
      "one codebase ios and android",
      "kotlin multiplatform development",
      "cross platform app developers",
    ],
    serviceType: "Cross-platform app development",
    intro: [
      "Cross platform app development lets one team ship a single product to iOS and Android from a shared codebase. ClickMasters builds with Flutter, React Native, and Kotlin Multiplatform, and every engagement starts with the same question: how much of this app can honestly be shared?",
      "The answer is different for every product. A booking app with standard screens might share nearly everything. An app built around Bluetooth hardware or background location might share business logic and very little UI. We help you decide before the architecture locks in, because changing course later is expensive.",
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
    faqs: [
      {
        q: "Is cross platform app development cheaper than building two native apps?",
        a: "Often, for apps whose features are mostly standard screens and shared logic, because those parts are implemented once. It saves much less when the product is mostly platform integration, and store and release work does not shrink at all. Our cost guide covers the drivers, and we break an estimate into shared and native modules so you can see where the savings come from.",
      },
      {
        q: "Should we choose Flutter or React Native?",
        a: "Flutter suits products with a distinctive custom design and teams happy to work in Dart. React Native suits teams that already write React and TypeScript and want native platform views. Our Flutter vs React Native comparison goes deeper, and we will make a specific recommendation once we see your feature list.",
      },
      {
        q: "When is Kotlin Multiplatform the better choice?",
        a: "When you want fully native interfaces on both platforms but one source of truth for business logic, networking, and data rules. It fits teams with existing Swift and Kotlin skills. It is not a way to avoid building two UIs.",
      },
      {
        q: "Will a cross-platform app feel native to users?",
        a: "It can, if the design respects each platform's navigation, gestures, and system controls and the team tests on real devices. Users notice poor list performance and broken back behavior far more than they notice which framework is underneath.",
      },
      {
        q: "Can we add shared code to our existing native apps?",
        a: "Yes. Flutter add-to-app and React Native brownfield integration let you build new features once and embed them in existing iOS and Android apps. Kotlin Multiplatform can be introduced one shared rule at a time.",
      },
      {
        q: "Do we still need iOS and Android expertise?",
        a: "Yes. Every cross-platform app contains real Xcode and Gradle projects, and someone has to own signing, permissions, native modules, and OS upgrades. Our team includes that native depth so the shared codebase is not left stranded at the edges.",
      },
      {
        q: "What is the difference between native and cross-platform app development?",
        a: "Native development builds separate applications for iOS and Android using platform-specific technologies, while cross-platform development uses frameworks such as Flutter and React Native to share code across platforms. Native development offers platform-specific optimization, while cross-platform development can reduce duplicated work, time, and cost.",
      },
      {
        q: "What mobile development companies can build apps using Flutter or React Native?",
        a: "Cross-platform development companies use Flutter or React Native to build iOS and Android apps with shared code. Flutter uses Dart, while React Native commonly uses JavaScript or TypeScript. Review framework experience, performance optimization, UI quality, and API integration skills.",
      },
    ],
    cta: {
      heading: "Find out how much of your app can be shared",
      body: "Send us your feature list and target launch window. We will mark what can be shared, what should stay native, and which framework we would recommend, and explain why.",
    },
    related: [
      "/services/flutter-app-development",
      "/services/react-native-app-development",
      "/services/ios-app-development",
      "/services/android-app-development",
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
    navLabel: "Flutter App Development",
    navBlurb: "One Dart codebase for iOS and Android",
    title: "Flutter App Development Company | ClickMasters",
    description:
      "ClickMasters is a Flutter app development company building iOS and Android apps from one Dart codebase, with native code where the product needs it.",
    h1: "Flutter app development company for one codebase on iOS and Android",
    eyebrow: "Flutter development services",
    primaryKeyword: "flutter app development company",
    secondaryKeywords: [
      "flutter app development services",
      "flutter mobile app development",
      "flutter developers",
      "dart app development",
      "flutter ios and android app",
    ],
    serviceType: "Flutter app development",
    intro: [
      "ClickMasters is a Flutter app development company for products where one design should land on both phones. We write the interface and business logic once in Dart, then do the native work Flutter cannot do for you: permissions, entitlements, platform channels, signing, and store submission.",
      "Flutter is a strong fit when your brand has a distinctive visual style, when both apps do the same job, and when you would rather maintain one application team than two. We will also tell you when it is not the right fit, such as when the product is mostly deep platform integration.",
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
    faqs: [
      {
        q: "Is Flutter ready for production apps?",
        a: "Yes. Flutter compiles to native ARM code and ships through the App Store and Google Play like any other app. Production readiness depends more on engineering discipline, such as pinned versions, vetted packages, and real device testing, than on the framework itself.",
      },
      {
        q: "Will a Flutter app look and feel native?",
        a: "Flutter draws its own widgets, so it looks the same on both platforms unless you choose otherwise. We use Cupertino and Material components where platform feel matters, such as navigation and pickers, and keep custom styling for brand surfaces.",
      },
      {
        q: "What if the plugin we need does not exist or is not maintained?",
        a: "We write a platform channel in Swift and Kotlin with a small Dart API, or fork a package if it is close to what we need. Either way, it becomes code your team owns, so we decide that early rather than in the week of submission.",
      },
      {
        q: "How do you handle Flutter upgrades?",
        a: "We pin the Flutter version in CI and upgrade deliberately, reading release notes and running the full test suite. Upgrades can change files in the native folders, so they are treated as reviewed work, not a background refresh.",
      },
      {
        q: "Do Flutter apps pass App Store and Google Play review?",
        a: "Yes, because reviewers see a normal native binary. The same rules still apply: complete privacy declarations listing every SDK, clear permission explanations, and a working demo account for the reviewer.",
      },
      {
        q: "Can you add Flutter to our existing native app?",
        a: "Yes, using Flutter's add-to-app support. New features are built once as a Flutter module and embedded in both apps, which lets you adopt shared code gradually.",
      },
    ],
    cta: {
      heading: "Build your app once for both stores",
      body: "Tell us about your product, your design ambitions, and any hardware or platform features it relies on. We will confirm whether Flutter fits and propose a plan for a first release.",
    },
    related: [
      "/services/cross-platform-app-development",
      "/services/react-native-app-development",
      "/services/mobile-app-design",
      "/services/backend-development",
      "/services/mobile-app-testing",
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
    navLabel: "React Native App Development",
    navBlurb: "TypeScript and React apps for iOS and Android",
    title: "React Native App Development Company | ClickMasters",
    description:
      "ClickMasters is a React Native app development company building TypeScript apps with Expo, the New Architecture, and native modules where needed.",
    h1: "React Native app development company for teams that think in React",
    eyebrow: "React Native development services",
    primaryKeyword: "react native app development company",
    secondaryKeywords: [
      "react native app development services",
      "react native developers",
      "expo app development",
      "react native apps",
      "typescript mobile app development",
    ],
    serviceType: "React Native development",
    intro: [
      "ClickMasters is a React Native app development company that builds iOS and Android apps in TypeScript, plus the native Swift and Kotlin code those apps inevitably need. We work with Expo or the bare workflow, on the New Architecture, with release pipelines that produce both store builds from the same commit.",
      "React Native is a natural choice when your company already ships React on the web, when the app should use real platform views, and when shared types and validation between web and mobile would save your team time. It is a weak choice if nobody is willing to open Xcode when a dependency breaks, which is why native skills are part of every React Native team we staff.",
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
    faqs: [
      {
        q: "Why choose React Native if we already have a React web team?",
        a: "Your developers already know the component model, hooks, and TypeScript, and you can share types, validation, and API clients between web and mobile. You will still need native expertise for builds, signing, and modules, which is where an experienced React Native app development company adds the most value.",
      },
      {
        q: "Should we use Expo?",
        a: "For most new apps, yes. Expo development builds and config plugins support custom native code, and EAS handles builds and updates. We choose the bare workflow when the app embeds unusual native SDKs or is being added to an existing native project.",
      },
      {
        q: "What is the New Architecture and do we need it?",
        a: "It is React Native's current rendering and native module system, built on Fabric and TurboModules, and recent releases are designed around it. New apps should use it from the start, and older apps should plan a migration because libraries are moving away from the legacy bridge.",
      },
      {
        q: "Can over-the-air updates replace store releases?",
        a: "Only for JavaScript and asset changes. Native code, new permissions, and new entitlements still require a store build, and updates should stay within Apple and Google policies. We version the native shell so an update never loads on a binary that cannot run it.",
      },
      {
        q: "Is React Native fast enough for our app?",
        a: "For most business and consumer apps, yes, provided lists, images, and animations are built carefully and tested on mid-range Android devices. Apps centered on heavy real-time graphics may be better served by native code for those screens.",
      },
      {
        q: "Can you upgrade an old React Native app?",
        a: "Yes. We audit dependencies, plan the upgrade in steps, review native file changes at each step, and replace libraries that will not support the New Architecture.",
      },
    ],
    cta: {
      heading: "Put your React skills on both app stores",
      body: "Tell us about your web stack, the app you want to build, and any native features it depends on. We will recommend Expo or bare, flag risky libraries, and outline a first release.",
    },
    related: [
      "/services/cross-platform-app-development",
      "/services/flutter-app-development",
      "/services/ios-app-development",
      "/services/android-app-development",
      "/services/app-modernization",
      "/services/api-development",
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
    navLabel: "Custom App Development",
    navBlurb: "Bespoke apps built around your workflows",
    title: "Custom App Development Company | ClickMasters",
    description:
      "ClickMasters is a custom app development company building bespoke mobile apps around your workflows, data, and integrations, with full code ownership.",
    h1: "Custom app development company for products that do not fit a template",
    eyebrow: "Custom app development",
    primaryKeyword: "custom app development company",
    secondaryKeywords: [
      "custom mobile app development",
      "bespoke app development",
      "custom software app development",
      "custom app developers",
      "tailor-made mobile apps",
    ],
    serviceType: "Custom mobile application development",
    intro: [
      "ClickMasters is a custom app development company for organizations whose needs have outgrown off-the-shelf software, no-code builders, and white-label templates. We design and build mobile apps around your workflows, your data model, and the systems you already run, and you own every line of the result.",
      "Custom does not mean starting from zero on everything. We use proven frameworks, managed cloud services, and well-maintained libraries for the commodity parts, and spend the engineering effort where your process is genuinely different from everyone else's.",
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
    faqs: [
      {
        q: "When does it make sense to hire a custom app development company instead of buying software?",
        a: "When your process, data, or integrations do not fit what existing products assume, or when the app is itself the product you offer customers. If an off-the-shelf tool covers most of your needs, buying it is usually the better decision, and we will tell you so during the assessment.",
      },
      {
        q: "Who owns the code and intellectual property?",
        a: "You do. Our agreements assign the source code and related IP to your organization, and the repository, cloud accounts, and store listings are set up under your ownership from the start.",
      },
      {
        q: "Can a custom app integrate with our existing systems?",
        a: "Yes. Most custom projects exist precisely to connect a mobile experience to a CRM, ERP, payment provider, or internal database. We review the available APIs early, because integration access and data quality often shape the plan more than the screens do.",
      },
      {
        q: "How do you handle HIPAA or PCI requirements?",
        a: "We design the app and backend to support your compliance program, with encryption, access controls, audit logging, and careful choices about which data reaches the device. Compliance responsibilities ultimately sit with your organization, so we work alongside your compliance or legal advisors on the specific controls required.",
      },
      {
        q: "How is a custom app priced?",
        a: "Pricing depends on the number of workflows, user roles, integrations, and platforms involved. We provide a written estimate after discovery, and our cost guide explains the factors that move the number most.",
      },
      {
        q: "Can we start small and expand later?",
        a: "Yes, and we usually recommend it. Shipping one high-value workflow first proves the integrations and gets real feedback, and the architecture is designed so later modules can be added without rework.",
      },
      {
        q: "How do I find top software companies building custom mobile applications?",
        a: "Evaluate software companies' portfolios, technology stacks, industry experience, and client reviews. Prioritize companies offering tailored iOS, Android, Flutter, and React Native solutions with scalable architecture and reliable technical support.",
      },
      {
        q: "How can I find a company to develop a custom mobile app for my business?",
        a: "Review portfolios, technical expertise, client testimonials, and industry experience. Choose a provider offering iOS and Android development, UI/UX design, backend integration, and maintenance. The partner should understand your requirements and build a secure, scalable application.",
      },
    ],
    cta: {
      heading: "Find out if a custom app is worth it",
      body: "Walk us through the workflow you want to improve and the systems involved. We will give you an honest view on build versus buy and, if custom fits, a plan for the first release.",
    },
    related: [
      "/solutions/business-app-development",
      "/solutions/enterprise-app-development",
      "/services/api-development",
      "/services/backend-development",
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
