/**
 * Technology stack shown in the Technologies mega menu and on /technologies.
 *
 * `href` points to the most relevant existing page. Technologies that
 * already have a service, guide or solution page link there instead of
 * getting a duplicate /technologies/* page (e.g. Flutter, React Native,
 * Swift, AI). Items without a page of their own link to their category
 * section on /technologies, which describes how each one is used.
 */
export type TechItem = { name: string; href: string; blurb: string };
export type TechCategory = {
  id: string;
  label: string;
  intro: string;
  items: TechItem[];
};

const hub = (id: string) => `/technologies#${id}`;

export const techStack: TechCategory[] = [
  {
    id: "languages",
    label: "Programming Languages",
    intro:
      "We pick the language from the platform and the job: native languages for platform-heavy apps, shared languages where one codebase serves both stores, and server languages that fit the team that will maintain them.",
    items: [
      {
        name: "Swift",
        href: "/ios-development/swift-app-development",
        blurb:
          "Apple's language for native iPhone, iPad and Apple Watch apps, with SwiftUI or UIKit for the interface.",
      },
      {
        name: "Kotlin",
        href: "/technologies/kotlin-development",
        blurb:
          "The default language for modern Android, also used for shared logic with Kotlin Multiplatform and on the server.",
      },
      {
        name: "Java",
        href: "/technologies/programming-languages/java",
        blurb:
          "Still common in established Android codebases and JVM backends; we maintain Java code and migrate it to Kotlin incrementally.",
      },
      {
        name: "Dart",
        href: "/services/mobile-app-development/flutter-app-development",
        blurb:
          "The language behind Flutter, used for one shared codebase that ships to iOS and Android.",
      },
      {
        name: "JavaScript",
        href: "/technologies/programming-languages/javascript",
        blurb:
          "Used across React Native apps, web admin panels and Node.js services, usually through TypeScript.",
      },
      {
        name: "TypeScript",
        href: "/technologies/programming-languages/typescript",
        blurb:
          "Typed JavaScript we default to for React Native, Next.js dashboards and Node.js APIs, so shared models stay consistent.",
      },
      {
        name: "Python",
        href: "/technologies/python-development",
        blurb:
          "Backend services, data processing and machine-learning work that supports a mobile product.",
      },
    ],
  },
  {
    id: "mobile-frameworks",
    label: "Mobile Frameworks",
    intro:
      "Native when the product leans on platform features, cross-platform when the same product ships to both stores. The choice is made per product, not per agency habit.",
    items: [
      {
        name: "Flutter",
        href: "/services/mobile-app-development/flutter-app-development",
        blurb:
          "Google's UI toolkit for a single Dart codebase with its own rendering engine on iOS and Android.",
      },
      {
        name: "React Native",
        href: "/services/mobile-app-development/react-native-app-development",
        blurb:
          "Native apps written in React and TypeScript, often with Expo, sharing skills with a web team.",
      },
      {
        name: "Ionic",
        href: "/how-to-build-an-app/hybrid-app-development",
        blurb:
          "Web-technology apps in a native shell; a fit for content and forms-driven apps, less so for heavy native features.",
      },
      {
        name: ".NET MAUI",
        href: "/technologies/mobile-frameworks#dotnet-maui",
        blurb:
          "Microsoft's cross-platform C# framework, relevant for organizations with existing .NET and Xamarin code.",
      },
      {
        name: "Native iOS",
        href: "/services/mobile-app-development/ios-app-development",
        blurb:
          "Swift and SwiftUI apps with full access to HealthKit, Apple Pay, widgets and Live Activities.",
      },
      {
        name: "Native Android",
        href: "/services/mobile-app-development/android-app-development",
        blurb:
          "Kotlin and Jetpack Compose apps published through Google Play's testing tracks.",
      },
    ],
  },
  {
    id: "frontend",
    label: "Frontend Technologies",
    intro:
      "Most mobile products also need a web surface: an admin panel, a customer portal or a marketing site. We build those alongside the app.",
    items: [
      {
        name: "React.js",
        href: "/technologies/frontend-technologies#react-js",
        blurb:
          "Component-based web interfaces for dashboards and portals; shares patterns with React Native.",
      },
      {
        name: "Next.js",
        href: "/technologies/frontend-technologies#next-js",
        blurb:
          "React framework for fast, SEO-friendly websites and server-rendered admin tools.",
      },
      {
        name: "Angular",
        href: "/technologies/frontend-technologies#angular",
        blurb:
          "TypeScript framework common in enterprise web apps; we integrate with and extend existing Angular front ends.",
      },
      {
        name: "Vue.js",
        href: "/technologies/frontend-technologies#vue-js",
        blurb:
          "Progressive framework for lightweight web interfaces and existing Vue codebases.",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend Technologies",
    intro:
      "The backend holds accounts, data, payments and integrations. We choose a stack your team can run after launch, and design the API around what the app actually needs.",
    items: [
      {
        name: "Node.js",
        href: "/technologies/nodejs-development",
        blurb:
          "JavaScript and TypeScript APIs, real-time features and integrations behind mobile apps.",
      },
      {
        name: "Laravel",
        href: "/technologies/backend-technologies#laravel",
        blurb:
          "PHP framework for APIs and admin panels, often where a business already runs PHP systems.",
      },
      {
        name: "Python",
        href: "/technologies/python-development",
        blurb:
          "APIs, background jobs and data or AI services written in Python.",
      },
      {
        name: ".NET",
        href: "/technologies/backend-technologies#dotnet",
        blurb:
          "C# services and APIs for organizations standardized on Microsoft technology.",
      },
      {
        name: "Django",
        href: "/technologies/python-development",
        blurb:
          "Batteries-included Python framework with an admin interface out of the box.",
      },
      {
        name: "Express.js",
        href: "/technologies/nodejs-development",
        blurb: "Minimal Node.js web framework for REST APIs and webhooks.",
      },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & Infrastructure",
    intro:
      "We deploy to the cloud your organization already uses where possible, with infrastructure as code, monitoring and environments for development, staging and production.",
    items: [
      {
        name: "AWS",
        href: "/technologies/aws-development",
        blurb:
          "Compute, storage, auth and messaging services for mobile backends at any scale.",
      },
      {
        name: "Microsoft Azure",
        href: "/technologies/cloud-infrastructure#microsoft-azure",
        blurb:
          "Cloud hosting and identity for companies built around Microsoft 365 and Entra ID.",
      },
      {
        name: "Google Cloud",
        href: "/technologies/cloud-infrastructure#google-cloud",
        blurb:
          "Cloud Run, Cloud SQL and data services; a natural pair with Firebase.",
      },
      {
        name: "Firebase",
        href: "/technologies/firebase-development",
        blurb:
          "Auth, Firestore, Cloud Messaging, Crashlytics and Remote Config for fast-moving apps.",
      },
      {
        name: "Docker",
        href: "/technologies/cloud-infrastructure#docker",
        blurb:
          "Containers that make backend services run the same way on a laptop and in production.",
      },
      {
        name: "Kubernetes",
        href: "/technologies/cloud-infrastructure#kubernetes",
        blurb:
          "Container orchestration for larger service fleets; used when the workload justifies the operations cost.",
      },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    intro:
      "The data model outlives the first release. We choose the database from the shape of the data, the queries the app needs and how it must sync offline.",
    items: [
      {
        name: "PostgreSQL",
        href: "/technologies/databases#postgresql",
        blurb:
          "Our default relational database for transactional data, reporting and strong consistency.",
      },
      {
        name: "MySQL",
        href: "/technologies/databases#mysql",
        blurb:
          "Widely deployed relational database, common in existing PHP and Laravel systems.",
      },
      {
        name: "MongoDB",
        href: "/technologies/databases#mongodb",
        blurb:
          "Document database for flexible, nested data such as catalogs and content.",
      },
      {
        name: "Firebase Firestore",
        href: "/technologies/firebase-development",
        blurb:
          "Real-time document database with offline sync built into the mobile SDKs.",
      },
      {
        name: "Redis",
        href: "/technologies/databases#redis",
        blurb:
          "In-memory store for caching, sessions, rate limits and job queues.",
      },
    ],
  },
  {
    id: "emerging",
    label: "Emerging Technologies",
    intro:
      "We add newer technology when it solves a real problem for your users, and we say so when it does not.",
    items: [
      {
        name: "Artificial Intelligence",
        href: "/solutions/ai-mobile-app-development",
        blurb:
          "AI features in mobile apps: assistants, smart search, recommendations and document understanding.",
      },
      {
        name: "Machine Learning",
        href: hub("emerging"),
        blurb:
          "On-device models with Core ML, ML Kit and TensorFlow Lite, or server-side models behind an API.",
      },
      {
        name: "Internet of Things (IoT)",
        href: hub("emerging"),
        blurb:
          "Companion apps that pair with devices over Bluetooth LE or Wi-Fi and sync with the cloud.",
      },
      {
        name: "Blockchain Development",
        href: hub("emerging"),
        blurb:
          "Wallet connections and on-chain integrations where a ledger is genuinely part of the product.",
      },
      {
        name: "Generative AI",
        href: "/solutions/ai-mobile-app-development",
        blurb:
          "LLM-powered features with retrieval, guardrails, cost controls and evaluation.",
      },
    ],
  },
];
