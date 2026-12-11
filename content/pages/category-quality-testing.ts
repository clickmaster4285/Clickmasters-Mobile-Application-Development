import type { LongformSection } from "./longform";

/**
 * Body of the Quality & Testing category page (/services/quality-testing).
 * Content from the Quality & Testing category section package (December 11,
 * 2026). It first ran on /services and moved here when the category got its
 * own page, so the same text doesn't sit on two URLs. It summarizes; testing
 * types, tools, cost and FAQs stay on the testing service page.
 */
export const qualityTestingSections: LongformSection[] = [
  {
    id: "quality-testing",
    kicker: "Quality & Testing",
    heading: "Quality & Testing Services for Reliable Mobile Applications",
    tone: "white",
    blocks: [
      {
        type: "p",
        lead: true,
        text: "A mobile app runs on hundreds of device models, several OS versions and networks that range from office Wi-Fi to one bar of signal. Users don't report bugs; they close the app or leave a review. Structured quality assurance is how you find those problems first.",
      },
      {
        type: "p",
        text: "Testing checks that features, forms, sign-in and payments work as intended, and that screens stay usable on small phones, large tablets and larger text sizes. Compatibility testing covers the devices and OS versions your users actually have. Performance testing finds slow screens and memory problems, and regression testing confirms that each update hasn't broken something that used to work. QA runs alongside development, from reviewing requirements to the final release check, not as a single step at the end.",
      },
      {
        type: "cards",
        columns: 2,
        items: [
          {
            title: "Mobile App Testing & Quality Assurance",
            body: [
              "Our dedicated QA service combines manual testing (planned test cases plus exploratory sessions) with automated tests that run on every build. We validate the workflows your business depends on, check the app on real devices and emulators, and review release readiness before each launch, for iOS and Android apps, whether we built them or another team did.",
            ],
            bullets: [
              {
                label: "Functional and regression:",
                text: "features, workflows and previously working behavior.",
              },
              {
                label: "Compatibility and real devices:",
                text: "screen sizes, OS versions and hardware features.",
              },
              {
                label: "Performance, usability and accessibility:",
                text: "speed, stability, clarity, VoiceOver and TalkBack.",
              },
              {
                label: "API and pre-release validation:",
                text: "backend communication and a release sign-off checklist.",
              },
            ],
            link: "Explore our [Mobile App Testing & QA Services](/services/quality-testing/mobile-app-testing).",
          },
          {
            title: "When to Bring In QA",
            body: [
              "The earlier testing starts, the cheaper problems are to fix. QA can review requirements before code is written, test each build during development, and run a full regression and release check before launch.",
            ],
            bullets: [
              {
                label: "Before a first public launch:",
                text: "validate critical flows and store readiness.",
              },
              {
                label: "Apps that handle money or sensitive data:",
                text: "payments, accounts and sessions need close checking.",
              },
              {
                label: "Frequent releases:",
                text: "automated regression keeps every update safe to ship.",
              },
              {
                label: "Apps built by another team:",
                text: "we can start testing with a build, test accounts and staging access.",
              },
            ],
            link: "See how testing fits [our app development process](/resources/app-development-process).",
          },
        ],
      },
      {
        type: "list",
        columns: 2,
        items: [
          {
            label: "Find defects before release,",
            text: "when they cost less to fix and haven't reached users or reviews.",
          },
          {
            label: "Validate business-critical workflows",
            text: "such as sign-up, checkout, booking and payments.",
          },
          {
            label: "Catch device and OS problems",
            text: "that never appear on the developer's own phone.",
          },
          {
            label: "Spot performance bottlenecks",
            text: "like slow startup, laggy lists or heavy network calls.",
          },
          {
            label: "Check integration behavior",
            text: "when APIs are slow, return errors or change.",
          },
          {
            label: "Make informed release decisions,",
            text: "with known issues listed by severity. No testing can promise a bug-free app, but it shows you the risk before you ship.",
          },
        ],
      },
    ],
  },
  {
    id: "quality-areas",
    kicker: "What QA covers",
    heading: "A Complete Approach to Mobile Application Quality",
    tone: "cream",
    blocks: [
      {
        type: "p",
        lead: true,
        text: "Quality has several dimensions. A useful QA plan covers each one in proportion to the risk it carries for your app.",
      },
      {
        type: "cards",
        columns: 3,
        items: [
          {
            title: "Functional quality",
            body: [
              "Features, forms, sign-in, navigation and business rules behave as specified, including error messages and edge cases.",
            ],
          },
          {
            title: "Compatibility quality",
            body: [
              "The app works across screen sizes, OS versions, device settings and platform-specific behavior on iOS and Android.",
            ],
          },
          {
            title: "Performance quality",
            body: [
              "Screens respond quickly, the app stays stable, and memory, battery and data use stay reasonable on mid-range devices.",
            ],
          },
          {
            title: "Usability and accessibility",
            body: [
              "Journeys are easy to follow, interactions are consistent, and the app works with screen readers and larger text.",
            ],
          },
          {
            title: "Integration quality",
            body: [
              "The app communicates correctly with its backend, APIs and third-party services, and handles timeouts and failures gracefully.",
            ],
          },
          {
            title: "Regression quality",
            body: [
              "Previously working features are rechecked after every change, library upgrade or OS update, so fixes don't create new problems.",
            ],
          },
        ],
      },
      {
        type: "table",
        caption:
          "Real devices compared with emulators and simulators for mobile app testing",
        columns: ["Aspect", "Emulators and simulators", "Real devices"],
        rows: [
          [
            "What they are",
            "Software that imitates an Android or iOS device on a computer",
            "Physical phones and tablets, in hand or through a device cloud",
          ],
          [
            "Strengths",
            "Fast, low cost, easy to automate across many OS versions",
            "True touch, memory, network, battery and hardware behavior",
          ],
          [
            "Limitations",
            "Can't fully reproduce sensors, cameras, heat or real performance",
            "Slower and costlier, so coverage needs planning",
          ],
          [
            "Best used for",
            "Early builds and automated checks on every change",
            "Release candidates, performance and hardware features",
          ],
        ],
      },
      {
        type: "p",
        text: "Most apps benefit from both: emulators and simulators for fast feedback, real devices before release. Tools depend on the stack. Common examples are XCUITest and XCTest for native iOS, Espresso with JUnit for native Android, Detox for React Native, Flutter's integration tests, Appium when one suite covers both platforms, Postman for API checks, and CI/CD pipelines that run tests on every build.",
      },
      {
        type: "list",
        columns: 2,
        items: [
          {
            label: "Crashes and freezes",
            text: "found through exploratory sessions, edge-case inputs and crash-log review.",
          },
          {
            label: "Login and payment failures",
            text: "caught by end-to-end tests of sign-in, checkout, declines and retries.",
          },
          {
            label: "Slow responses and API failures",
            text: "measured on real networks, including slow and offline conditions.",
          },
          {
            label: "Sync and navigation problems",
            text: "such as lost offline changes, broken deep links and dead-end screens.",
          },
          {
            label: "Layout and notification issues",
            text: "on specific screen sizes, OS versions and permission states.",
          },
          {
            label: "Regressions after releases and OS updates",
            text: "caught by a maintained regression suite run before every release.",
          },
        ],
      },
    ],
  },
  {
    id: "qa-across-platforms",
    kicker: "Platforms",
    heading: "Quality Assurance Across Mobile Development Technologies",
    tone: "white",
    blocks: [
      {
        type: "p",
        lead: true,
        text: "How an app is built changes what needs testing most. The test strategy follows the architecture, the platforms you support and the devices your users carry.",
      },
      {
        type: "cards",
        columns: 3,
        items: [
          {
            title: "Native iOS apps",
            body: [
              "Focus on supported iOS versions, iPhone and iPad layouts, permissions, Face ID and App Store review requirements.",
            ],
            link: "See [iOS app development](/services/mobile-app-development/ios-app-development).",
          },
          {
            title: "Native Android apps",
            body: [
              "Device fragmentation is the main risk: manufacturers, screen densities, OS versions and battery settings that affect background work.",
            ],
            link: "See [Android app development](/services/mobile-app-development/android-app-development).",
          },
          {
            title: "Flutter apps",
            body: [
              "The UI is consistent across platforms, but plugins, permissions and native integrations still need checking on both iOS and Android.",
            ],
            link: "See [Flutter app development](/services/mobile-app-development/flutter-app-development).",
          },
          {
            title: "React Native apps",
            body: [
              "Test JavaScript logic and the native modules it calls, and watch list and animation performance after upgrades.",
            ],
            link: "See [React Native app development](/services/mobile-app-development/react-native-app-development).",
          },
          {
            title: "Cross-platform apps",
            body: [
              "One codebase, two runtimes: a shared test suite plus platform-specific checks for store rules and hardware features.",
            ],
            link: "See [cross-platform app development](/services/mobile-app-development/cross-platform-app-development).",
          },
        ],
      },
      {
        type: "p",
        text: "Testing depth also depends on the industry. Healthcare and fintech apps need close attention to data handling, sessions and transaction accuracy; e-commerce apps to checkout under load; logistics apps to offline mode and location; education apps to accessibility and weak networks; and enterprise apps to sign-on, roles and internal integrations.",
      },
      {
        type: "p",
        text: "QA connects to every other service. It starts with testable designs from [UI/UX design](/services/app-design-engineering/mobile-app-design), checks the [backend](/services/app-design-engineering/backend-development) and [API integrations](/services/app-design-engineering/api-development) the app relies on, validates builds during [mobile app development](/services/mobile-app-development) and [custom app development](/services/mobile-app-development/custom-app-development), and continues after launch through [maintenance and support](/services/app-lifecycle/app-maintenance) and [app modernization](/services/app-lifecycle/app-modernization), where regression testing protects existing users during each change.",
      },
    ],
  },
  {
    id: "qa-approach",
    kicker: "QA approach",
    heading: "Our Approach to Mobile App Testing and Quality Assurance",
    tone: "dark",
    blocks: [
      {
        type: "p",
        lead: true,
        text: "A structured process turns testing from ad hoc tapping into evidence you can act on.",
      },
      {
        type: "steps",
        items: [
          {
            title: "Requirement and app review",
            body: "We study the app, its users and its riskiest workflows, plus any existing bugs or crash data.",
          },
          {
            title: "Test planning and strategy",
            body: "Scope, the device and OS matrix, test data and the split between manual and automated checks.",
          },
          {
            title: "Test scenario preparation",
            body: "Test cases and exploratory charters, prioritized so the flows that matter most are covered first.",
          },
          {
            title: "Environment setup",
            body: "Test builds, accounts, staging backends and, where in scope, automation in your CI pipeline.",
          },
          {
            title: "Manual and automated execution",
            body: "Planned and exploratory sessions on real and virtual devices, with automated suites on each build.",
          },
          {
            title: "Defect identification and reporting",
            body: "Each issue is logged with steps to reproduce, device details, evidence and a severity rating.",
          },
          {
            title: "Fix verification and regression",
            body: "Fixes are confirmed and related features retested, so nothing else breaks.",
          },
          {
            title: "Final review and release readiness",
            body: "A sign-off checklist and a summary of open issues, so the go/no-go decision is informed.",
          },
        ],
      },
      {
        type: "list",
        columns: 2,
        items: [
          {
            label: "Better visibility into defects,",
            text: "with reproducible reports instead of vague complaints.",
          },
          {
            label: "More consistent experiences",
            text: "across devices, OS versions and screen sizes.",
          },
          {
            label: "Clearer compatibility risk,",
            text: "based on a device matrix that reflects your real users.",
          },
          {
            label: "More reliable workflows",
            text: "for the actions that earn revenue or carry risk.",
          },
          {
            label: "Greater release confidence",
            text: "and better control over regressions from one update to the next.",
          },
          {
            label: "A structured quality process",
            text: "with a written test plan and agreed release criteria. We also test apps built by other teams.",
          },
        ],
      },
      {
        type: "cta",
        text: "Build confidence in your mobile application quality. Tell us about your app and release plans, and we'll recommend a testing approach that fits your risk and schedule.",
        primaryLabel: "Discuss Your Testing Requirements",
        secondaryLabel: "Explore Mobile App Testing",
        secondaryHref: "/services/quality-testing/mobile-app-testing",
      },
    ],
  },
];
