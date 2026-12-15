import { kotlinLanguagePage } from "./longform-kotlin";
import { swiftLanguagePage } from "./longform-swift";
import {
  checkLongformLinks,
  type Card,
  type LabelText,
  type LongformHead,
  type LongformPage,
} from "./longform";

/**
 * /technologies/programming-languages/<language>: seven language pages under
 * the Programming Languages pillar. Created on the user's request (December
 * 15, 2026) after the pillar shipped with "coming soon" cards.
 *
 * Intent: informational, language-focused ("Swift programming language for
 * iOS apps"). Swift, Kotlin and Python already have commercial pages
 * (/ios-development/swift-app-development, /technologies/kotlin-development,
 * /technologies/python-development) targeting "… app development" or
 * "… development services"; these pages explain the language and link to
 * those pages for the service, so the two do not compete.
 *
 * Images: one original code-card hero per language in
 * public/assets/technologies/programming-languages (see ../CREDITS.md). No
 * official logos, clients, statistics or performance claims.
 */

const A = "/assets/technologies/programming-languages";
const DEV = "/services/mobile-app-development";
const PILLAR = "/technologies/programming-languages";

type Table = { caption: string; columns: string[]; rows: string[][] };

type LanguageSpec = {
  slug: string;
  name: string;
  /** SEO title (≤65), meta description (≤160), Open Graph description. */
  title: string;
  description: string;
  ogDescription: string;
  h1: string;
  intro: string[];
  heroAlt: string;
  whatIs: { heading: string; paras: string[]; facts: LabelText[] };
  uses: { heading: string; lead: string; cards: Card[] };
  features: { heading: string; lead: string; items: LabelText[] };
  tools: { heading: string; lead: string; table: Table };
  tradeoffs: { strengths: LabelText[]; considerations: LabelText[] };
  choose: { heading: string; lead: string; items: LabelText[]; table?: Table };
  services: Card[];
  faqs: { q: string; a: string }[];
  cta: { heading: string; body: string };
};

