import type { LandingPage } from "./types";

export const hirePages: LandingPage[] = [
  // 1. Mobile app developers (hub-level hiring page)
  {
    section: "hire-developers",
    slug: "mobile-app-developers",
    navLabel: "Mobile App Developers",
    navBlurb: "Native and cross-platform engineers for your roadmap",
    title: "Hire Mobile App Developers | ClickMasters",
    description:
      "Hire mobile app developers for iOS, Android, Flutter or React Native. Remote engineers who work in your repos and tools, with full code and IP ownership.",
    h1: "Hire mobile app developers who ship to the stores",
    eyebrow: "Hire mobile developers",
    primaryKeyword: "hire mobile app developers",
    secondaryKeywords: [
      "remote mobile app developers",
      "hire app developers for a startup",
      "mobile developers for hire",
      "outsourced mobile engineers",
    ],
    serviceType: "Mobile app developer staffing",
    intro: [
      "When you hire mobile app developers through ClickMasters, you get engineers who have taken apps through App Store review and Google Play release, not just built screens in a simulator. They work in your repository, attend your standups, and follow your branching and review rules from the first week.",
      "We start by asking what the app needs next: a new feature set, a platform you do not cover yet, a backlog of crashes, or a release date that your current team cannot hit alone. The answer decides whether you need a native iOS or Android specialist, a cross-platform engineer, or a small group with QA attached.",
    ],
    overview: {
      heading: "Matching the developer to the app you actually have",
      paragraphs: [
        "A mobile codebase carries decisions that a new hire has to respect: the state management pattern, the networking layer, how builds are signed, and which OS versions are still supported. We look at those before proposing anyone. A developer who is strong in SwiftUI but has never touched a large UIKit app is a poor match for a five-year-old banking app, even if the resume looks right.",
        "You interview the candidates we propose. You can ask for a live code walkthrough, a short paid trial task, or a technical conversation with your lead. If the fit is wrong, we say so early and propose someone else rather than letting a mismatch drag on.",
        "Engagements can be a single developer under your management, several developers working alongside your team, or a full dedicated team with its own lead. Rates depend on seniority, engagement length and scope, and we quote them after a scoping call rather than from a rate card.",
      ],
    },
    problems: {
      heading: "Why companies come to us for mobile developers",
      items: [
        {
          title: "Local hiring is slow and expensive",
          body: "Senior mobile engineers are hard to recruit in most US markets, and a vacant seat stalls the roadmap for months while interviews drag on.",
        },
        {
          title: "One platform is falling behind",
          body: "The iOS app gets every feature first and the Android version trails by a release or two, or the reverse. Users notice, and reviews say so.",
        },
        {
          title: "Generalists are stretched across the stack",
          body: "Web developers maintaining the app part-time tend to avoid native modules, store compliance work, and performance profiling, so those problems pile up.",
        },
        {
          title: "Release quality keeps slipping",
          body: "Crash rates climb, store reviews mention freezes, and nobody on the team has time to dig into crash reports, memory issues, or slow startup.",
        },
        {
          title: "A deadline is fixed but headcount is not",
          body: "A launch, a partner integration, or an OS deadline is coming, and the current team cannot absorb the extra work without dropping something else.",
        },
      ],
    },
    features: {
      heading: "What you get when you hire through ClickMasters",
      items: [
        {
          title: "Full code and IP ownership",
          body: "Everything the developer writes for you is assigned to your company under the contract. Code lives in your repositories from day one.",
        },
        {
          title: "NDA before any detail is shared",
          body: "We sign your NDA or ours before the scoping call goes into specifics about your product, users, or architecture.",
        },
        {
          title: "Work inside your tools",
          body: "Developers use your GitHub or GitLab, your Jira or Linear board, and your Slack or Teams channels. No parallel tracking system to reconcile.",
        },
        {
          title: "Agreed working-hour overlap",
          body: "The hours that overlap with your US team are agreed during onboarding, so standups, reviews, and urgent fixes have a predictable window.",
        },
        {
          title: "Regular progress reporting",
          body: "You get a reporting cadence that suits you, from a weekly written summary to sprint demos, on top of the visibility your own tools already give.",
        },
        {
          title: "Replacement if the fit is wrong",
          body: "If a developer is not working out, the replacement process and notice terms are discussed in the contract before the engagement starts.",
        },
        {
          title: "Store release experience",
          body: "Developers handle signing, provisioning, privacy declarations, and review feedback, not just feature code.",
        },
      ],
    },
    process: {
      heading: "How hiring a mobile developer works",
      steps: [
        {
          title: "Scoping call",
          body: "We discuss your app, stack, team structure, and what the developer will own. You get a quote based on seniority and engagement length.",
        },
        {
          title: "Candidate proposal",
          body: "We share profiles matched to your codebase and platforms, with notes on why each person fits the work you described.",
        },
        {
          title: "Your interviews",
          body: "You interview candidates directly, in whatever format your team prefers, and decide who joins.",
        },
        {
          title: "Contract and access",
          body: "We sign the agreement, including IP assignment and confidentiality, and you grant access to repos, boards, and communication channels.",
        },
        {
          title: "Onboarding and first tasks",
          body: "The developer sets up the build, agrees working hours with your team, and starts on a scoped first ticket so you can judge the work early.",
        },
        {
          title: "Ongoing review",
          body: "We check in with you on a regular cadence and adjust the team size or skill mix as the roadmap changes.",
        },
      ],
    },
    technologies: {
      heading: "Skills our mobile developers bring",
      intro:
        "Which of these you need depends on your current stack. We match on what is already in your repository, not on a generic list.",
      groups: [
        {
          label: "Native",
          items: [
            "Swift",
            "SwiftUI",
            "UIKit",
            "Kotlin",
            "Jetpack Compose",
            "Android Views",
          ],
        },
        {
          label: "Cross-platform",
          items: [
            "Flutter and Dart",
            "React Native",
            "TypeScript",
            "Expo",
            "Kotlin Multiplatform",
          ],
        },
        {
          label: "Backend and data",
          items: [
            "REST and GraphQL APIs",
            "Firebase",
            "Node.js",
            "PostgreSQL",
            "Push notifications",
          ],
        },
        {
          label: "Release and quality",
          items: [
            "Fastlane",
            "GitHub Actions",
            "Bitrise",
            "Crashlytics",
            "Sentry",
            "XCTest and Espresso",
          ],
        },
      ],
    },
    useCases: {
      heading: "Common ways clients use our developers",
      items: [
        {
          title: "Adding a missing platform",
          body: "You have a strong iOS app and need an Android engineer to reach parity, or the other way around.",
          href: "/hire-developers/android-developers",
        },
        {
          title: "Extending an in-house team",
          body: "Your engineering manager keeps the backlog and the process; our developers take tickets alongside your staff.",
          href: "/hire-developers/staff-augmentation",
        },
        {
          title: "Standing up a whole product team",
          body: "You need design, mobile, backend, and QA together for a new product, with a lead who reports to you.",
          href: "/hire-developers/dedicated-development-team",
        },
        {
          title: "Stabilizing an existing app",
          body: "A developer focuses on crash reports, dependency upgrades, and OS compatibility so your core team can keep building features.",
          href: "/services/app-lifecycle/app-maintenance",
        },
      ],
    },
    faqs: [
      {
        q: "Should I hire native or cross-platform mobile developers?",
        a: "It depends on the codebase you have and the one you plan to keep. If your app is already native on both platforms, hire native specialists. If you run a single Flutter or React Native codebase, hire for that framework, with some native experience for platform-specific modules. We help you make that call during scoping.",
      },
      {
        q: "Can I interview the developers before they start?",
        a: "Yes. You interview every candidate we propose and decide who joins. Many clients add a code walkthrough or a short paid task; we are fine with either.",
      },
      {
        q: "Who owns the code the developers write?",
        a: "You do. The contract assigns intellectual property for work produced in the engagement to your company, and the code is committed to your repositories throughout.",
      },
      {
        q: "How are rates set?",
        a: "Rates depend on seniority, how long the engagement runs, and the scope of work. We quote after a scoping call so the number reflects what you actually need rather than a generic rate card.",
      },
      {
        q: "What time zones do the developers work in?",
        a: "We do not promise a specific location. Instead, the hours that overlap with your US team are agreed during onboarding and written into the working arrangement, so you know when the developer is available for meetings and reviews.",
      },
      {
        q: "What happens if a developer is not a good fit?",
        a: "Tell us early. The replacement process, including notice and handover, is discussed in the contract before the engagement begins, so there is a clear path if the match is wrong.",
      },
      {
        q: "How much does it cost to hire a professional mobile app development team?",
        a: "Costs depend on team size, developer expertise, project duration, and application complexity. Expenses may include project management, UI/UX design, iOS and Android developers, backend engineering, and quality assurance. Dedicated teams and outsourced development have different pricing structures.",
      },
    ],
    cta: {
      heading: "Tell us what your app needs next",
      body: "Book a scoping call. We will look at your stack and roadmap, suggest the right mix of developers, and send a quote.",
    },
    related: [
      "/hire-developers/ios-developers",
      "/hire-developers/android-developers",
      "/hire-developers/flutter-developers",
      "/hire-developers/react-native-developers",
      "/services/mobile-app-development",
    ],
    guides: [
      "/resources/ios-vs-android",
      "/resources/flutter-vs-react-native",
      "/cost-pricing",
    ],
  },

  // 2. iOS developers
  {
    section: "hire-developers",
    slug: "ios-developers",
    navLabel: "iOS Developers",
    navBlurb: "Swift, SwiftUI and UIKit engineers for Apple platforms",
    title: "Hire iOS Developers | ClickMasters",
    description:
      "Hire iOS developers skilled in Swift, SwiftUI and UIKit. Remote engineers who own App Store releases and work in your repos, with IP assigned to you.",
    h1: "Hire iOS developers for Swift and SwiftUI work",
    eyebrow: "Hire iOS developers",
    primaryKeyword: "hire ios developers",
    secondaryKeywords: [
      "hire swift developers",
      "swiftui developers for hire",
      "remote ios engineers",
      "iphone app developers",
    ],
    serviceType: "iOS developer staffing",
    intro: [
      "Apple's platform moves every June. A new SDK lands, older APIs get deprecated, and App Store requirements tighten. The iOS developers we place keep up with that cycle as part of the job, so your app does not fall a version behind while your team is busy shipping features.",
      "Companies hire iOS developers from us to build new Swift features, migrate UIKit screens to SwiftUI where it pays off, integrate Apple frameworks such as StoreKit or HealthKit, and handle App Store Connect from build upload to review response.",
    ],
    overview: {
      heading: "What a strong iOS developer owns in your codebase",
      paragraphs: [
        "Beyond writing views, a capable iOS engineer owns the project configuration: targets, schemes, entitlements, signing certificates, and provisioning profiles. They understand why a build passes locally and fails in CI, and they can read a symbolicated crash log to find the line that broke. They know when Swift concurrency will simplify a networking layer and when it will introduce data races in older code.",
        "When you evaluate an iOS candidate, ask how they would structure state in a SwiftUI screen that also hosts a UIKit component, how they handle background refresh limits, and what they check before submitting a build with new permissions. The answers reveal whether someone has shipped real apps or only followed tutorials. We encourage those questions in your interviews.",
      ],
    },
    problems: {
      heading: "iOS problems a dedicated developer solves",
      items: [
        {
          title: "Review rejections stall releases",
          body: "Builds bounce back for missing privacy manifest entries, unclear permission prompts, or subscription screens that do not meet Apple's guidelines.",
        },
        {
          title: "A legacy UIKit app resists change",
          body: "Massive view controllers and Objective-C bridges make every new feature slow, and nobody on the team wants to touch them.",
        },
        {
          title: "Apple framework work keeps getting deferred",
          body: "Widgets, Live Activities, Sign in with Apple, or in-app purchases sit on the roadmap because no one has the specific experience.",
        },
        {
          title: "Each new iOS release breaks something",
          body: "Layout shifts, deprecated APIs, and new permission rules appear every autumn, and fixes land weeks after users notice.",
        },
      ],
    },
    features: {
      heading: "What comes with an iOS engagement",
      items: [
        {
          title: "Code and IP assigned to you",
          body: "All Swift code, assets, and configuration produced during the engagement belong to your company under the contract.",
        },
        {
          title: "Confidentiality from the first call",
          body: "An NDA is in place before we discuss unreleased features, user data flows, or your App Store strategy.",
        },
        {
          title: "Access on your terms",
          body: "You add the developer to your Apple Developer team with the role you choose, plus your repo, tracker, and chat workspace.",
        },
        {
          title: "Agreed overlap with your team",
          body: "Shared working hours with your US engineers are set during onboarding so code review and release coordination happen in real time.",
        },
        {
          title: "Reporting you can use",
          body: "A weekly summary of shipped work, open risks, and upcoming Apple deadlines, or whatever cadence fits your planning.",
        },
        {
          title: "Clear replacement terms",
          body: "How a developer is replaced if the match does not work, and how handover happens, is discussed in the contract up front.",
        },
      ],
    },
    process: {
      heading: "From first call to first merged pull request",
      steps: [
        {
          title: "Review your iOS stack",
          body: "We look at your minimum iOS version, UI framework mix, dependency manager, and CI setup to define the profile you need.",
        },
        {
          title: "Shortlist candidates",
          body: "We propose iOS engineers whose experience matches your app: SwiftUI-first, UIKit-heavy, or a mix.",
        },
        {
          title: "Technical interviews",
          body: "Your team interviews and, if you like, sets a short task such as debugging a crash or reviewing a pull request.",
        },
        {
          title: "Contract, NDA and access",
          body: "Agreements are signed and the developer is added to your repo, tracker, and Apple Developer account.",
        },
        {
          title: "Build setup and first ticket",
          body: "The developer gets the project building locally and in CI, then picks up a contained first task to prove the workflow end to end.",
        },
      ],
    },
    technologies: {
      heading: "iOS skills to expect",
      groups: [
        {
          label: "Language and UI",
          items: [
            "Swift",
            "Swift concurrency",
            "SwiftUI",
            "UIKit",
            "Combine",
            "Objective-C interop",
          ],
        },
        {
          label: "Apple frameworks",
          items: [
            "StoreKit 2",
            "HealthKit",
            "WidgetKit",
            "ActivityKit",
            "Core Data and SwiftData",
            "AVFoundation",
            "MapKit",
          ],
        },
        {
          label: "Tooling and release",
          items: [
            "Xcode",
            "Swift Package Manager",
            "Xcode Cloud",
            "Fastlane",
            "TestFlight",
            "App Store Connect",
            "XCTest",
          ],
        },
      ],
    },
    useCases: {
      heading: "Typical iOS engagements",
      items: [
        {
          title: "Launching an iPhone-first product",
          body: "An iOS developer builds the first release while your team validates the product with US users.",
          href: "/solutions/mvp-development",
        },
        {
          title: "Incremental SwiftUI migration",
          body: "New screens are built in SwiftUI and hosted inside the existing UIKit navigation, without a risky full rewrite.",
          href: "/services/app-lifecycle/app-modernization",
        },
        {
          title: "Subscriptions and payments",
          body: "A developer implements StoreKit purchases, receipt validation with your backend, and the paywall screens Apple will review.",
        },
        {
          title: "Health and fitness features",
          body: "HealthKit reads and writes, workout tracking, and the permission flows needed to pass review.",
          href: "/industries/fitness-app-development",
        },
      ],
    },
    faqs: [
      {
        q: "Do your iOS developers work with SwiftUI or UIKit?",
        a: "Both. Most production apps mix them, so we look for engineers comfortable in each. If your app is heavily UIKit, we prioritize candidates with deep UIKit and Auto Layout experience; if you are building new, SwiftUI depth matters more.",
      },
      {
        q: "Can the developer manage our App Store submissions?",
        a: "Yes, if you grant the right role in App Store Connect. That covers uploading builds, managing TestFlight groups, filling in privacy details, and responding to review feedback. You keep ownership of the developer account.",
      },
      {
        q: "We still have Objective-C code. Is that a problem?",
        a: "No. Tell us during scoping and we will propose developers who can read and maintain Objective-C, bridge it to Swift, and replace it gradually where that makes sense.",
      },
      {
        q: "How should we test an iOS candidate?",
        a: "Ask them to walk through a crash report, explain how they would structure state for a complex screen, or review a pull request from your repo. Practical tasks show shipping experience faster than trivia questions.",
      },
      {
        q: "What does it cost to hire an iOS developer?",
        a: "Rates depend on seniority, engagement length, and scope. We quote after a scoping call where we understand your app and what the developer will own.",
      },
    ],
    cta: {
      heading: "Add an iOS engineer to your team",
      body: "Share your app and your next release goals. We will propose iOS developers matched to your codebase and quote the engagement.",
    },
    related: [
      "/services/mobile-app-development/ios-app-development",
      "/hire-developers/android-developers",
      "/hire-developers/mobile-app-developers",
      "/hire-developers/staff-augmentation",
    ],
    guides: [
      "/ios-development",
      "/ios-development/swift-app-development",
      "/ios-development/app-store-optimization",
    ],
  },

  // 3. Android developers
  {
    section: "hire-developers",
    slug: "android-developers",
    navLabel: "Android Developers",
    navBlurb: "Kotlin and Jetpack Compose engineers for Google Play",
    title: "Hire Android Developers | ClickMasters",
    description:
      "Hire Android developers who know Kotlin, Jetpack Compose and the device fragmentation problem. Remote engineers working in your tools, IP assigned to you.",
    h1: "Hire Android developers for Kotlin and Compose apps",
    eyebrow: "Hire Android developers",
    primaryKeyword: "hire android developers",
    secondaryKeywords: [
      "hire kotlin developers",
      "jetpack compose developers",
      "remote android engineers",
      "android app developers for hire",
    ],
    serviceType: "Android developer staffing",
    intro: [
      "Android runs on thousands of device models with different screen sizes, chipsets, and manufacturer customizations. An app that works on a Pixel can still stutter on a budget Samsung or lose background work on a Xiaomi. The Android engineers we place treat that variety as part of the job, not an edge case.",
      "Clients hire Android developers from us to build features in Kotlin and Jetpack Compose, modernize older Java codebases, bring an Android app up to par with its iOS sibling, and keep up with Google Play's target API and policy deadlines.",
    ],
    overview: {
      heading: "What separates a good Android hire",
      paragraphs: [
        "A capable Android developer understands the lifecycle deeply: what happens to a screen on rotation, process death, or a low-memory kill, and how ViewModels, saved state, and WorkManager keep the user's progress intact. They know Gradle well enough to fix a broken build, speed up a slow one, and manage build variants and product flavors without copying config around.",
        "In interviews, ask how they would handle a long upload that must survive the app being closed, how they reduce jank in a long Compose list, and how they test across device sizes. Ask what they changed the last time Google raised the target SDK. Specific, unglamorous answers usually mean real production experience.",
        "The developer owns the Android side end to end if you want them to: architecture, Play Console releases, staged rollouts, and monitoring Android vitals after each version goes out.",
      ],
    },
    problems: {
      heading: "Android issues we are often asked to fix",
      items: [
        {
          title: "Android lags behind iOS",
          body: "Features ship on iPhone first and Android users wait, which shows up in store ratings and support tickets.",
        },
        {
          title: "Poor Android vitals",
          body: "ANRs, crash clusters, and excessive wake locks hurt visibility in Google Play and frustrate users on lower-end devices.",
        },
        {
          title: "An aging Java and XML codebase",
          body: "Old architecture makes Compose adoption, testing, and new features slow and risky.",
        },
        {
          title: "Play policy deadlines",
          body: "Target API requirements, permission changes, and data safety declarations arrive on a schedule, and missing them blocks updates.",
        },
        {
          title: "Device-specific bugs",
          body: "Issues that appear only on certain manufacturers or OS versions go unresolved because nobody can reproduce them.",
        },
      ],
    },
    features: {
      heading: "Included with every Android engagement",
      items: [
        {
          title: "Your code, your IP",
          body: "Intellectual property for all work produced is assigned to your company under the contract.",
        },
        {
          title: "NDA in place early",
          body: "Confidentiality is signed before we review your codebase, analytics, or product plans.",
        },
        {
          title: "Play Console access you control",
          body: "You invite the developer with the permissions you choose, and keep ownership of the developer account and signing keys policy.",
        },
        {
          title: "Integration with your workflow",
          body: "Developers join your Git hosting, ticket tracker, and chat, and follow your existing review and branching rules.",
        },
        {
          title: "Shared hours with your US team",
          body: "Working-hour overlap is agreed during onboarding so planning and incident response happen while your team is online.",
        },
        {
          title: "Reporting on your schedule",
          body: "Written updates or demos at the cadence you choose, including notes on vitals and upcoming Play deadlines.",
        },
        {
          title: "Replacement terms in writing",
          body: "What happens if a developer is not the right fit is discussed in the contract before work starts.",
        },
      ],
    },
    process: {
      heading: "How an Android developer joins your team",
      steps: [
        {
          title: "Scoping call",
          body: "We review your minimum SDK, UI toolkit, architecture, and release process to define the role.",
        },
        {
          title: "Matched candidates",
          body: "We propose Android engineers whose background fits your codebase, whether Compose-first or a mature View-based app.",
        },
        {
          title: "Interviews and optional trial",
          body: "Your team interviews and can set a practical task, such as profiling a slow screen or fixing a lifecycle bug.",
        },
        {
          title: "Agreements and access",
          body: "Contract, NDA, and IP assignment are signed; access to repo, tracker, and Play Console is granted.",
        },
        {
          title: "Onboarding",
          body: "The developer gets Gradle builds running locally and in CI, agrees working hours, and starts on a scoped first ticket.",
        },
      ],
    },
    technologies: {
      heading: "Android skills to expect",
      groups: [
        {
          label: "Language and UI",
          items: [
            "Kotlin",
            "Coroutines and Flow",
            "Jetpack Compose",
            "Android Views and XML",
            "Material 3",
            "Java interop",
          ],
        },
        {
          label: "Architecture and Jetpack",
          items: [
            "ViewModel",
            "Room",
            "WorkManager",
            "Navigation",
            "Hilt",
            "DataStore",
            "Paging",
          ],
        },
        {
          label: "Build and release",
          items: [
            "Gradle and version catalogs",
            "Android Studio",
            "Play Console",
            "App Bundles",
            "Firebase App Distribution",
            "Espresso and Compose testing",
          ],
        },
      ],
    },
    useCases: {
      heading: "Typical Android engagements",
      items: [
        {
          title: "Reaching parity with iOS",
          body: "A dedicated Android engineer closes the feature gap and keeps both apps releasing in step.",
        },
        {
          title: "Compose migration",
          body: "Screens move from XML layouts to Compose one at a time, with interoperability so releases never stop.",
          href: "/services/app-lifecycle/app-modernization",
        },
        {
          title: "Field and logistics apps",
          body: "Offline-first apps for drivers and field staff, with background sync, location, and rugged-device support.",
          href: "/industries/logistics-app-development",
        },
        {
          title: "Android TV and large screens",
          body: "Extending an existing app to tablets, foldables, or Android TV with layouts that fit each form factor.",
          href: "/android-development/android-tv-app-development",
        },
      ],
    },
    faqs: [
      {
        q: "Do your Android developers use Kotlin or Java?",
        a: "Kotlin is the default for new work. Most of the engineers we propose can also maintain Java code, which matters if your app predates Kotlin. We confirm this during scoping.",
      },
      {
        q: "Is Jetpack Compose experience required?",
        a: "For new screens it is a strong advantage. For a large View-based app, deep experience with XML layouts and RecyclerView may matter more in the short term. We match the profile to your codebase.",
      },
      {
        q: "How do you deal with device fragmentation?",
        a: "Developers test on a spread of screen sizes and OS versions, use Firebase Test Lab or similar device farms where useful, and watch Android vitals after release to catch device-specific crashes.",
      },
      {
        q: "Can the developer handle Google Play releases?",
        a: "Yes. With the right Play Console permissions, they manage internal and closed testing tracks, staged rollouts, data safety forms, and policy responses.",
      },
      {
        q: "How is pricing determined?",
        a: "A senior engineer who will own your Play releases is priced differently from a mid-level developer joining for one feature cycle. Seniority, engagement length, and scope all factor in, so we send a quote once a scoping call has clarified the role.",
      },
    ],
    cta: {
      heading: "Bring an Android specialist onto your team",
      body: "Tell us about your Android app and where it is falling short. We will propose engineers and quote the engagement.",
    },
    related: [
      "/services/mobile-app-development/android-app-development",
      "/hire-developers/ios-developers",
      "/hire-developers/mobile-app-developers",
      "/hire-developers/flutter-developers",
      "/hire-developers/staff-augmentation",
    ],
    guides: [
      "/android-development",
      "/android-development/publish-to-google-play",
      "/android-development/android-software-development",
    ],
  },

  // 4. Flutter developers
  {
    section: "hire-developers",
    slug: "flutter-developers",
    navLabel: "Flutter Developers",
    navBlurb: "Dart engineers for one codebase on iOS and Android",
    title: "Hire Flutter Developers | ClickMasters",
    description:
      "Hire Flutter developers who write clean Dart, manage state well and build native platform channels. Remote engineers in your repos, IP assigned to you.",
    h1: "Hire Flutter developers for iOS and Android from one codebase",
    eyebrow: "Hire Flutter developers",
    primaryKeyword: "hire flutter developers",
    secondaryKeywords: [
      "hire dart developers",
      "flutter engineers for hire",
      "remote flutter developers",
      "flutter app developers",
    ],
    serviceType: "Flutter developer staffing",
    intro: [
      "Flutter gives you one codebase and one rendering engine for iOS and Android, which is a real saving, but only if the code is organized well. Without discipline around state management and widget structure, a Flutter app turns into deeply nested build methods that nobody wants to change.",
      "Companies hire Flutter developers from us to build new products, take over apps left by a previous vendor, add native features through platform channels, and keep Flutter and its packages current as the framework moves.",
    ],
    overview: {
      heading: "How to judge a Flutter developer",
      paragraphs: [
        "Most Flutter teams settle on a state management approach early: Riverpod, Bloc, Provider, or something homegrown. A good hire can explain the tradeoffs and work inside whichever one you already use without trying to replace it in their first month. They also know how to keep rebuilds cheap, when to reach for a const constructor, and how to profile frame times in DevTools.",
        "The other test is the native edge. Flutter handles UI, but payments, Bluetooth, background location, and some SDKs still need Swift or Kotlin through platform channels or plugins. Ask candidates about a plugin they had to fork or a native integration they wrote. A Flutter developer who cannot open Xcode or Android Studio will get stuck at release time.",
        "Ownership typically covers the Dart codebase, package upgrades, flavors for staging and production, and the CI pipeline that builds and signs both store binaries.",
      ],
    },
    problems: {
      heading: "Flutter situations we hear about",
      items: [
        {
          title: "Inherited code with no structure",
          body: "A previous agency left an app that works but mixes business logic into widgets, making every change risky.",
        },
        {
          title: "Package upgrades are stuck",
          body: "The app is pinned to an old Flutter version because upgrading breaks dependencies, and the gap keeps growing.",
        },
        {
          title: "Native features are blocked",
          body: "The product needs a capability with no reliable plugin, and the team lacks the Swift or Kotlin skills to write one.",
        },
        {
          title: "Performance on older phones",
          body: "Scrolling stutters and startup is slow on lower-end Android devices, and nobody has profiled why.",
        },
      ],
    },
    features: {
      heading: "What you get with a Flutter engagement",
      items: [
        {
          title: "IP assignment",
          body: "All Dart code, native plugin code, and build configuration produced for you is assigned to your company under the contract.",
        },
        {
          title: "Signed NDA",
          body: "Your product details stay confidential from the first technical conversation onward.",
        },
        {
          title: "Work in your repo and tracker",
          body: "The developer commits to your repository, takes tickets from your board, and talks with your team in your chat tool.",
        },
        {
          title: "Defined overlap hours",
          body: "The window of shared working time with your US team is agreed during onboarding.",
        },
        {
          title: "Two-store release handling",
          body: "Builds, signing, and submissions for both App Store and Google Play from a single pipeline.",
        },
        {
          title: "Progress reporting",
          body: "A regular update on completed work, upgrade status, and risks, at a cadence you choose.",
        },
        {
          title: "Replacement policy",
          body: "Terms for replacing a developer who is not the right fit are discussed in the contract.",
        },
      ],
    },
    process: {
      heading: "Steps to bring on a Flutter developer",
      steps: [
        {
          title: "Codebase and goals review",
          body: "We look at your Flutter version, state management choice, key packages, and native integrations.",
        },
        {
          title: "Candidate shortlist",
          body: "We propose developers with experience in your state management approach and the native work your app needs.",
        },
        {
          title: "Interviews",
          body: "Your team interviews candidates and can ask for a code review exercise or a short paid task.",
        },
        {
          title: "Contract and onboarding",
          body: "We sign the agreement and NDA, you grant access, and the developer builds both platforms locally and in CI.",
        },
        {
          title: "First sprint",
          body: "The developer takes on scoped tickets in your normal sprint so you can review code quality and communication early.",
        },
      ],
    },
    technologies: {
      heading: "Flutter skills to expect",
      groups: [
        {
          label: "Flutter and Dart",
          items: [
            "Dart 3",
            "Flutter widgets",
            "Riverpod",
            "Bloc",
            "Provider",
            "go_router",
            "Freezed",
          ],
        },
        {
          label: "Native and integrations",
          items: [
            "Platform channels",
            "Swift",
            "Kotlin",
            "Firebase",
            "REST and GraphQL clients",
            "In-app purchases",
          ],
        },
        {
          label: "Quality and release",
          items: [
            "Widget and integration tests",
            "Flutter DevTools",
            "Codemagic",
            "Fastlane",
            "Flavors",
            "Crashlytics",
          ],
        },
      ],
    },
    useCases: {
      heading: "Common Flutter engagements",
      items: [
        {
          title: "Building an MVP on both platforms",
          body: "One developer or a small group ships to both stores while you test the product with real users.",
          href: "/solutions/mvp-development",
        },
        {
          title: "Taking over a vendor-built app",
          body: "A developer audits the code, stabilizes it, and becomes your long-term owner of the Flutter codebase.",
          href: "/services/app-lifecycle/app-maintenance",
        },
        {
          title: "Version and package upgrades",
          body: "Bringing an outdated app to a current Flutter release, replacing abandoned packages along the way.",
          href: "/services/app-lifecycle/app-modernization",
        },
        {
          title: "Commerce and delivery apps",
          body: "Customer-facing apps with catalogs, carts, live order tracking, and payment SDKs wired in through native code where plugins fall short.",
          href: "/industries/food-delivery-app-development",
        },
      ],
    },
    faqs: [
      {
        q: "Which state management approach do your Flutter developers use?",
        a: "Whichever your app already uses. Our developers have worked with Riverpod, Bloc, and Provider. For new projects, we discuss the tradeoffs with your team and pick one deliberately.",
      },
      {
        q: "Can a Flutter developer write native code when needed?",
        a: "We prioritize candidates who can. Platform channels, custom plugins, and native SDK integrations require working knowledge of Swift and Kotlin, and we check for it during matching.",
      },
      {
        q: "Is Flutter a good choice for our app?",
        a: "It suits apps that need the same experience on iOS and Android with a single team. If your product leans heavily on platform-specific features, native may be better. Our Flutter vs React Native comparison covers the decision in more depth.",
      },
      {
        q: "Can you take over a Flutter app another company built?",
        a: "Yes. The developer starts with a code audit, gets the build working, and documents risks before taking on new features.",
      },
      {
        q: "How much does it cost to hire a Flutter developer?",
        a: "There is no flat rate. The quote reflects the seniority you need, how many months the work is expected to run, and how much native integration the role involves. We put a number in writing after a short scoping call.",
      },
    ],
    cta: {
      heading: "Find a Flutter developer for your app",
      body: "Describe your Flutter codebase and roadmap. We will propose candidates and quote the engagement.",
    },
    related: [
      "/services/mobile-app-development/flutter-app-development",
      "/hire-developers/react-native-developers",
      "/hire-developers/mobile-app-developers",
      "/services/mobile-app-development/cross-platform-app-development",
    ],
    guides: [
      "/resources/flutter-vs-react-native",
      "/cross-platform-flutter-rn",
    ],
  },

  // 5. React Native developers
  {
    section: "hire-developers",
    slug: "react-native-developers",
    navLabel: "React Native Developers",
    navBlurb: "TypeScript engineers for React Native and Expo apps",
    title: "Hire React Native Developers | ClickMasters",
    description:
      "Hire React Native developers fluent in TypeScript, Expo and native modules. Remote engineers who work in your repos and share code with your web team.",
    h1: "Hire React Native developers who know the native side too",
    eyebrow: "Hire React Native developers",
    primaryKeyword: "hire react native developers",
    secondaryKeywords: [
      "react native engineers for hire",
      "hire expo developers",
      "remote react native developers",
      "typescript mobile developers",
    ],
    serviceType: "React Native developer staffing",
    intro: [
      "React Native lets a team that already knows React and TypeScript ship to iOS and Android, and share logic with a web app. The catch is that a mobile app is not a website. Navigation, gestures, offline storage, and native modules behave differently, and a developer who has only built for the browser will hit those walls quickly.",
      "When you hire React Native developers through ClickMasters, you get engineers who have shipped React Native apps to both stores, can work in Expo or a bare workflow, and are comfortable opening the iOS and Android projects when a library or build problem demands it.",
    ],
    overview: {
      heading: "What to look for in a React Native hire",
      paragraphs: [
        "The React Native architecture has changed substantially, with the new architecture, Fabric, and TurboModules now standard in current releases. A strong developer can explain how that affects your third-party libraries and how to upgrade an app that is several versions behind without breaking the build. They know when Expo's managed tooling saves time and when a custom native module is the honest answer.",
        "Ask candidates how they would diagnose a list that drops frames, how they structure server state with React Query or a similar library, and how they handle deep links across both platforms. Ask about the last time an upgrade went wrong. People who have been through a difficult React Native upgrade give very specific answers.",
      ],
    },
    problems: {
      heading: "React Native problems we help with",
      items: [
        {
          title: "Stuck on an old React Native version",
          body: "Upgrading feels too risky, libraries are deprecated, and new store requirements are getting harder to meet.",
        },
        {
          title: "Web developers hitting mobile limits",
          body: "Your React team can build screens, but native builds, signing, and platform-specific bugs slow everything down.",
        },
        {
          title: "Performance complaints",
          body: "Animations stutter, startup is slow, and long lists feel heavy compared with native apps.",
        },
        {
          title: "Native module gaps",
          body: "A required SDK has no maintained React Native wrapper, and nobody on the team writes Swift or Kotlin.",
        },
        {
          title: "Unpredictable releases",
          body: "Builds break in CI, over-the-air updates are used inconsistently, and store submissions are manual.",
        },
      ],
    },
    features: {
      heading: "What a React Native engagement includes",
      items: [
        {
          title: "IP owned by you",
          body: "JavaScript, TypeScript, and native code written during the engagement is assigned to your company under the contract.",
        },
        {
          title: "Confidentiality agreement",
          body: "An NDA covers your product and codebase before detailed technical discussions begin.",
        },
        {
          title: "Shared tools with your web team",
          body: "The developer works in your monorepo or app repo, your tracker, and your team chat, and can collaborate with web engineers on shared packages.",
        },
        {
          title: "Agreed overlap window",
          body: "Overlapping working hours with your US team are set during onboarding.",
        },
        {
          title: "Release pipeline ownership",
          body: "EAS Build, Fastlane, or your existing CI is set up or maintained so builds and submissions are repeatable.",
        },
        {
          title: "Regular updates",
          body: "Reporting at a cadence you choose, covering delivered work, upgrade progress, and open risks.",
        },
        {
          title: "Replacement terms",
          body: "How a poor fit is handled, including notice and handover, is discussed in the contract.",
        },
      ],
    },
    process: {
      heading: "How a React Native developer gets started",
      steps: [
        {
          title: "Scoping call",
          body: "We review your React Native version, Expo or bare setup, key libraries, and how the app shares code with web.",
        },
        {
          title: "Profile matching",
          body: "We propose developers with the right mix of React depth and native platform experience for your app.",
        },
        {
          title: "Your interview loop",
          body: "Your team interviews candidates and can run a practical exercise such as reviewing a real pull request.",
        },
        {
          title: "Paperwork and access",
          body: "Contract, NDA, and IP assignment are signed, then repo, tracker, Expo, and store access are granted.",
        },
        {
          title: "Environment and first ticket",
          body: "The developer runs both platforms locally, confirms CI, agrees working hours, and ships a contained first change.",
        },
      ],
    },
    technologies: {
      heading: "React Native skills to expect",
      groups: [
        {
          label: "Core",
          items: [
            "React Native",
            "TypeScript",
            "React hooks",
            "New architecture (Fabric, TurboModules)",
            "Hermes",
          ],
        },
        {
          label: "Ecosystem",
          items: [
            "Expo and EAS",
            "React Navigation",
            "Expo Router",
            "React Query",
            "Redux Toolkit",
            "Zustand",
            "Reanimated",
          ],
        },
        {
          label: "Native and release",
          items: [
            "Swift and Kotlin modules",
            "CocoaPods",
            "Gradle",
            "Fastlane",
            "Detox",
            "Jest",
            "Sentry",
          ],
        },
      ],
    },
    useCases: {
      heading: "Typical React Native engagements",
      items: [
        {
          title: "Mobile app for a web-first SaaS",
          body: "A developer builds the mobile client and shares types and API logic with your existing React web app.",
          href: "/solutions/saas-app-development",
        },
        {
          title: "Version upgrade and cleanup",
          body: "Moving an app to a current React Native release and the new architecture, replacing abandoned libraries.",
          href: "/services/app-lifecycle/app-modernization",
        },
        {
          title: "Marketplace and commerce apps",
          body: "Catalog, checkout, and messaging features built on a shared codebase for both stores.",
          href: "/solutions/marketplace-app-development",
        },
        {
          title: "Pairing with an in-house React team",
          body: "A mobile-experienced developer guides your web engineers through native builds and platform quirks.",
          href: "/hire-developers/staff-augmentation",
        },
      ],
    },
    faqs: [
      {
        q: "Expo or bare React Native: which do your developers use?",
        a: "Both. Expo with development builds covers most apps today and simplifies releases. A bare workflow still makes sense for some native-heavy apps. The developer works in whichever setup you have and can advise on moving between them.",
      },
      {
        q: "Can our web React developers work alongside yours?",
        a: "Yes, and it often works well. Shared TypeScript types, API clients, and validation logic can live in common packages, while the mobile developer handles native concerns.",
      },
      {
        q: "Our app is several React Native versions behind. Can you upgrade it?",
        a: "Yes. The developer assesses library compatibility, plans the upgrade in steps, and keeps the app releasable throughout rather than doing one large jump.",
      },
      {
        q: "Will the developer write native code?",
        a: "When needed. We look for candidates who can write and maintain Swift and Kotlin modules, debug CocoaPods and Gradle issues, and read native crash logs.",
      },
      {
        q: "How are rates for React Native developers set?",
        a: "Pricing follows the role: an engineer leading a major version upgrade is a different engagement from one adding screens to a stable app. We weigh seniority, duration, and scope on a scoping call, then send a written quote.",
      },
    ],
    cta: {
      heading: "Add React Native expertise to your team",
      body: "Tell us about your app and your current team. We will propose React Native developers and quote the engagement.",
    },
    related: [
      "/services/mobile-app-development/react-native-app-development",
      "/hire-developers/flutter-developers",
      "/hire-developers/mobile-app-developers",
      "/services/mobile-app-development/cross-platform-app-development",
    ],
    guides: [
      "/resources/flutter-vs-react-native",
      "/cross-platform-flutter-rn",
      "/how-to-build-an-app/hybrid-app-development",
    ],
  },

  // 6. Dedicated development team
  {
    section: "hire-developers",
    slug: "dedicated-development-team",
    navLabel: "Dedicated Development Team",
    navBlurb: "A full mobile product team that works only for you",
    title: "Dedicated App Development Team | ClickMasters",
    description:
      "A dedicated app development team with PM, design, mobile, backend and QA, working only on your product. Compare it with a fixed-scope project first.",
    h1: "A dedicated app development team for your product",
    eyebrow: "Dedicated development team",
    primaryKeyword: "dedicated app development team",
    secondaryKeywords: [
      "dedicated mobile development team",
      "dedicated team model",
      "dedicated team vs fixed price",
      "outsourced app development team",
    ],
    serviceType: "Dedicated development team",
    intro: [
      "A dedicated app development team is a complete product group assigned to you alone: a project manager, a designer, mobile engineers, a backend engineer, and QA. The team learns your product, your users, and your business priorities, and stays with it release after release.",
      "This model fits when you have an ongoing roadmap but not the in-house capacity or management bandwidth to build a mobile team yourself. You set the priorities; the team plans, builds, tests, and ships, and reports to you on a regular schedule.",
    ],
    overview: {
      heading: "Dedicated team or fixed-scope project?",
      paragraphs: [
        "A fixed-scope project starts with a detailed specification and a set price for delivering it. It works well when requirements are stable and the work has a clear end, such as a defined MVP. The tradeoff is rigidity: every change goes through a change request, and once the project ends, the people who know the code move on.",
        "A dedicated team is billed for the team's time rather than a fixed deliverable. Scope can shift each sprint as you learn from users, and the knowledge stays with people who keep working on your product. It suits products that will keep evolving after launch, where the backlog is real but not fully known yet.",
        "Some clients start with a fixed-scope MVP and then move to a dedicated team once the product is live. We can discuss either path during scoping and recommend the one that matches how settled your requirements are.",
      ],
    },
    problems: {
      heading: "When a dedicated team makes sense",
      items: [
        {
          title: "You need a team, not one more developer",
          body: "Adding individual engineers does not help when nobody is available to manage design, QA, and release planning.",
        },
        {
          title: "Requirements keep changing",
          body: "User feedback reshapes the roadmap every few weeks, which makes fixed-price contracts a constant negotiation.",
        },
        {
          title: "Knowledge walks out after each project",
          body: "Past vendors delivered and left, so every new phase starts with a costly ramp-up on the same code.",
        },
        {
          title: "No in-house mobile leadership",
          body: "Your company has product vision and a backend or web team, but nobody who has run mobile releases before.",
        },
      ],
    },
    features: {
      heading: "What a dedicated team gives you",
      items: [
        {
          title: "A cross-functional team",
          body: "Project management, UI and UX design, iOS, Android or cross-platform engineering, backend, and QA, sized to your roadmap.",
        },
        {
          title: "A single point of contact",
          body: "The project manager runs sprints, manages risk, and is accountable to you for delivery.",
        },
        {
          title: "Full IP ownership",
          body: "Designs, code, and documentation produced by the team are assigned to your company under the contract.",
        },
        {
          title: "NDA and confidentiality",
          body: "Confidentiality terms cover every team member before they see your product.",
        },
        {
          title: "Transparency in your tools",
          body: "The team can work in your repositories, Jira, and Slack, so you see progress directly rather than through a status report alone.",
        },
        {
          title: "Sprint demos and reporting",
          body: "Working software is demoed each sprint, with written reporting on progress, scope changes, and upcoming decisions.",
        },
        {
          title: "Adjustable team composition",
          body: "Roles can be added or reduced as the roadmap changes; notice periods and replacement terms are discussed in the contract.",
        },
        {
          title: "Agreed collaboration hours",
          body: "The overlap between the team's hours and your US schedule is agreed during onboarding.",
        },
      ],
    },
    process: {
      heading: "How a dedicated team is set up",
      steps: [
        {
          title: "Discovery call",
          body: "We discuss your product, users, roadmap, existing systems, and how you want to be involved day to day.",
        },
        {
          title: "Team proposal",
          body: "We recommend a team composition and engagement structure, with a quote based on roles, seniority, and duration.",
        },
        {
          title: "Meet the team",
          body: "You meet the proposed project manager and key engineers and can request changes before the engagement starts.",
        },
        {
          title: "Contract and kickoff",
          body: "Agreements, NDA, and IP terms are signed. Kickoff sets goals, communication rules, overlap hours, and the reporting cadence.",
        },
        {
          title: "Discovery sprint",
          body: "The team reviews existing code and designs, sets up environments and pipelines, and builds a prioritized backlog with you.",
        },
        {
          title: "Delivery sprints",
          body: "Regular sprints with planning, demos, and retrospectives. Team size and focus are reviewed with you as the product evolves.",
        },
      ],
    },
    technologies: {
      heading: "Roles and stack covered by the team",
      groups: [
        {
          label: "Roles",
          items: [
            "Project manager",
            "UI/UX designer",
            "iOS engineer",
            "Android engineer",
            "Flutter or React Native engineer",
            "Backend engineer",
            "QA engineer",
          ],
        },
        {
          label: "Mobile and backend",
          items: [
            "Swift",
            "Kotlin",
            "Flutter",
            "React Native",
            "Node.js",
            "Firebase",
            "PostgreSQL",
            "AWS or Google Cloud",
          ],
        },
        {
          label: "Process tools",
          items: [
            "Figma",
            "Jira or Linear",
            "Slack or Teams",
            "GitHub or GitLab",
            "CI/CD pipelines",
            "Automated testing",
          ],
        },
      ],
    },
    useCases: {
      heading: "Where clients use a dedicated team",
      items: [
        {
          title: "Post-launch product growth",
          body: "After an MVP proves demand, a dedicated team takes over continuous feature development and releases.",
          href: "/solutions/mvp-development",
        },
        {
          title: "Mobile arm for a SaaS company",
          body: "Your web product has traction and you need a team to build and maintain native or cross-platform apps alongside it.",
          href: "/solutions/saas-app-development",
        },
        {
          title: "Regulated or complex domains",
          body: "Healthcare and fintech products benefit from a stable team that keeps compliance context across releases.",
          href: "/industries/healthcare-app-development",
        },
        {
          title: "Enterprise app programs",
          body: "Several internal apps maintained by one team that knows your identity, data, and security requirements.",
          href: "/solutions/enterprise-app-development",
        },
      ],
    },
    faqs: [
      {
        q: "How is a dedicated team different from staff augmentation?",
        a: "With staff augmentation, individual developers join your team and you manage them. A dedicated team comes with its own project manager and handles planning, design, QA, and releases, with you setting priorities and approving outcomes.",
      },
      {
        q: "How is a dedicated team billed compared with a fixed-price project?",
        a: "A fixed-price project charges for a defined deliverable. A dedicated team is billed for the team's time over the engagement, which gives you flexibility to change scope. Rates depend on roles, seniority, engagement length, and scope, and are quoted after a scoping call.",
      },
      {
        q: "Can we change the team size later?",
        a: "Yes. Roles can be added or reduced as your roadmap changes. Notice periods for changes are discussed in the contract.",
      },
      {
        q: "How involved do we need to be with a dedicated team?",
        a: "You need a product owner or decision-maker available for sprint planning, demos, and priority calls. Day-to-day coordination is handled by the team's project manager.",
      },
      {
        q: "Who owns the work the team produces?",
        a: "Your company does. The contract assigns intellectual property for code, designs, and documentation to you, and work is kept in repositories you control.",
      },
      {
        q: "Can a dedicated team take over an existing app?",
        a: "Yes. The first sprint is typically spent auditing the code, setting up builds, and documenting risks before new features begin.",
      },
      {
        q: "How can I find nearshore mobile app development outsourcing vendors?",
        a: "Evaluate vendors' technical capabilities, location, time-zone compatibility, communication standards, outsourcing experience, security practices, and client references. Compare costs and project management processes before selecting a nearshore partner.",
      },
      {
        q: "How can I hire an app development team for an ongoing product roadmap?",
        a: "Choose a team experienced in agile delivery, continuous integration, product planning, and iterative releases. A dedicated team may include project managers, designers, mobile developers, backend engineers, and QA specialists to support ongoing improvements.",
      },
      {
        q: "How can I find app development partners providing dedicated remote engineering teams?",
        a: "Evaluate partners' developer skills, project management, communication, time-zone overlap, and engagement flexibility. A dedicated team may include mobile and backend developers, designers, and QA specialists who work continuously on your product.",
      },
    ],
    cta: {
      heading: "Plan your dedicated team",
      body: "Tell us about your product and roadmap. We will recommend a team composition and quote the engagement.",
    },
    related: [
      "/hire-developers/staff-augmentation",
      "/hire-developers/mobile-app-developers",
      "/services/mobile-app-development",
      "/services/app-design-engineering/mobile-app-design",
      "/services/quality-testing/mobile-app-testing",
    ],
    guides: [
      "/resources/app-development-process",
      "/cost-pricing",
      "/how-to-build-an-app/build-an-app-for-my-business",
    ],
  },

  // 7. Staff augmentation
  {
    section: "hire-developers",
    slug: "staff-augmentation",
    navLabel: "Staff Augmentation",
    navBlurb: "Mobile engineers who join your team, under your lead",
    title: "Mobile Developer Staff Augmentation | ClickMasters",
    description:
      "Mobile developer staff augmentation: iOS, Android and cross-platform engineers who join your team, follow your process and report to your engineering lead.",
    h1: "Mobile developer staff augmentation under your management",
    eyebrow: "Staff augmentation",
    primaryKeyword: "mobile developer staff augmentation",
    secondaryKeywords: [
      "mobile staff augmentation",
      "it staff augmentation for mobile",
      "staff augmentation vs dedicated team",
      "augment development team",
    ],
    serviceType: "IT staff augmentation",
    intro: [
      "Staff augmentation adds mobile engineers to the team you already run. They take tickets from your backlog, follow your coding standards and review process, attend your ceremonies, and report to your engineering manager. From the inside, they work like any other member of your team.",
      "Mobile developer staff augmentation fits companies that have engineering leadership and process in place but need more hands, or a skill they lack, without the delay and commitment of permanent hiring.",
    ],
    overview: {
      heading: "Staff augmentation compared with a dedicated team",
      paragraphs: [
        "The main difference is who manages the work. With augmentation, you do: your lead assigns tasks, sets priorities, reviews code, and decides how the developer spends their time. We handle sourcing, contracts, and the employment relationship. With a dedicated team, we provide the project manager and the full set of roles, and you direct at the product level.",
        "Augmentation is usually the faster way to add capacity when your process works and you mainly need more engineers. A dedicated team is better when you lack mobile leadership, design, or QA, or when you want a whole stream of work handled end to end.",
        "Many clients combine the two: an augmented iOS engineer inside the core team, and a dedicated team building a separate app. We help you decide during the scoping call.",
      ],
    },
    problems: {
      heading: "Gaps staff augmentation closes",
      items: [
        {
          title: "A specific skill is missing",
          body: "Your team is strong in React Native but needs a Swift engineer for a native module, or the reverse.",
        },
        {
          title: "Temporary peaks in workload",
          body: "A major release, a rebrand, or an OS deadline needs more capacity for a period, but not permanent headcount.",
        },
        {
          title: "Open roles take too long to fill",
          body: "Full-time searches for mobile engineers drag on while the backlog keeps growing.",
        },
        {
          title: "Coverage during leave or turnover",
          body: "A key developer is leaving or on extended leave, and the app still needs someone who can ship.",
        },
      ],
    },
    features: {
      heading: "What you get with augmented developers",
      items: [
        {
          title: "Developers who follow your process",
          body: "They use your Git workflow, coding standards, definition of done, and review rules, not a parallel vendor process.",
        },
        {
          title: "Direct management by your team",
          body: "Your engineering lead assigns and reviews work; there is no intermediary between you and the developer on daily tasks.",
        },
        {
          title: "IP assignment",
          body: "All work produced belongs to your company under the contract.",
        },
        {
          title: "NDA coverage",
          body: "Confidentiality terms are signed before the developer receives any access.",
        },
        {
          title: "Access to your systems",
          body: "You grant access to repos, Jira, Slack, and store accounts as you would for an employee, and revoke it when the engagement ends.",
        },
        {
          title: "Account management",
          body: "We check in with your manager on a regular cadence about fit and performance, separate from your own sprint reporting.",
        },
        {
          title: "Flexible scaling and replacement",
          body: "Adding developers, ending an engagement, and replacing a poor fit follow notice and handover terms discussed in the contract.",
        },
      ],
    },
    process: {
      heading: "How staff augmentation works",
      steps: [
        {
          title: "Define the role",
          body: "We discuss the skills, seniority, and responsibilities you need, plus how your team works day to day.",
        },
        {
          title: "Candidate proposal",
          body: "We present developers matched to your stack and team culture, with a quote based on seniority and duration.",
        },
        {
          title: "Interviews by your team",
          body: "Your engineers run the interviews they would for any hire and make the final decision.",
        },
        {
          title: "Contract and access",
          body: "We sign the agreement and NDA, and you provision the developer's accounts and tools.",
        },
        {
          title: "Onboarding into your team",
          body: "The developer joins your standups, agrees overlap hours with your US team, and starts on a ticket chosen by your lead.",
        },
        {
          title: "Regular check-ins",
          body: "We review fit with you periodically and adjust the arrangement if your needs change.",
        },
      ],
    },
    technologies: {
      heading: "Roles available for augmentation",
      groups: [
        {
          label: "Mobile engineering",
          items: [
            "iOS (Swift, SwiftUI)",
            "Android (Kotlin, Compose)",
            "Flutter",
            "React Native",
          ],
        },
        {
          label: "Supporting roles",
          items: [
            "Backend engineers for mobile APIs",
            "QA and test automation engineers",
            "Mobile DevOps and CI/CD",
          ],
        },
      ],
    },
    useCases: {
      heading: "Typical augmentation scenarios",
      items: [
        {
          title: "Adding a native iOS specialist",
          body: "A Swift engineer joins your cross-platform team to own native modules and App Store work.",
          href: "/hire-developers/ios-developers",
        },
        {
          title: "Scaling Android capacity",
          body: "Extra Kotlin engineers help your team close the gap between iOS and Android releases.",
          href: "/hire-developers/android-developers",
        },
        {
          title: "Strengthening QA before a major release",
          body: "Test engineers add automated coverage and regression testing during a busy release cycle.",
          href: "/services/quality-testing/mobile-app-testing",
        },
        {
          title: "Backfilling a departing engineer",
          body: "A developer overlaps with the person leaving, takes over their areas of the codebase, and keeps releases on schedule.",
        },
      ],
    },
    faqs: [
      {
        q: "Who manages augmented developers day to day?",
        a: "Your team does. The developer reports to your engineering lead, works from your backlog, and follows your process. We handle contracts and check in on fit and performance.",
      },
      {
        q: "When should we choose a dedicated team instead?",
        a: "Choose a dedicated team when you need project management, design, and QA as well as developers, or when you do not have in-house mobile leadership to direct the work.",
      },
      {
        q: "How long does an augmentation engagement last?",
        a: "It depends on your need. Some cover a single release; others run for an extended period. Minimum length and notice periods are discussed in the contract.",
      },
      {
        q: "What do we need in place before an augmented developer starts?",
        a: "A lead who can assign work and review pull requests, a backlog with tickets clear enough to pick up, and the accounts the developer needs. If onboarding documentation is thin, the developer's first week usually includes writing down how to build and release the app, which helps your whole team.",
      },
      {
        q: "Can we hire the developer permanently later?",
        a: "Ask us during scoping. Whether and how a conversion to direct employment is possible is covered in the contract terms.",
      },
      {
        q: "How are rates set for augmented developers?",
        a: "Each augmented role is quoted individually. Longer engagements and the seniority of the person you need both affect the figure, as does the scope of responsibility. We confirm all of this on a scoping call before quoting.",
      },
      {
        q: "Which mobile development firms offer staff augmentation for in-house app teams?",
        a: "Staff augmentation firms provide additional iOS, Android, Flutter, React Native, backend, and QA specialists to work alongside an existing team. Assess technical screening, onboarding, management arrangements, and contract flexibility.",
      },
    ],
    cta: {
      heading: "Add mobile engineers to your team",
      body: "Tell us which roles you need and how your team works. We will propose developers and quote the engagement.",
    },
    related: [
      "/hire-developers/dedicated-development-team",
      "/hire-developers/mobile-app-developers",
      "/hire-developers/ios-developers",
      "/hire-developers/android-developers",
      "/hire-developers/react-native-developers",
    ],
    guides: ["/resources/app-development-process", "/cost-pricing"],
  },
];
