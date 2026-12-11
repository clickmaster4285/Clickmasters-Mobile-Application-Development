import { checkLongformLinks, type LongformPage } from "./longform";

/**
 * /services/app-lifecycle/app-maintenance: app maintenance and support
 * service page under the App Lifecycle Services category. Content from the
 * App Maintenance & Support SEO package (December 11, 2026), published at the
 * page's existing URL (the package's Option A). Title, description, OG, H1
 * and intro live on the LandingPage entry in services-engineering.ts.
 *
 * Images: public/assets/services/maintenance (see CREDITS.md there).
 * Facts and tools come from the previous version of this page. No SLAs,
 * response times, uptime figures, named plans or prices; response
 * expectations are agreed per engagement. Security upkeep is explicitly not
 * a penetration test. No case studies yet (/case-studies returns 410), so
 * that section is left out rather than shipped as a placeholder.
 */
const img = (name: string, alt: string, width = 1200, height = 675) => ({
  src: `/assets/services/maintenance/${name}.webp`,
  alt,
  width,
  height,
});

const PATH = "/services/app-lifecycle/app-maintenance";

export const maintenanceLongform: LongformPage = {
  path: PATH,
  breadcrumbName: "App Maintenance & Support",
  parents: [
    { name: "App Lifecycle Services", path: "/services/app-lifecycle" },
  ],
  hero: {
    image: img(
      "mobile-app-maintenance-services-hero",
      "Developer typing on a laptop with code open in an editor, maintaining a mobile app",
    ),
    cta: {
      primaryLabel: "Get App Maintenance Support",
      secondaryLabel: "Explore Maintenance Services",
      secondaryHref: "#maintenance-services",
    },
    trust: [
      "NDA before you share details",
      "Reply within 24 hours",
      "We maintain apps other teams built",
    ],
  },
  sections: [
    {
      id: "what-is-maintenance",
      kicker: "Overview",
      heading: "What Are Mobile App Maintenance and Support Services?",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Mobile app maintenance is the planned technical work that keeps a released app working: fixing defects, updating it for new operating systems and devices, replacing outdated libraries, improving speed and keeping store listings compliant.",
        },
        {
          type: "p",
          text: "App support is the responsive side: investigating issues users or your team report, diagnosing what went wrong and getting a fix out. Good application maintenance and support combines both, so problems are fixed quickly and fewer of them happen.",
        },
        {
          type: "p",
          text: "Maintenance continues after launch because an app depends on many things you don't control:",
        },
        {
          type: "list",
          items: [
            {
              label: "Operating system updates.",
              text: "Each new iOS and Android version can change permissions, background behavior, notifications or UI components. An app that worked last month can crash or misbehave after users update their phones.",
            },
            {
              label: "Store requirements.",
              text: "Google Play requires apps to target a recent Android API level, and Apple updates its review guidelines and privacy rules. If an app falls behind, you may be blocked from publishing even a small fix.",
            },
            {
              label: "New devices and screens.",
              text: "New screen sizes, foldables and tablets can expose layout problems.",
            },
            {
              label: "APIs and third-party services.",
              text: "Payment, maps, analytics and sign-in providers deprecate old SDK versions and API endpoints, sometimes on short notice.",
            },
            {
              label: "User expectations.",
              text: "Users compare your app with the best apps on their phone. Slow screens and old bugs show up in reviews.",
            },
          ],
        },
        {
          type: "p",
          text: "The business case is simple: maintenance protects the money already spent building the app. Skipping it doesn't save that cost; it postpones it, usually until something breaks at the worst possible time.",
        },
      ],
    },
    {
      id: "maintenance-services",
      kicker: "Services",
      heading: "Our Mobile App Maintenance Services",
      tone: "white",
      blocks: [
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "Mobile App Bug Fixing",
              image: img(
                "mobile-app-bug-fixing",
                "Developer at night holding a phone in front of a laptop and monitor full of code while debugging an app",
              ),
              body: [
                "We identify, reproduce and fix crashes, errors and broken workflows. Crash reports from tools such as Firebase Crashlytics or Sentry are reviewed and grouped by how many users they affect, so the most damaging issues are fixed first. Each fix is tested before release, and we look for the root cause rather than patching symptoms.",
              ],
            },
            {
              title: "App Performance Optimization",
              image: img(
                "app-performance-monitoring-dashboard",
                "Analytics dashboard showing performance metrics and charts on a screen",
              ),
              body: [
                "Performance tends to slip over time as features are added. We profile and fix slow cold starts, sluggish screen loads, high memory use, battery drain, slow or excessive network calls and unnecessary background work. Changes are measured before and after, so you can see the improvement instead of taking it on trust.",
              ],
            },
            {
              title: "App Updates and Version Management",
              body: [
                "We plan and prepare releases: version numbering, release notes, build signing, phased rollouts and backward compatibility with older app versions still in use. We test against the iOS and Android betas each year so your app is ready when the new OS version ships, not weeks after.",
              ],
            },
            {
              title: "Third-Party Integration Maintenance",
              body: [
                "Apps rely on outside services, and each one changes on its own schedule. We keep your integrations current and working, including payment gateways, maps and location services, sign-in providers, push notifications, CRM and ERP connections, analytics tools and cloud services. That means upgrading SDKs before old versions are retired, adapting to API changes and fixing integrations that break.",
              ],
            },
            {
              title: "iOS App Maintenance",
              body: [
                "Upkeep for native iPhone and iPad apps, timed around each year's iOS release.",
              ],
              bullets: [
                {
                  text: "Compatibility updates for each new iOS version and Xcode release",
                },
                {
                  text: "Fixes for iPhone- and iPad-specific issues, such as layouts, multitasking and permissions",
                },
                {
                  text: "Maintenance of Swift codebases, including SwiftUI and UIKit screens, and dependency updates through Swift Package Manager",
                },
                {
                  text: "App Store release support: TestFlight builds, privacy labels, privacy manifests and review responses",
                },
                {
                  text: "Stability and performance work for iOS, using App Store Connect metrics and Xcode tools",
                },
              ],
              link: "Older Objective-C apps that need a language migration are better served by our [app modernization services](/services/app-lifecycle/app-modernization).",
            },
            {
              title: "Android App Maintenance",
              body: [
                "Upkeep for native Android apps across manufacturers, devices and Google Play's yearly requirements.",
              ],
              bullets: [
                {
                  text: "Target SDK upgrades to meet Google Play's annual API-level requirement",
                },
                {
                  text: "Device-specific fixes for manufacturers' battery management, screen shapes and OS customizations",
                },
                {
                  text: "Maintenance of Kotlin and Java codebases, including Gradle and Android Gradle Plugin upgrades",
                },
                {
                  text: "Google Play release support: staged rollouts, data safety form updates and policy changes",
                },
                {
                  text: "Stability work guided by Play Console vitals such as crash and ANR (app not responding) rates",
                },
              ],
              link: "See how we [publish to Google Play](/android-development/publish-to-google-play).",
            },
            {
              title: "Security Maintenance",
              image: img(
                "app-updates-version-management",
                "Software updater screen warning that old versions can expose devices to security risks",
              ),
              body: [
                "Security maintenance keeps known risks from building up. It includes updating vulnerable dependencies (using tools such as Dependabot, Renovate or Snyk), rotating certificates and keys, reviewing how the app handles sign-in, sessions and tokens, how it stores data on the device, and fixing security-related bugs. We follow relevant platform and dependency announcements and use the OWASP MASVS as a reference for mobile security practice.",
                "This is ongoing security upkeep, not a formal penetration test or compliance audit. If you need one, we can prepare the app and fix the findings from your chosen security firm.",
              ],
            },
            {
              title: "Backend and API Maintenance",
              image: img(
                "backend-api-maintenance",
                "Developer working at a desk with three monitors in a dark room, maintaining backend systems",
              ),
              body: [
                "Many app problems start on the server. We maintain the backend your app depends on: fixing API errors, keeping endpoints compatible with older app versions, responding to third-party API changes, maintaining databases and server-side code, and investigating communication failures between the app and backend.",
              ],
              link: "For larger backend projects, see our [mobile backend development](/services/app-design-engineering/backend-development) and [API development and integration](/services/app-design-engineering/api-development) services.",
            },
            {
              title: "App UI and Compatibility Updates",
              body: [
                "We keep the interface consistent as devices and OS versions change: layouts on new screen sizes, support for dark mode and larger text, updated system components, and visual fixes reported by users.",
              ],
              link: "Larger redesigns are handled with our [mobile app design](/services/app-design-engineering/mobile-app-design) team.",
            },
            {
              title: "Ongoing Technical Support",
              body: [
                "Support covers investigating issues your team or users report, diagnosing whether the cause is the app, the backend or a third party, and planning the fix. Severity levels and response expectations are agreed at the start of the engagement, so everyone knows how urgent issues are handled.",
                "Small enhancements can fit within maintenance; larger features are scoped separately.",
              ],
            },
          ],
        },
        {
          type: "cta",
          text: "Need a fix, an OS update or a team to look after your app long term? Tell us what you're seeing and we'll recommend where to start.",
          primaryLabel: "Get App Maintenance Support",
          secondaryLabel: "Discuss Your Application",
          secondaryHref: "/contact",
        },
      ],
    },
    {
      id: "maintenance-types",
      kicker: "Maintenance types",
      heading: "Types of Mobile App Maintenance",
      tone: "cream",
      blocks: [
        {
          type: "image",
          photo: img(
            "four-types-of-app-maintenance",
            "The four types of mobile app maintenance: corrective, adaptive, perfective and preventive, with examples of each",
            1600,
            900,
          ),
        },
        {
          type: "table",
          caption: "The four types of mobile app maintenance",
          columns: ["Type", "What it means", "When you need it", "Example"],
          rows: [
            [
              "Corrective",
              "Fixing bugs and defects found after release",
              "Whenever users hit crashes or errors",
              "Checkout fails for users on one Android version; the bug is reproduced, fixed and released",
            ],
            [
              "Adaptive",
              "Updating the app for new OS versions, devices, APIs and store rules",
              "Every year, and whenever a provider deprecates something",
              "Raising the Android target SDK before Google Play's deadline; moving to a new payment SDK version",
            ],
            [
              "Perfective",
              "Improving features, usability and performance",
              "Continuously, guided by analytics and feedback",
              "Cutting a slow home screen's load time; simplifying a sign-up form users abandon",
            ],
            [
              "Preventive",
              "Reducing the risk of future problems",
              "On a regular schedule",
              "Updating outdated libraries, adding tests around fragile code, documenting the build process",
            ],
          ],
        },
        {
          type: "p",
          text: "Most apps need all four. Corrective work is unavoidable; adaptive work is driven by the calendar; perfective and preventive work are what keep an app from slowly declining.",
        },
      ],
    },
    {
      id: "technologies",
      kicker: "Technologies",
      heading: "Applications and Technologies We Maintain",
      tone: "white",
      blocks: [
        {
          type: "list",
          items: [
            {
              label: "Native iOS apps.",
              text: "Swift codebases, including SwiftUI and UIKit, with Xcode upgrades and Swift Package Manager dependencies. The main yearly task is readiness for the new iOS release and App Store requirements. Related: [iOS app development](/services/mobile-app-development/ios-app-development).",
            },
            {
              label: "Native Android apps.",
              text: "Kotlin and Java codebases with Gradle builds. The main yearly task is the target SDK upgrade, plus device-specific fixes across manufacturers. Related: [Android app development](/services/mobile-app-development/android-app-development).",
            },
            {
              label: "Flutter apps.",
              text: "Flutter SDK and Dart upgrades, plus plugin updates on both platforms. Breaking changes in plugins are the most common maintenance task. Related: [Flutter app development](/services/mobile-app-development/flutter-app-development).",
            },
            {
              label: "React Native apps.",
              text: "React Native version upgrades, native module compatibility and JavaScript dependency updates. Falling several versions behind makes upgrades much harder, so regular small upgrades are cheaper. Related: [React Native development](/services/mobile-app-development/react-native-app-development).",
            },
            {
              label: "Cross-platform apps.",
              text: "Shared code plus two sets of platform requirements. Fixes have to be verified on both iOS and Android, and native SDKs updated in both projects. Related: [cross-platform app development](/services/mobile-app-development/cross-platform-app-development).",
            },
            {
              label: "Apps connected to web backends and APIs.",
              text: "Backend changes have to stay compatible with older app versions still installed on users' phones. We version APIs and coordinate app and server releases so neither side breaks the other.",
            },
          ],
        },
        {
          type: "p",
          text: "If your app is built on an older framework such as Cordova, Ionic or Xamarin, or is too far behind to update safely, a modernization project may cost less over time than continued patching. See [app modernization](/services/app-lifecycle/app-modernization).",
        },
      ],
    },
    {
      id: "process",
      kicker: "Process",
      heading: "Our App Maintenance Process",
      tone: "cream",
      blocks: [
        {
          type: "image",
          photo: img(
            "mobile-app-maintenance-process",
            "Eight-step app maintenance process from application assessment to ongoing review",
            1600,
            900,
          ),
        },
        {
          type: "steps",
          items: [
            {
              title: "Application assessment",
              body: "We learn what the app does, who uses it, how it's released and what problems you're seeing now.",
            },
            {
              title: "Codebase and technical review",
              body: "We review the source code, build process, dependencies, store accounts and monitoring. You receive a written list of risks ranked by urgency. If someone else built the app, we document how it works.",
            },
            {
              title: "Issue identification and prioritization",
              body: "Crashes, bugs, outdated dependencies and upcoming OS or store deadlines are ranked by impact on users and the business.",
            },
            {
              title: "Maintenance planning",
              body: "We agree on scope, release rhythm and how issues of different severity are handled.",
            },
            {
              title: "Bug fixes and technical improvements",
              body: "Fixes, updates and improvements are made in priority order, in a stable build pipeline (for example Fastlane with GitHub Actions or Bitrise).",
            },
            {
              title: "Testing and quality verification",
              body: "Each change is tested, along with regression checks on critical flows, before release. For a larger QA effort, see our [mobile app testing and QA services](/services/quality-testing/mobile-app-testing).",
            },
            {
              title: "Release and deployment support",
              body: "Builds go out through TestFlight, Firebase App Distribution and staged store rollouts, and are watched for new crashes after release.",
            },
            {
              title: "Ongoing maintenance review",
              body: "Regular summaries show what changed, what was found and which OS or policy deadlines are coming, so the next cycle is planned rather than rushed.",
            },
          ],
        },
        {
          type: "p",
          text: "You can also see [how we work across a full project](/resources/app-development-process).",
        },
        {
          type: "image",
          photo: img(
            "app-codebase-technical-review",
            "Two people reviewing an app's code and technical details together on a laptop",
          ),
        },
      ],
    },
    {
      id: "proactive-vs-reactive",
      kicker: "Approach",
      heading: "Proactive vs Reactive App Maintenance",
      tone: "white",
      blocks: [
        {
          type: "table",
          caption: "Reactive and proactive app maintenance compared",
          columns: ["", "Reactive maintenance", "Proactive maintenance"],
          rows: [
            [
              "Trigger",
              "Something has already gone wrong",
              "A known risk or upcoming change",
            ],
            [
              "Typical work",
              "Fixing reported bugs, resolving unexpected issues, repairing broken integrations, post-release defects",
              "Reviewing dependencies, planning OS and SDK updates, spotting technical risks, reviewing performance, keeping documentation current",
            ],
            ["Timing", "Unplanned, often urgent", "Scheduled"],
            [
              "Cost pattern",
              "Unpredictable, with spikes",
              "Steady and easier to budget",
            ],
            [
              "Risk to users",
              "Users are already affected",
              "Problems are caught before users see them",
            ],
          ],
        },
        {
          type: "p",
          text: "Reactive work never disappears, because bugs will still happen. But an app maintained only reactively tends to accumulate problems until a forced update (a new OS version or a store deadline) turns into an emergency. A balanced strategy reserves capacity for urgent fixes while scheduling preventive work every cycle. That keeps the app reliable and makes costs predictable.",
        },
      ],
    },
    {
      id: "industries",
      kicker: "Industries",
      heading: "App Maintenance for Different Industries",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "What needs maintaining depends on what the app does and what data it handles.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Healthcare:",
              text: "keeping appointment and messaging flows reliable, maintaining integrations with healthcare systems, and keeping sensitive data out of logs and caches. See [healthcare app development](/industries/healthcare-app-development).",
            },
            {
              label: "FinTech and financial services:",
              text: "payment and banking SDK updates, authentication and session security, and fast fixes when transactions fail. See [fintech app development](/industries/fintech-app-development).",
            },
            {
              label: "E-commerce and retail:",
              text: "checkout and payment upkeep, performance before peak sales periods, and catalog and inventory sync. See [e-commerce app development](/industries/ecommerce-app-development).",
            },
            {
              label: "Education and e-learning:",
              text: "video and content delivery, progress sync across devices, and compatibility with older devices students may use. See [education app development](/industries/education-app-development).",
            },
            {
              label: "Logistics and transportation:",
              text: "background location, offline mode and maps SDK updates as OS location rules tighten. See [logistics app development](/industries/logistics-app-development).",
            },
            {
              label: "Real estate:",
              text: "map search, listing data feeds and image performance. See [real estate app development](/industries/real-estate-app-development).",
            },
            {
              label: "Travel and hospitality:",
              text: "booking and payment integrations, notifications and seasonal traffic peaks. See [travel app development](/industries/travel-app-development).",
            },
            {
              label: "Enterprise applications:",
              text: "single sign-on, mobile device management compatibility and internal system integrations. See [enterprise app development](/solutions/enterprise-app-development).",
            },
          ],
        },
      ],
    },
    {
      id: "problems",
      kicker: "Common problems",
      heading: "Common Problems That Require App Maintenance",
      tone: "white",
      blocks: [
        {
          type: "table",
          caption:
            "Common app problems and how ongoing maintenance addresses them",
          columns: ["Problem", "How ongoing maintenance addresses it"],
          rows: [
            [
              "Crashes and unexpected errors",
              "Daily crash-report review, grouped by impact, with root-cause fixes",
            ],
            [
              "Login and authentication problems",
              "Sign-in SDK updates, token and session fixes, testing of reset and MFA flows",
            ],
            [
              "Payment processing failures",
              "Payment SDK upgrades, sandbox testing, error handling and retry fixes",
            ],
            [
              "Outdated dependencies",
              "Scheduled dependency reviews with automated alerts for vulnerable libraries",
            ],
            [
              "API integration failures",
              "Monitoring API error rates, adapting to provider changes, keeping app and backend compatible",
            ],
            [
              "Slow performance",
              "Profiling and fixing slow screens, memory use and network calls",
            ],
            [
              "OS compatibility issues",
              "Testing against iOS and Android betas before public release",
            ],
            [
              "Push notification failures",
              "Certificate and key upkeep, permission changes, notification channel updates",
            ],
            [
              "Data sync problems",
              "Fixing offline and conflict handling, and backend sync logic",
            ],
            [
              "Features broken after updates",
              "Regression testing before every release, with staged rollouts to limit impact",
            ],
            [
              "UI layout inconsistencies",
              "Fixes for new screen sizes, dark mode and large text",
            ],
            [
              "App Store and Google Play requirements",
              "Tracking target API deadlines, privacy manifests, data safety forms and policy changes",
            ],
          ],
        },
      ],
    },
    {
      id: "cost",
      kicker: "Cost",
      heading: "Mobile App Maintenance Cost",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Maintenance cost depends on the app, so we don't quote a fixed price before seeing it. The main factors are:",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Application size and complexity:",
              text: "more screens, roles and business rules mean more to maintain.",
            },
            {
              label: "Number of features and integrations:",
              text: "every third-party service is another thing that changes over time.",
            },
            {
              label: "Supported platforms:",
              text: "iOS, Android, tablets and web each add update and testing work.",
            },
            {
              label: "Codebase quality:",
              text: "a well-structured, tested codebase is cheaper to maintain than one with no tests and outdated libraries.",
            },
            {
              label: "Backend architecture:",
              text: "whether maintenance includes servers, databases and APIs, or only the app.",
            },
            {
              label: "Frequency of updates:",
              text: "how often you want to release fixes and improvements.",
            },
            {
              label: "Security and compatibility requirements:",
              text: "apps handling payments or sensitive data need closer dependency and security upkeep.",
            },
            {
              label: "Bug-fixing needs:",
              text: "a stable app needs less corrective work than one with a backlog of known issues.",
            },
            {
              label: "Support scope:",
              text: "ongoing monthly support or project-based work, and how quickly different severities need a response.",
            },
          ],
        },
        {
          type: "p",
          text: "The right budget becomes clear after an onboarding review of the code, builds and backlog. For general budget planning, see our [mobile app cost guide](/cost-pricing).",
        },
        {
          type: "cta",
          text: "Want a scope you can budget for? We start with a review of your code, builds and backlog.",
          primaryLabel: "Request an Application Assessment",
          secondaryLabel: "Explore App Modernization",
          secondaryHref: "/services/app-lifecycle/app-modernization",
        },
      ],
    },
    {
      id: "monthly-vs-on-demand",
      kicker: "Engagement",
      heading: "Monthly vs On-Demand App Maintenance",
      tone: "white",
      blocks: [
        {
          type: "table",
          caption: "Monthly and on-demand app maintenance compared",
          columns: ["", "Monthly maintenance", "On-demand maintenance"],
          rows: [
            [
              "What it covers",
              "Planned, recurring work: OS and SDK updates, dependency reviews, crash triage, small improvements and agreed support",
              "A specific task: one bug fix, one update, an urgent issue or a one-time improvement",
            ],
            [
              "Best for",
              "Live apps with active users, revenue or integrations; apps that release regularly",
              "Stable apps with few changes; one-off fixes; trying a new team before a longer arrangement",
            ],
            [
              "Strengths",
              "Predictable budget, continuity, proactive work, the same team knows your code",
              "Pay only for what you need, no ongoing commitment",
            ],
            [
              "Trade-offs",
              "Committed budget each month",
              "Each request starts from scratch; preventive work tends to be skipped; urgent work is harder to schedule",
            ],
          ],
        },
        {
          type: "p",
          text: "Many businesses start with an on-demand task, such as fixing a crash or meeting a store deadline, then move to a recurring arrangement once the app is stable. The right arrangement is agreed after we've reviewed your app.",
        },
        {
          type: "image",
          photo: img(
            "maintenance-planning-review-meeting",
            "Team meeting around a conference table with laptops, planning an app maintenance cycle",
          ),
        },
      ],
    },
    {
      id: "why-clickmasters",
      kicker: "Why ClickMasters",
      heading: "Why Choose ClickMasters Mobile Development Company?",
      tone: "dark",
      // Moved out of the services grid so every card row pairs evenly.
      aside: img(
        "ongoing-mobile-app-technical-support",
        "Support team member wearing a headset at a computer, ready to help with technical issues",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Maintenance works best with a team that knows how apps are built, released and supported, and that tells you plainly what it finds.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "A structured approach.",
              text: "Every engagement starts with an onboarding audit and a written risk list, followed by an agreed release rhythm and regular reports.",
            },
            {
              label: "We build mobile apps, so we know how they break.",
              text: "Our maintenance team works alongside our [mobile app development services](/services/mobile-app-development), across native iOS and Android, Flutter and React Native.",
            },
            {
              label: "Platform-specific upkeep.",
              text: "We track the yearly iOS and Android releases, Google Play's target API deadlines and App Store privacy requirements, and test against betas before they ship.",
            },
            {
              label: "The app and the backend.",
              text: "We can maintain the APIs and servers behind your app, not just the code on the phone.",
            },
            {
              label: "Quality-focused updates.",
              text: "Every change is tested, released through staged rollouts and monitored afterward.",
            },
            {
              label: "We take over apps others built.",
              text: "We document the app, stabilize the build and keep it shipping.",
            },
            {
              label: "Clear communication, and you stay in control.",
              text: "You keep ownership of your code and store accounts. We sign an NDA before you share details and reply to inquiries within 24 hours.",
            },
          ],
        },
      ],
    },
  ],
  faqHeading: "Mobile App Maintenance: Frequently Asked Questions",
  faqs: [
    {
      q: "What are mobile app maintenance services?",
      a: "Mobile app maintenance services keep a released app working well over time. They include bug fixing, updates for new iOS and Android versions, dependency and security updates, performance improvements, integration upkeep and technical support.",
    },
    {
      q: "Why does a mobile application need ongoing maintenance?",
      a: "Because the environment around the app keeps changing. New OS versions, new devices, store policy deadlines, retired SDKs and changing APIs can all break an app that hasn't been touched, and users expect regular improvements.",
    },
    {
      q: "What is included in app maintenance and support?",
      a: "Typically crash and bug fixing, OS and SDK compatibility updates, dependency and security updates, store compliance, performance work, backend and integration upkeep, small enhancements and investigation of reported issues. The exact scope is agreed for each app.",
    },
    {
      q: "How much do mobile app maintenance services cost?",
      a: "It depends on the app's size, platforms, code quality, backend, integrations, update frequency and how quickly issues need a response. We recommend a scope after reviewing your app rather than quoting a fixed price up front.",
    },
    {
      q: "How often should a mobile application be updated?",
      a: "At minimum once a year for the new iOS and Android versions and Google Play's target API requirement. Most active apps release fixes and improvements every few weeks to every couple of months, depending on usage and how fast the product is changing.",
    },
    {
      q: "Can you maintain an existing app developed by another company?",
      a: "Yes, and it's common. We start with an audit of the code, build process and dependencies, document what we find, and flag blockers such as a broken build or outdated framework up front. We'll need repository access, store console roles, signing credentials and access to crash reporting and backend environments.",
    },
    {
      q: "Do you provide iOS and Android app maintenance?",
      a: "Yes. We maintain native iOS apps in Swift and native Android apps in Kotlin or Java, covering OS compatibility, store requirements, device-specific bugs and performance.",
    },
    {
      q: "Can you maintain Flutter and React Native applications?",
      a: "Yes. That includes Flutter SDK and plugin upgrades, React Native version upgrades, native module compatibility and fixes that have to be verified on both platforms.",
    },
    {
      q: "Can you fix bugs in an existing mobile application?",
      a: "Yes. We reproduce each issue, find the root cause, fix and test it, then release it through a staged rollout. If the app has many open bugs, we rank them by user impact first.",
    },
    {
      q: "What is the difference between app maintenance and app support?",
      a: "Maintenance is planned work that keeps the app healthy, such as updates, dependency upgrades and performance improvements. Support is responsive work: investigating and resolving issues as they're reported. Most apps need both.",
    },
    {
      q: "What are the four types of software maintenance?",
      a: "Corrective (fixing bugs), adaptive (updating for new environments such as OS versions and APIs), perfective (improving features and performance) and preventive (reducing future risk, such as updating libraries and adding tests).",
    },
    {
      q: "Can app maintenance improve application performance?",
      a: "Yes. Profiling usually finds a handful of slow screens, heavy network calls or memory problems that can be fixed. Measuring before and after shows the actual improvement.",
    },
    {
      q: "Do mobile apps need maintenance after launch?",
      a: "Yes. The first weeks after launch usually surface bugs no test caught, and the yearly OS and store changes mean an unmaintained app will eventually stop working properly or be blocked from updating.",
    },
    {
      q: "Can you maintain mobile app APIs and backend systems?",
      a: "Yes. We fix API errors, keep the backend compatible with older app versions, adapt to third-party API changes and maintain server-side code and databases.",
    },
    {
      q: "What is the difference between monthly and on-demand maintenance?",
      a: "Monthly maintenance is an ongoing arrangement with planned work every cycle and agreed support. On-demand maintenance covers individual tasks as they come up. Monthly suits apps that are actively used and updated; on-demand suits stable apps with occasional needs.",
    },
  ],
  finalCta: {
    primaryLabel: "Get App Maintenance Support",
    heading: "Keep Your App Current and Stable",
    body: "Whether you need an urgent fix, help meeting a store deadline, or a team to take long-term responsibility for an app someone else built, we'll start with a clear assessment and a plan you can budget for.",
    points: [
      "Share your app details under NDA",
      "Get a written list of risks ranked by urgency",
      "Hear back within 24 hours",
    ],
    secondaryLabel: "Discuss Your Application",
    secondaryHref: "/contact",
  },
  schema: {
    name: "Mobile App Maintenance and Support Services",
    serviceType: "Mobile application maintenance and technical support",
    description:
      "Ongoing maintenance and support for iOS, Android, Flutter and React Native apps: bug fixing, OS and SDK updates, performance optimization, security maintenance, backend and integration upkeep, and technical support.",
    image:
      "/assets/services/maintenance/mobile-app-maintenance-services-hero.webp",
    parent: { name: "App Lifecycle Services", path: "/services/app-lifecycle" },
  },
};

checkLongformLinks(maintenanceLongform);