const specs: LanguageSpec[] = [
  // Swift and Kotlin have their own, fuller page modules:
  // ./longform-swift.ts and ./longform-kotlin.ts
  // ───────────────────────────── Java ─────────────────────────────
  {
    slug: "java",
    name: "Java",
    title: "Java for Android and Enterprise App Development | ClickMasters",
    description:
      "How Java is used in Android and enterprise app development today: where it fits, how it works with Kotlin, frameworks, trade-offs and migration.",
    ogDescription:
      "Where Java fits in Android and enterprise app development today, how it works with Kotlin, its tools and trade-offs, and when to choose it.",
    h1: "Java for Android and Enterprise App Development",
    intro: [
      "Java was Android's original language and remains one of the most widely used languages for enterprise backends. Kotlin is now preferred for new Android work, but Java is far from gone.",
      "This guide explains where Java still fits in mobile and software development, how it works alongside Kotlin, the frameworks around it, its trade-offs and when to choose or migrate.",
    ],
    heroAlt:
      "Code card showing a short Java class, in the ClickMasters brand colors",
    whatIs: {
      heading: "What Is Java?",
      paras: [
        "Java is a statically typed, object-oriented language first released in 1995. Java code compiles to bytecode that runs on the Java Virtual Machine (JVM); on Android, that bytecode is converted to run on the Android Runtime.",
        "Java is not the only option for Android. Since 2019 Google has recommended Kotlin for new Android development, and Kotlin and Java interoperate fully, so many apps contain both.",
      ],
      facts: [
        { label: "Stewarded by:", text: "Oracle, with the OpenJDK community." },
        { label: "Typing:", text: "Static and strong, object-oriented." },
        {
          label: "Runs on:",
          text: "The JVM on servers and desktops; the Android Runtime on Android.",
        },
        {
          label: "Main IDEs:",
          text: "Android Studio for Android; IntelliJ IDEA or Eclipse for server code.",
        },
      ],
    },
    uses: {
      heading: "What Is Java Used For Today?",
      lead: "Java's role in mobile products is mostly existing apps and the systems behind them.",
      cards: [
        {
          title: "Established Android apps",
          body: [
            "Maintaining and extending Android apps written in Java, often adding Kotlin for new features.",
          ],
          link: `See [Android app development](${DEV}/android-app-development).`,
        },
        {
          title: "Enterprise backends",
          body: [
            "APIs, integrations and business systems built with Spring and other JVM frameworks.",
          ],
          link: "See [backend development](/services/app-design-engineering/backend-development).",
        },
        {
          title: "Integration with enterprise systems",
          body: [
            "Services that connect mobile apps to ERP, banking, insurance and back-office platforms.",
          ],
          link: "See [enterprise app development](/solutions/enterprise-app-development).",
        },
        {
          title: "Android libraries and SDKs",
          body: [
            "Many Android SDKs are still written in Java and work from Kotlin unchanged.",
          ],
        },
      ],
    },
    features: {
      heading: "Key Features of Java",
      lead: "Java's strengths are stability, tooling and an enormous ecosystem.",
      items: [
        {
          label: "Object-oriented design.",
          text: "Classes, interfaces and inheritance that large teams know well.",
        },
        {
          label: "Mature JVM.",
          text: "Garbage collection, profiling and performance tuning refined over decades.",
        },
        {
          label: "Long-term support releases.",
          text: "LTS versions give enterprises predictable upgrade cycles.",
        },
        {
          label: "Modern language additions.",
          text: "Records, pattern matching, sealed classes and virtual threads in recent versions.",
        },
        {
          label: "Huge library ecosystem.",
          text: "Libraries for almost every integration, protocol and data format.",
        },
        {
          label: "Kotlin interoperability.",
          text: "Java code can be called from Kotlin and vice versa.",
        },
      ],
    },
    tools: {
      heading: "Java Frameworks and Tools",
      lead: "Java is the language; these frameworks and tools are used with it.",
      table: {
        caption: "Common Java frameworks and tools",
        columns: ["Tool or framework", "What it does"],
        rows: [
          ["Android SDK", "Platform APIs for Android apps"],
          [
            "Android Views (XML layouts)",
            "The classic Android UI system used by Java apps",
          ],
          ["Spring and Spring Boot", "Enterprise backend services and APIs"],
          ["Maven and Gradle", "Builds and dependency management"],
          ["JUnit and Mockito", "Unit testing and mocking"],
          [
            "Hibernate and JPA",
            "Database access and object-relational mapping",
          ],
        ],
      },
    },
    tradeoffs: {
      strengths: [
        {
          label: "Stability.",
          text: "Backward compatibility and long-term support.",
        },
        {
          label: "Talent pool.",
          text: "One of the most widely known languages.",
        },
        {
          label: "Enterprise integration.",
          text: "Libraries for most enterprise systems and protocols.",
        },
        {
          label: "Works with Kotlin.",
          text: "No need to choose one or the other in an Android app.",
        },
      ],
      considerations: [
        {
          label: "Verbose for Android.",
          text: "More boilerplate than Kotlin for the same feature.",
        },
        {
          label: "No Jetpack Compose.",
          text: "Compose UIs are written in Kotlin; Java apps use Views.",
        },
        {
          label: "Fewer new Android samples.",
          text: "Documentation and new libraries target Kotlin first.",
        },
        {
          label: "Null handling.",
          text: "Null-pointer errors are not prevented by the type system.",
        },
      ],
    },
    choose: {
      heading: "When to Choose Java, and When to Migrate",
      lead: "Java is a sound choice where it already runs well; for new Android UI work, Kotlin is usually the better default.",
      items: [
        {
          label: "Keep Java",
          text: "for stable Android code that works and rarely changes.",
        },
        {
          label: "Add Kotlin",
          text: "for new screens and features in a Java Android app.",
        },
        {
          label: "Migrate gradually",
          text: "when Java code slows down development or blocks Compose adoption.",
        },
        {
          label: "Use Java on the server",
          text: "when your organization already runs JVM systems and teams.",
        },
      ],
      table: {
        caption: "Java and Kotlin compared for Android",
        columns: ["", "Java", "Kotlin"],
        rows: [
          [
            "Status on Android",
            "Supported, common in older apps",
            "Preferred for new development",
          ],
          [
            "Null safety",
            "Not enforced by the compiler",
            "Built into the type system",
          ],
          ["Modern UI toolkit", "Android Views", "Jetpack Compose or Views"],
          [
            "Asynchronous code",
            "Callbacks, executors, RxJava",
            "Coroutines and Flow",
          ],
        ],
      },
    },
    services: [
      {
        title: "Android app development",
        body: [
          "New Android apps and features, in Kotlin with existing Java maintained.",
        ],
        link: `See [Android app development](${DEV}/android-app-development).`,
      },
      {
        title: "App modernization",
        body: ["Incremental Java-to-Kotlin migration and Compose adoption."],
        link: "See [app modernization](/services/app-lifecycle/app-modernization).",
      },
      {
        title: "Backend and API development",
        body: ["JVM services and integrations behind your apps."],
        link: "See [API development](/services/app-design-engineering/api-development).",
      },
    ],
    faqs: [
      {
        q: "Is Java still used for Android app development?",
        a: "Yes. Java is fully supported on Android and common in established apps. Google recommends Kotlin for new development, and most teams now mix both.",
      },
      {
        q: "Is Java the only language for Android apps?",
        a: "No. Kotlin is the preferred language for modern Android apps, and cross-platform apps use Dart with Flutter or JavaScript and TypeScript with React Native.",
      },
      {
        q: "Should I migrate my Java Android app to Kotlin?",
        a: "Not all at once. A common approach is to write new code in Kotlin and migrate Java files gradually when they need changes.",
      },
      {
        q: "Can Java and Kotlin be used in the same app?",
        a: "Yes. They compile to the same bytecode and call each other directly.",
      },
      {
        q: "What is Java used for besides Android?",
        a: "Enterprise backends, APIs, financial systems, big-data tools and many server applications.",
      },
      {
        q: "Is Java the same as JavaScript?",
        a: "No. Despite the similar names, they are different languages with different runtimes and uses.",
      },
    ],
    cta: {
      heading: "Have a Java App That Needs Work?",
      body: "Tell us about your Java Android app or backend. We will review the codebase, recommend what to keep, what to move to Kotlin and in what order, and outline a plan that keeps your app shipping.",
    },
  },

  // ───────────────────────────── Dart ─────────────────────────────
  {
    slug: "dart",
    name: "Dart",
    title: "Dart Programming Language for Flutter Apps | ClickMasters",
    description:
      "What the Dart programming language is and how it powers Flutter apps: features, compilation, tools, trade-offs and when to choose Dart and Flutter.",
    ogDescription:
      "What Dart is, how it relates to Flutter, its key features, tools and trade-offs, and when Dart and Flutter are the right choice.",
    h1: "Dart Programming Language for Flutter App Development",
    intro: [
      "Dart is the programming language Flutter apps are written in. Dart is the language; Flutter is the UI framework built with it.",
      "This guide explains what Dart is, how it works with Flutter, the features that make it suited to app development, its tools and trade-offs, and when to choose it.",
    ],
    heroAlt:
      "Code card showing a short Flutter widget written in Dart, in the ClickMasters brand colors",
    whatIs: {
      heading: "What Is Dart?",
      paras: [
        "Dart is a client-optimized, statically typed language developed by Google. It compiles ahead of time to native machine code for mobile and desktop releases, uses a just-in-time compiler during development for hot reload, and compiles to JavaScript or WebAssembly for the web.",
        "Dart can be used on its own for command-line and server code, but in practice most Dart code is written for Flutter, Google's framework for building apps from one codebase for iOS, Android, web and desktop.",
      ],
      facts: [
        { label: "Created by:", text: "Google." },
        { label: "Typing:", text: "Static, with sound null safety." },
        {
          label: "Compiles to:",
          text: "Native ARM and x64 code, JavaScript and WebAssembly.",
        },
        {
          label: "Main IDEs:",
          text: "VS Code or Android Studio with the Flutter and Dart plugins.",
        },
      ],
    },
    uses: {
      heading: "What Is Dart Used For?",
      lead: "Dart's main job is building Flutter apps.",
      cards: [
        {
          title: "Cross-platform mobile apps",
          body: ["One Flutter codebase for iOS and Android apps."],
          link: `See [Flutter app development](${DEV}/flutter-app-development).`,
        },
        {
          title: "Custom, branded interfaces",
          body: ["Apps whose design should look the same on every platform."],
        },
        {
          title: "MVPs that need both stores",
          body: ["Launching on iOS and Android at once with one team."],
          link: "See [MVP development](/solutions/mvp-development).",
        },
        {
          title: "Web and desktop from the same code",
          body: [
            "Flutter web and desktop builds for internal tools and companion apps.",
          ],
        },
      ],
    },
    features: {
      heading: "Key Features of Dart",
      lead: "Dart was shaped by what UI development needs.",
      items: [
        {
          label: "Sound null safety.",
          text: "Variables cannot be null unless declared nullable.",
        },
        {
          label: "Hot reload.",
          text: "JIT compilation during development applies code changes in a running app in seconds.",
        },
        {
          label: "Native release builds.",
          text: "Ahead-of-time compilation produces native machine code for release.",
        },
        {
          label: "async/await and isolates.",
          text: "Asynchronous code and separate isolates for heavy background work.",
        },
        {
          label: "Modern language features.",
          text: "Records, patterns and class modifiers since Dart 3.",
        },
        {
          label: "Native interop.",
          text: "Platform channels and FFI to call Swift, Kotlin or C code when needed.",
        },
      ],
    },
    tools: {
      heading: "Dart and Flutter Tools",
      lead: "Dart is the language; these are the framework and tools used with it.",
      table: {
        caption: "Common Dart and Flutter tools",
        columns: ["Tool or framework", "What it does"],
        rows: [
          [
            "Flutter",
            "UI framework and rendering engine for cross-platform apps",
          ],
          ["pub.dev", "Package repository for Dart and Flutter libraries"],
          ["Flutter DevTools", "Debugging, performance and memory profiling"],
          [
            "State management libraries",
            "Riverpod, Bloc, Provider and others for app state",
          ],
          [
            "flutter_test and integration_test",
            "Unit, widget and integration testing",
          ],
          [
            "Platform channels and FFI",
            "Calling native iOS, Android or C code",
          ],
        ],
      },
    },
    tradeoffs: {
      strengths: [
        {
          label: "One codebase.",
          text: "Most UI and logic shared between iOS and Android.",
        },
        {
          label: "Fast iteration.",
          text: "Hot reload speeds up UI development.",
        },
        {
          label: "Consistent UI.",
          text: "Flutter draws its own widgets, so designs look the same everywhere.",
        },
        {
          label: "Approachable language.",
          text: "Familiar to developers who know Java, Kotlin, Swift or TypeScript.",
        },
      ],
      considerations: [
        {
          label: "Tied to Flutter.",
          text: "Dart is rarely used outside Flutter, which narrows hiring.",
        },
        {
          label: "Native features via plugins.",
          text: "Some platform features need Swift or Kotlin code.",
        },
        {
          label: "App size.",
          text: "Flutter apps include the engine, which adds to download size.",
        },
        {
          label: "Platform look.",
          text: "Matching each platform's native look takes deliberate design work.",
        },
      ],
    },
    choose: {
      heading: "When to Choose Dart and Flutter",
      lead: "Choose Dart with Flutter when one team should ship a polished app to both stores.",
      items: [
        {
          label: "You need iOS and Android",
          text: "and want one main codebase.",
        },
        {
          label: "Your design is custom and branded,",
          text: "not tied to each platform's default look.",
        },
        {
          label: "You want fast UI iteration",
          text: "during discovery and MVP work.",
        },
        {
          label: "Your device needs are standard,",
          text: "or covered by maintained plugins.",
        },
      ],
      table: {
        caption: "Dart with Flutter compared with alternatives",
        columns: ["Option", "Best when", "Trade-off"],
        rows: [
          [
            "Dart with Flutter",
            "Custom UI shared across platforms",
            "Dart is mostly used only for Flutter",
          ],
          [
            "TypeScript with React Native",
            "Teams with React and web skills",
            "Uses native components, so UI can differ by platform",
          ],
          [
            "Swift and Kotlin (native)",
            "Deep platform features and native feel",
            "Two codebases",
          ],
        ],
      },
    },
    services: [
      {
        title: "Flutter app development",
        body: ["Cross-platform apps built in Dart with Flutter."],
        link: `See [Flutter app development](${DEV}/flutter-app-development).`,
      },
      {
        title: "Hire Flutter developers",
        body: ["Dart and Flutter developers for your team."],
        link: "See [hire Flutter developers](/hire-developers/flutter-developers).",
      },
      {
        title: "Flutter vs React Native",
        body: ["A comparison of the two leading cross-platform frameworks."],
        link: "See [Flutter vs React Native](/resources/flutter-vs-react-native).",
      },
    ],
    faqs: [
      {
        q: "Is Dart a framework?",
        a: "No. Dart is a programming language. Flutter is the framework, and Flutter apps are written in Dart.",
      },
      {
        q: "What is Dart used for?",
        a: "Mainly for building Flutter apps for iOS, Android, web and desktop. It can also be used for command-line tools and server code.",
      },
      {
        q: "Do I need to learn Dart to use Flutter?",
        a: "Yes. Flutter apps are written in Dart, though developers who know Java, Kotlin, Swift or TypeScript usually find it familiar.",
      },
      {
        q: "Is Dart compiled or interpreted?",
        a: "Both, depending on the stage: JIT compilation during development enables hot reload, and AOT compilation produces native machine code for release builds.",
      },
      {
        q: "Can Flutter apps use native iOS and Android features?",
        a: "Yes, through plugins, or through platform channels that call Swift or Kotlin code written for the app.",
      },
      {
        q: "Is Dart good for backend development?",
        a: "Dart can run on the server, but most teams choose TypeScript, Python, Java or Kotlin for backends because of their larger server ecosystems.",
      },
    ],
    cta: {
      heading: "Planning a Flutter App?",
      body: "Tell us about your app, your design and the device features you need. We will confirm whether Dart and Flutter are the right fit, flag any features that need native code, and outline a practical plan.",
    },
  },

  // ───────────────────────────── JavaScript ─────────────────────────────
  {
    slug: "javascript",
    name: "JavaScript",
    title: "JavaScript for Mobile App Development | ClickMasters",
    description:
      "How JavaScript is used in mobile app development: React Native apps, web frontends and Node.js backends, plus features, tools and trade-offs.",
    ogDescription:
      "How JavaScript is used across React Native apps, web frontends and Node.js backends, its features, tools and trade-offs.",
    h1: "JavaScript for Mobile App Development",
    intro: [
      "JavaScript is the programming language of the web, and through React Native and Node.js it also reaches mobile apps and servers.",
      "This guide explains what JavaScript is, how it differs from React Native and Node.js, where it fits in a mobile product, its tools and trade-offs, and when to use it.",
    ],
    heroAlt:
      "Code card showing a short asynchronous JavaScript function, in the ClickMasters brand colors",
    whatIs: {
      heading: "What Is JavaScript?",
      paras: [
        "JavaScript is a dynamically typed, general-purpose language standardized as ECMAScript, with new language features published every year. Every web browser runs it, which made it the language of interactive web pages.",
        "JavaScript is often confused with the tools built around it. React Native is a framework that uses JavaScript to build native mobile apps. Node.js is a runtime that runs JavaScript on servers. Neither is a language.",
      ],
      facts: [
        {
          label: "Standard:",
          text: "ECMAScript, published yearly by Ecma TC39.",
        },
        {
          label: "Typing:",
          text: "Dynamic; TypeScript adds static types on top.",
        },
        {
          label: "Runs in:",
          text: "Browsers, React Native apps, Node.js and other runtimes.",
        },
        { label: "Common IDE:", text: "Visual Studio Code." },
      ],
    },
    uses: {
      heading: "Where JavaScript Fits in a Mobile Product",
      lead: "One language can cover the app, the admin panel and the API, which is JavaScript's biggest draw.",
      cards: [
        {
          title: "React Native apps",
          body: [
            "Cross-platform iOS and Android apps that render native components.",
          ],
          link: `See [React Native app development](${DEV}/react-native-app-development).`,
        },
        {
          title: "Web frontends and dashboards",
          body: [
            "Admin panels, customer portals and marketing sites with React, Vue or Angular.",
          ],
          link: "See [frontend technologies](/technologies/frontend-technologies).",
        },
        {
          title: "Node.js backends",
          body: [
            "APIs, real-time features and integrations running on Node.js.",
          ],
          link: "See [Node.js development](/technologies/nodejs-development).",
        },
        {
          title: "Hybrid apps",
          body: [
            "Web-technology apps packaged for the stores with tools such as Ionic and Capacitor.",
          ],
          link: "See [hybrid app development](/how-to-build-an-app/hybrid-app-development).",
        },
      ],
    },
    features: {
      heading: "Key Features of JavaScript",
      lead: "JavaScript's design favors flexibility and asynchronous work.",
      items: [
        {
          label: "Event-driven and asynchronous.",
          text: "Promises and async/await for network and I/O work.",
        },
        {
          label: "First-class functions.",
          text: "Functions can be passed and returned, which suits UI and event code.",
        },
        {
          label: "JSON-native.",
          text: "Data from APIs maps directly to JavaScript objects.",
        },
        {
          label: "Runs everywhere.",
          text: "Browsers, mobile apps through React Native, and servers through Node.js.",
        },
        {
          label: "Huge package ecosystem.",
          text: "npm hosts libraries for almost every task.",
        },
        {
          label: "Yearly language updates.",
          text: "New features arrive through the ECMAScript process.",
        },
      ],
    },
    tools: {
      heading: "JavaScript Frameworks, Runtimes and Tools",
      lead: "JavaScript is the language; these are the frameworks, runtimes and tools around it.",
      table: {
        caption: "Common JavaScript frameworks, runtimes and tools",
        columns: ["Tool", "Type", "What it does"],
        rows: [
          [
            "React Native",
            "Mobile framework",
            "Native iOS and Android apps from JavaScript or TypeScript",
          ],
          [
            "Expo",
            "Mobile platform",
            "Tooling, builds and updates for React Native apps",
          ],
          [
            "React, Vue, Angular",
            "Web frameworks",
            "Web frontends and dashboards",
          ],
          ["Node.js", "Runtime", "Runs JavaScript on servers"],
          ["npm", "Package manager", "Installing and managing libraries"],
          ["Jest and Testing Library", "Testing", "Unit and component tests"],
        ],
      },
    },
    tradeoffs: {
      strengths: [
        {
          label: "One language across the stack.",
          text: "Mobile, web and backend teams share skills and code.",
        },
        {
          label: "Large community.",
          text: "Many developers, libraries and answers.",
        },
        {
          label: "Fast iteration.",
          text: "Fast refresh in React Native and quick web feedback loops.",
        },
        {
          label: "Code sharing with the web.",
          text: "Business logic and validation can be shared.",
        },
      ],
      considerations: [
        {
          label: "Dynamic typing.",
          text: "Type errors surface at runtime; most teams add TypeScript.",
        },
        {
          label: "Dependency risk.",
          text: "Many small packages need auditing and updates.",
        },
        {
          label: "Native features.",
          text: "React Native apps still need Swift or Kotlin modules for some features.",
        },
        {
          label: "Heavy computation.",
          text: "CPU-intensive work needs native code or careful design.",
        },
      ],
    },
    choose: {
      heading: "When to Use JavaScript",
      lead: "JavaScript fits best where one team works across web, mobile and backend. For large codebases, use it through TypeScript.",
      items: [
        {
          label: "Your team already knows React",
          text: "and wants to build mobile apps.",
        },
        {
          label: "You want shared code",
          text: "between a web app and mobile apps.",
        },
        {
          label: "Your backend is Node.js,",
          text: "or real-time features matter.",
        },
        {
          label: "You are building a small app or prototype",
          text: "where TypeScript's setup is not yet worth it.",
        },
      ],
    },
    services: [
      {
        title: "React Native app development",
        body: ["Cross-platform apps in JavaScript and TypeScript."],
        link: `See [React Native app development](${DEV}/react-native-app-development).`,
      },
      {
        title: "Node.js development",
        body: ["APIs and backends running on Node.js."],
        link: "See [Node.js development](/technologies/nodejs-development).",
      },
      {
        title: "Hire React Native developers",
        body: ["JavaScript and TypeScript mobile developers for your team."],
        link: "See [hire React Native developers](/hire-developers/react-native-developers).",
      },
    ],
    faqs: [
      {
        q: "Can JavaScript be used to build mobile apps?",
        a: "Yes. React Native uses JavaScript or TypeScript to build iOS and Android apps with native components. Hybrid frameworks such as Ionic also use web technologies.",
      },
      {
        q: "Is React Native a programming language?",
        a: "No. React Native is a framework. Its apps are written in JavaScript or TypeScript.",
      },
      {
        q: "Is Node.js a programming language?",
        a: "No. Node.js is a runtime that runs JavaScript outside the browser, mainly on servers.",
      },
      {
        q: "Should I use JavaScript or TypeScript?",
        a: "For most production apps, TypeScript: it adds static types that catch errors early and make large codebases easier to maintain, while running as JavaScript.",
      },
      {
        q: "Is JavaScript the same as Java?",
        a: "No. They are different languages with different designs, runtimes and uses.",
      },
      {
        q: "Are JavaScript apps slower than native apps?",
        a: "For most business and consumer apps, a well-built React Native app performs well. Graphics-heavy or computation-heavy features may need native code.",
      },
    ],
    cta: {
      heading: "Building With JavaScript or React Native?",
      body: "Tell us about your app, your web platform and your team. We will recommend how to use JavaScript and TypeScript across mobile, web and backend, and outline a practical plan.",
    },
  },

  // ───────────────────────────── TypeScript ─────────────────────────────
  {
    slug: "typescript",
    name: "TypeScript",
    title: "TypeScript for App Development | ClickMasters",
    description:
      "What TypeScript is and how it is used in app development: React Native, web dashboards and Node.js APIs, plus features, tools and trade-offs.",
    ogDescription:
      "What TypeScript is, how it relates to JavaScript, where it is used in mobile and web apps, its features, tools and trade-offs.",
    h1: "TypeScript for Mobile and Web App Development",
    intro: [
      "TypeScript is JavaScript with static types. It has become the default way to write large JavaScript applications, from React Native apps to Node.js APIs.",
      "This guide explains what TypeScript is, how it turns into JavaScript, where it is used, its key features and tools, its trade-offs, and when to choose it.",
    ],
    heroAlt:
      "Code card showing a typed TypeScript interface and function, in the ClickMasters brand colors",
    whatIs: {
      heading: "What Is TypeScript?",
      paras: [
        "TypeScript is an open-source language developed by Microsoft and first released in 2012. It is a superset of JavaScript: valid JavaScript is valid TypeScript, with optional type annotations added on top.",
        "TypeScript does not run as-is in most environments. Its types are checked during development, then removed when the code is transformed into JavaScript, by the TypeScript compiler or by build tools. Some runtimes can now strip types directly, but the code that runs is still JavaScript.",
      ],
      facts: [
        { label: "Created by:", text: "Microsoft." },
        {
          label: "Typing:",
          text: "Static, structural, checked at development and build time.",
        },
        {
          label: "Runs as:",
          text: "JavaScript, in browsers, React Native apps and Node.js.",
        },
        { label: "Common IDE:", text: "Visual Studio Code." },
      ],
    },
    uses: {
      heading: "What Is TypeScript Used For?",
      lead: "TypeScript is used wherever JavaScript is, especially in large, long-lived codebases.",
      cards: [
        {
          title: "React Native apps",
          body: [
            "Typed components, navigation and API models in cross-platform apps.",
          ],
          link: `See [React Native app development](${DEV}/react-native-app-development).`,
        },
        {
          title: "SaaS dashboards and web apps",
          body: ["React, Next.js and Angular frontends with typed data."],
          link: "See [SaaS app development](/solutions/saas-app-development).",
        },
        {
          title: "Node.js APIs",
          body: ["Typed backend services and integrations."],
          link: "See [Node.js development](/technologies/nodejs-development).",
        },
        {
          title: "Shared types across the stack",
          body: [
            "One set of data models shared by the app, the dashboard and the API.",
          ],
          link: "See [API development](/services/app-design-engineering/api-development).",
        },
      ],
    },
    features: {
      heading: "Key Features of TypeScript",
      lead: "TypeScript's value comes from catching mistakes before code runs.",
      items: [
        {
          label: "Static type checking.",
          text: "Errors such as wrong property names or missing fields are caught while writing code.",
        },
        {
          label: "Interfaces and type aliases.",
          text: "Describe the shape of data from APIs, forms and storage.",
        },
        {
          label: "Generics.",
          text: "Reusable, type-safe functions and components.",
        },
        {
          label: "Type inference.",
          text: "Many types are worked out automatically, keeping code concise.",
        },
        {
          label: "Editor support.",
          text: "Autocompletion, inline errors and safe renaming across a project.",
        },
        {
          label: "Gradual adoption.",
          text: "JavaScript projects can add TypeScript file by file.",
        },
      ],
    },
    tools: {
      heading: "TypeScript Frameworks and Tools",
      lead: "TypeScript is the language; these are the frameworks and tools used with it.",
      table: {
        caption: "Common TypeScript frameworks and tools",
        columns: ["Tool or framework", "What it does"],
        rows: [
          ["TypeScript compiler (tsc)", "Type checking and JavaScript output"],
          [
            "React Native and Expo",
            "Cross-platform mobile apps with TypeScript templates",
          ],
          ["Angular", "Web framework written for TypeScript"],
          [
            "React and Next.js",
            "Web frontends and dashboards with first-class TypeScript support",
          ],
          ["Node.js frameworks", "Express, Fastify and NestJS for typed APIs"],
          [
            "Schema validation libraries",
            "Runtime checks for data that types cannot guarantee",
          ],
        ],
      },
    },
    tradeoffs: {
      strengths: [
        {
          label: "Fewer runtime errors.",
          text: "Many bugs are caught before testing.",
        },
        {
          label: "Readable data contracts.",
          text: "Types document what data looks like.",
        },
        {
          label: "Safer refactoring.",
          text: "Large changes show every place that must be updated.",
        },
        {
          label: "Same ecosystem.",
          text: "Works with existing JavaScript libraries.",
        },
      ],
      considerations: [
        {
          label: "No runtime guarantees.",
          text: "Types disappear at runtime, so API data still needs validation.",
        },
        {
          label: "Build step.",
          text: "Code must be type-checked and transformed.",
        },
        {
          label: "Type definitions.",
          text: "Some libraries have incomplete or outdated types.",
        },
        {
          label: "Learning curve.",
          text: "Advanced types can become complex.",
        },
      ],
    },
    choose: {
      heading: "When to Choose TypeScript",
      lead: "Choose TypeScript for almost any JavaScript project expected to grow or last.",
      items: [
        {
          label: "Your app will be maintained for years",
          text: "or by more than a few developers.",
        },
        {
          label: "You share data models",
          text: "between a mobile app, a dashboard and an API.",
        },
        {
          label: "You use Angular,",
          text: "which is built around TypeScript.",
        },
        {
          label: "You are building with React Native or Node.js",
          text: "and want fewer runtime surprises.",
        },
      ],
      table: {
        caption: "TypeScript compared with JavaScript",
        columns: ["", "JavaScript", "TypeScript"],
        rows: [
          ["Typing", "Dynamic", "Static, checked before running"],
          ["Runs as", "JavaScript", "JavaScript, after types are removed"],
          ["Build step", "Optional", "Usually required"],
          ["Best fit", "Small apps and scripts", "Large, long-lived codebases"],
        ],
      },
    },
    services: [
      {
        title: "React Native app development",
        body: ["Cross-platform apps written in TypeScript."],
        link: `See [React Native app development](${DEV}/react-native-app-development).`,
      },
      {
        title: "Backend development",
        body: ["Typed Node.js APIs and services."],
        link: "See [backend development](/services/app-design-engineering/backend-development).",
      },
      {
        title: "SaaS app development",
        body: ["Typed dashboards, APIs and mobile companions."],
        link: "See [SaaS app development](/solutions/saas-app-development).",
      },
    ],
    faqs: [
      {
        q: "What is TypeScript?",
        a: "TypeScript is JavaScript with optional static types, developed by Microsoft. It is checked during development and turned into JavaScript to run.",
      },
      {
        q: "Does TypeScript run in the browser or on phones?",
        a: "Not directly in most cases. Its types are removed and the result is JavaScript, which browsers, React Native and Node.js run.",
      },
      {
        q: "Can React Native apps use TypeScript?",
        a: "Yes. React Native and Expo provide TypeScript templates, and most new React Native projects use it.",
      },
      {
        q: "Is TypeScript better than JavaScript?",
        a: "For large or long-lived projects, usually yes, because it catches errors earlier and makes refactoring safer. For small scripts, plain JavaScript can be enough.",
      },
      {
        q: "Does TypeScript make an app faster?",
        a: "No. TypeScript affects development, not runtime speed, because the code that runs is JavaScript.",
      },
      {
        q: "Can I add TypeScript to an existing JavaScript project?",
        a: "Yes. Projects can adopt TypeScript gradually, one file at a time.",
      },
    ],
    cta: {
      heading: "Building a TypeScript App or Platform?",
      body: "Tell us about your mobile app, dashboard or API. We will recommend how to structure TypeScript across your stack, share types between apps and services, and outline a practical plan.",
    },
  },

  // ───────────────────────────── Python ─────────────────────────────
  {
    slug: "python",
    name: "Python",
    title: "Python for Mobile App Backends and AI | ClickMasters",
    description:
      "How Python supports mobile apps: backend APIs, data processing, AI and machine learning, plus frameworks, trade-offs and where Python does not fit.",
    ogDescription:
      "How Python supports mobile apps through backends, data and AI, its frameworks and trade-offs, and where it is not the right choice.",
    h1: "Python for Mobile App Backends, Data and AI",
    intro: [
      "Python is one of the most popular programming languages in the world, but in mobile products its role is behind the app: APIs, data processing, automation and AI.",
      "This guide explains what Python is, how it supports mobile apps, its frameworks and tools, its trade-offs, and why it is not a standard language for native iOS or Android interfaces.",
    ],
    heroAlt:
      "Code card showing a short Python API endpoint, in the ClickMasters brand colors",
    whatIs: {
      heading: "What Is Python?",
      paras: [
        "Python is a dynamically typed, general-purpose language known for readable syntax and a large standard library. Optional type hints add static checking with tools such as mypy.",
        "Python is not a standard language for native iOS or Android user interfaces. Projects such as Kivy and BeeWare exist, but production mobile apps are almost always written in Swift, Kotlin or a cross-platform framework, with Python running on the server.",
      ],
      facts: [
        { label: "Stewarded by:", text: "The Python Software Foundation." },
        { label: "Typing:", text: "Dynamic, with optional type hints." },
        {
          label: "Runs on:",
          text: "Servers, cloud functions, data platforms and developer machines.",
        },
        { label: "Common IDEs:", text: "VS Code, PyCharm, Jupyter notebooks." },
      ],
    },
    uses: {
      heading: "How Python Supports Mobile Apps",
      lead: "The app on the phone calls Python services that do the heavy work.",
      cards: [
        {
          title: "Backend APIs",
          body: ["REST and GraphQL APIs built with Django or FastAPI."],
          link: "See [Python development](/technologies/python-development).",
        },
        {
          title: "AI and machine learning",
          body: [
            "Recommendation, prediction, search and language features served to the app.",
          ],
          link: "See [AI-powered mobile applications](/solutions/ai-mobile-app-development).",
        },
        {
          title: "Data processing and reporting",
          body: ["Pipelines that clean, combine and analyze app data."],
        },
        {
          title: "Automation and integrations",
          body: [
            "Scheduled jobs, document and image processing, and connections to other systems.",
          ],
          link: "See [API development](/services/app-design-engineering/api-development).",
        },
      ],
    },
    features: {
      heading: "Key Features of Python",
      lead: "Python's strengths are productivity and its data ecosystem.",
      items: [
        {
          label: "Readable syntax.",
          text: "Code that is quick to write, review and hand over.",
        },
        {
          label: "Batteries included.",
          text: "A large standard library for files, networking, dates and more.",
        },
        {
          label: "Data and AI libraries.",
          text: "pandas, NumPy, scikit-learn, PyTorch and TensorFlow.",
        },
        {
          label: "Mature web frameworks.",
          text: "Django, FastAPI and Flask for APIs and admin tools.",
        },
        {
          label: "Async support.",
          text: "async/await for I/O-heavy services.",
        },
        {
          label: "Type hints.",
          text: "Optional static typing for larger codebases.",
        },
      ],
    },
    tools: {
      heading: "Python Frameworks and Tools",
      lead: "Python is the language; these frameworks and tools are used with it.",
      table: {
        caption:
          "Common Python frameworks and tools for mobile backends and AI",
        columns: ["Tool or framework", "What it does"],
        rows: [
          [
            "Django",
            "Full web framework with ORM, admin and security features",
          ],
          ["FastAPI", "Typed, asynchronous API framework"],
          ["Celery", "Background jobs and scheduled tasks"],
          ["pandas and NumPy", "Data analysis and numerical work"],
          [
            "PyTorch, TensorFlow, scikit-learn",
            "Training and running machine learning models",
          ],
          [
            "coremltools and LiteRT converters",
            "Preparing models for on-device use on iOS and Android",
          ],
        ],
      },
    },
    tradeoffs: {
      strengths: [
        {
          label: "Fast development.",
          text: "Readable code and mature frameworks.",
        },
        {
          label: "Leading AI ecosystem.",
          text: "Most machine learning work starts in Python.",
        },
        {
          label: "Admin and back-office tools.",
          text: "Django's admin speeds up internal tools.",
        },
        { label: "Large talent pool.", text: "Widely taught and widely used." },
      ],
      considerations: [
        {
          label: "Not for native mobile UIs.",
          text: "The app itself is built in another language.",
        },
        {
          label: "CPU-heavy work.",
          text: "Hot paths may need optimized libraries, workers or another language.",
        },
        {
          label: "Dynamic typing.",
          text: "Large codebases benefit from type hints and checks.",
        },
        {
          label: "Deployment.",
          text: "Dependencies and environments need careful packaging.",
        },
      ],
    },
    choose: {
      heading: "When to Choose Python for Your App",
      lead: "Choose Python for the services behind your app when data, AI or fast backend development matter.",
      items: [
        {
          label: "Your app relies on AI or machine learning",
          text: "such as recommendations or predictions.",
        },
        {
          label: "You need data processing or reporting",
          text: "on top of app activity.",
        },
        {
          label: "You want a backend and admin quickly,",
          text: "for example with Django.",
        },
        {
          label: "Your team already works in Python",
          text: "for data or operations.",
        },
      ],
      table: {
        caption: "Python compared with other backend options",
        columns: ["Option", "Best when", "Trade-off"],
        rows: [
          [
            "Python",
            "AI, data and rapid backend development",
            "Not used for native app UIs",
          ],
          [
            "TypeScript with Node.js",
            "Shared types with React Native or web apps",
            "Weaker data and AI ecosystem",
          ],
          [
            "Java or Kotlin",
            "JVM-based enterprise systems",
            "More setup for small services",
          ],
        ],
      },
    },
    services: [
      {
        title: "Python development",
        body: ["Python backends, APIs and integrations for mobile apps."],
        link: "See [Python development](/technologies/python-development).",
      },
      {
        title: "AI-powered mobile applications",
        body: [
          "AI features served by Python and used in native or cross-platform apps.",
        ],
        link: "See [AI-powered mobile applications](/solutions/ai-mobile-app-development).",
      },
      {
        title: "Backend development",
        body: ["APIs, data and infrastructure behind your app."],
        link: "See [backend development](/services/app-design-engineering/backend-development).",
      },
    ],
    faqs: [
      {
        q: "Can Python be used to build mobile apps?",
        a: "Python is used behind mobile apps for backends, data and AI. Frameworks such as Kivy and BeeWare can build app UIs, but they are uncommon for production iOS and Android apps.",
      },
      {
        q: "Is Python used for iOS or Android development?",
        a: "Not for native app interfaces, which use Swift on iOS and Kotlin or Java on Android. Python commonly powers the APIs and services those apps call.",
      },
      {
        q: "What is Python used for in mobile app development?",
        a: "Backend APIs, AI and machine learning features, data processing, reporting, automation and integrations.",
      },
      {
        q: "Django or FastAPI for a mobile backend?",
        a: "Django suits projects that benefit from its built-in admin, ORM and conventions. FastAPI suits lightweight, typed, asynchronous APIs. Both are mature choices.",
      },
      {
        q: "Can Python AI models run on the phone?",
        a: "Models trained in Python can be converted for on-device use, for example with Core ML on iOS or LiteRT on Android. The app code that runs them is Swift or Kotlin.",
      },
      {
        q: "Is Python fast enough for app backends?",
        a: "For most API and data workloads, yes, especially with async frameworks and optimized libraries. CPU-heavy paths may need extra design.",
      },
    ],
    cta: {
      heading: "Need a Python Backend or AI Features?",
      body: "Tell us about your app, your data and the AI or backend features you need. We will recommend how Python fits alongside your mobile app and outline a practical plan.",
    },
  },
];

/** All seven languages, for sibling links (Swift and Kotlin are built in their own modules). */
const LANGUAGES = [
  { name: "Swift", slug: "swift" },
  { name: "Kotlin", slug: "kotlin" },
  ...specs,
];

function buildPage(spec: LanguageSpec): {
  head: LongformHead;
  page: LongformPage;
} {
  const path = `${PILLAR}/${spec.slug}`;
  const others = LANGUAGES.filter((s) => s.slug !== spec.slug);
  const hero = {
    src: `${A}/programming-languages-${spec.slug}-code-card.webp`,
    alt: spec.heroAlt,
    width: 1600,
    height: 900,
  };

  return {
    head: {
      section: "technologies",
      navLabel: spec.name,
      eyebrow: "Technology stack · Programming languages",
      h1: spec.h1,
      intro: spec.intro,
    },
    page: {
      path,
      breadcrumbName: spec.name,
      parents: [{ name: "Programming Languages", path: PILLAR }],
      hero: {
        image: hero,
        cta: {
          primaryLabel: "Discuss Your App Development Project",
          secondaryLabel: `Why ${spec.name}`,
          secondaryHref: "#what-is",
        },
        trust: [
          "NDA before you share details",
          "Reply within 24 hours",
          "You own the code and app store accounts",
        ],
      },
      sections: [
        {
          id: "what-is",
          kicker: spec.name,
          heading: spec.whatIs.heading,
          tone: "white",
          blocks: [
            ...spec.whatIs.paras.map((text, i) => ({
              type: "p" as const,
              lead: i === 0,
              text,
            })),
            { type: "list", columns: 2, items: spec.whatIs.facts },
          ],
        },
        {
          id: "uses",
          kicker: "Use cases",
          heading: spec.uses.heading,
          tone: "cream",
          blocks: [
            { type: "p", lead: true, text: spec.uses.lead },
            { type: "cards", columns: 2, items: spec.uses.cards },
          ],
        },
        {
          id: "features",
          kicker: "Features",
          heading: spec.features.heading,
          tone: "white",
          blocks: [
            { type: "p", lead: true, text: spec.features.lead },
            { type: "list", columns: 2, items: spec.features.items },
          ],
        },
        {
          id: "tools",
          kicker: "Ecosystem",
          heading: spec.tools.heading,
          tone: "cream",
          blocks: [
            { type: "p", lead: true, text: spec.tools.lead },
            { type: "table", ...spec.tools.table },
          ],
        },
        {
          id: "tradeoffs",
          kicker: "Trade-offs",
          heading: `${spec.name} Strengths and Considerations`,
          tone: "dark",
          blocks: [
            {
              type: "p",
              lead: true,
              text: `No language is right for every project. These are the main strengths of ${spec.name}, and the points to plan for.`,
            },
            {
              type: "cards",
              columns: 2,
              items: [
                {
                  title: "Strengths",
                  body: [],
                  bullets: spec.tradeoffs.strengths,
                },
                {
                  title: "Considerations",
                  body: [],
                  bullets: spec.tradeoffs.considerations,
                },
              ],
            },
          ],
        },
        {
          id: "when-to-choose",
          kicker: "Choosing",
          heading: spec.choose.heading,
          tone: "white",
          blocks: [
            { type: "p", lead: true, text: spec.choose.lead },
            { type: "list", columns: 1, items: spec.choose.items },
            ...(spec.choose.table
              ? [{ type: "table" as const, ...spec.choose.table }]
              : []),
            {
              type: "p",
              text: `Compare all seven languages in our [programming languages guide](${PILLAR}), or read about ${others
                .slice(0, 3)
                .map((o) => `[${o.name}](${PILLAR}/${o.slug})`)
                .join(", ")} and ${others
                .slice(3)
                .map((o) => `[${o.name}](${PILLAR}/${o.slug})`)
                .join(", ")}.`,
            },
          ],
        },
        {
          id: "clickmasters",
          kicker: "Working with us",
          heading: `How ClickMasters Works With ${spec.name}`,
          tone: "cream",
          blocks: [
            {
              type: "p",
              lead: true,
              text: `We recommend ${spec.name} when it fits the product, and explain the trade-offs before work begins. Every project starts with an NDA, a reply within 24 hours and full ownership of your code and app store accounts.`,
            },
            { type: "cards", columns: 3, items: spec.services },
            {
              type: "cta",
              text: "Not sure which language fits your app? Tell us about the product and we will recommend a stack.",
            },
          ],
        },
      ],
      faqHeading: `${spec.name} FAQs`,
      faqs: spec.faqs,
      finalCta: {
        primaryLabel: "Get a Custom App Development Quote",
        heading: spec.cta.heading,
        body: spec.cta.body,
        points: [
          "Share your idea under NDA",
          "Get a recommended stack with trade-offs",
          "Hear back within 24 hours",
        ],
        secondaryLabel: "Talk to Our Development Team",
        secondaryHref: "/contact",
      },
      schema: {
        name: spec.h1,
        serviceType: "Mobile application development",
        description: spec.ogDescription,
        image: hero.src,
        parent: { name: "Programming Languages", path: PILLAR },
      },
    },
  };
}

export type LanguagePageEntry = ReturnType<typeof buildPage> & {
  slug: string;
  title: string;
  description: string;
  ogDescription: string;
  heroAlt: string;
};

export const languagePages: LanguagePageEntry[] = [
  swiftLanguagePage,
  kotlinLanguagePage,
  ...specs.map((spec) => ({
    ...buildPage(spec),
    slug: spec.slug,
    title: spec.title,
    description: spec.description,
    ogDescription: spec.ogDescription,
    heroAlt: spec.heroAlt,
  })),
];

for (const entry of languagePages) checkLongformLinks(entry.page);
