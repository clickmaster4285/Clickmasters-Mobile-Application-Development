import type { LandingPage } from "./types";

export const technologyPages: LandingPage[] = [
  // 1. Kotlin
  {
    section: "technologies",
    slug: "kotlin-development",
    navLabel: "Kotlin Development",
    navBlurb: "Coroutines, Compose, Multiplatform, and server-side Kotlin",
    title: "Kotlin App Development Services | ClickMasters",
    description:
      "Kotlin app development for Android, shared Multiplatform logic, and Ktor or Spring services, plus Java-to-Kotlin migration for older codebases.",
    h1: "Kotlin app development, from the phone to the server",
    eyebrow: "Kotlin development",
    primaryKeyword: "kotlin app development",
    secondaryKeywords: [
      "kotlin developers",
      "kotlin coroutines and flow",
      "ktor backend development",
      "java to kotlin migration",
      "server-side kotlin",
    ],
    serviceType: "Kotlin app development",
    intro: [
      "Kotlin is no longer just the language Android apps happen to be written in. The same language now runs UI code on Android, shared business logic on iOS through Kotlin Multiplatform, and production web services through Ktor and Spring Boot. ClickMasters offers Kotlin app development for teams that want to use that reach deliberately: one language, one set of idioms, and in some cases one module of tested code serving several platforms.",
      "This page is about the language and its ecosystem: concurrency with coroutines and Flow, declarative UI with Compose, code sharing across platforms, server-side Kotlin, and moving an older Java codebase forward without a freeze. If you mainly need a native Android app shipped to Google Play, our Android service page covers that work end to end.",
    ],
    overview: {
      heading: "Why Kotlin is worth choosing on purpose",
      paragraphs: [
        "Kotlin's type system makes nullability explicit, so a whole class of crashes is caught by the compiler instead of a user. Sealed types model screen state and API results exhaustively, data classes remove boilerplate, and extension functions keep utility code readable. The K2 compiler in Kotlin 2.x brought faster builds and a cleaner foundation for the tooling built on top of it.",
        "Structured concurrency is the other big reason. Coroutines tie background work to a scope, so leaving a screen or cancelling a request actually stops the work beneath it. Flow gives you cold and hot streams with back-pressure-friendly operators, which is how we model database queries, socket messages, and UI state without callback chains.",
        "The trade-off is that Kotlin's reach varies by target. On Android and the JVM it is first-class. On iOS, Kotlin Multiplatform is stable for shared logic, and Compose Multiplatform can share UI too, but Swift interop still needs care and the iOS team has to be comfortable consuming a Kotlin-built framework. We are candid about where sharing pays off and where native Swift is simpler.",
      ],
    },
    problems: {
      heading: "Kotlin problems we are asked to solve",
      items: [
        {
          title: "Coroutines used like threads",
          body: "GlobalScope launches, swallowed exceptions, and blocking calls on the main dispatcher. The code compiles, but leaks and freezes appear under load. We restore structured scopes and proper dispatchers.",
        },
        {
          title: "Business logic written twice",
          body: "Validation, pricing rules, and sync logic implemented separately in Swift and Kotlin drift apart, and bugs get fixed on one platform only.",
        },
        {
          title: "A half-migrated Java codebase",
          body: "Kotlin files call Java classes that return platform types, so null-safety guarantees disappear at the boundary. Annotating the Java side and migrating by module fixes it.",
        },
        {
          title: "Slow Gradle builds",
          body: "Kapt-based annotation processing, a single giant module, and outdated plugins. Moving to KSP, splitting modules, and enabling the configuration cache usually helps more than new hardware.",
        },
        {
          title: "Backend and app speaking different languages",
          body: "The API contract lives in a document nobody updates. With Kotlin on both sides, request and response models can be shared and checked by the compiler.",
        },
      ],
    },
    features: {
      heading: "What our Kotlin development covers",
      items: [
        {
          title: "Coroutines and Flow architecture",
          body: "Lifecycle-aware scopes, StateFlow for UI state, SharedFlow for one-off events, and tests written with runTest and Turbine so timing bugs show up in CI.",
        },
        {
          title: "Jetpack Compose and Compose Multiplatform",
          body: "Declarative UI on Android, and shared Compose screens on iOS and desktop where a common interface makes sense for the product.",
        },
        {
          title: "Kotlin Multiplatform shared modules",
          body: "Networking with Ktor client, persistence with SQLDelight or Room, serialization with kotlinx.serialization, and domain rules compiled for Android and iOS from one codebase.",
        },
        {
          title: "Swift-friendly iOS interop",
          body: "Shared APIs designed for Swift callers, with SKIE or KMP-NativeCoroutines to expose suspend functions and Flow as async/await and AsyncSequence.",
        },
        {
          title: "Server-side Kotlin",
          body: "Lightweight services in Ktor, or Spring Boot when you need its ecosystem, with Exposed or jOOQ for data access and coroutines end to end.",
        },
        {
          title: "Java interop and migration",
          body: "Nullability annotations on Java code, file-by-file conversion with review rather than blind auto-conversion, and tests that pin behavior before each change.",
        },
        {
          title: "Build and code quality",
          body: "Gradle Kotlin DSL, version catalogs, convention plugins, KSP, Detekt, and ktlint enforced in CI.",
        },
      ],
    },
    process: {
      heading: "How a Kotlin engagement runs",
      steps: [
        {
          title: "Assess the codebase and targets",
          body: "We review existing Kotlin or Java code, build times, and test coverage, and confirm which platforms the code needs to reach.",
        },
        {
          title: "Decide what to share",
          body: "For multiplatform work, we draw the line between shared logic and native UI explicitly, module by module, with the iOS team in the room.",
        },
        {
          title: "Set up the build",
          body: "Gradle structure, convention plugins, KSP, static analysis, and CI that builds every target on every pull request.",
        },
        {
          title: "Build in vertical slices",
          body: "Each feature lands with its shared logic, platform UI, and tests together, so integration problems surface in days rather than months.",
        },
        {
          title: "Migrate incrementally",
          body: "Java modules move to Kotlin when they are being changed anyway, keeping releases flowing instead of pausing for a rewrite.",
        },
        {
          title: "Hand over or keep building",
          body: "Architecture notes, coding conventions, and a walkthrough for your engineers, or continued development with your team.",
        },
      ],
    },
    technologies: {
      heading: "The Kotlin ecosystem we work in",
      groups: [
        {
          label: "Language and concurrency",
          items: [
            "Kotlin 2.x (K2 compiler)",
            "kotlinx.coroutines",
            "Flow and StateFlow",
            "kotlinx.serialization",
            "kotlinx-datetime",
          ],
        },
        {
          label: "UI and multiplatform",
          items: [
            "Jetpack Compose",
            "Compose Multiplatform",
            "Kotlin Multiplatform",
            "Ktor client",
            "SQLDelight",
            "Koin",
            "SKIE",
          ],
        },
        {
          label: "Server-side",
          items: [
            "Ktor server",
            "Spring Boot",
            "Exposed",
            "jOOQ",
            "PostgreSQL",
          ],
        },
        {
          label: "Build and testing",
          items: [
            "Gradle Kotlin DSL",
            "KSP",
            "Kotest",
            "MockK",
            "Turbine",
            "Detekt",
            "ktlint",
          ],
        },
      ],
    },
    useCases: {
      heading: "Where Kotlin earns its place",
      items: [
        {
          title: "Shared logic for native iOS and Android apps",
          body: "Keep SwiftUI and Compose for the interface while sharing networking, caching, and business rules in one tested module.",
          href: "/services/mobile-app-development/cross-platform-app-development",
        },
        {
          title: "Modernizing a Java Android app",
          body: "Move to Kotlin, coroutines, and Compose incrementally, with no feature freeze.",
          href: "/services/app-lifecycle/app-modernization",
        },
        {
          title: "Offline-first field apps",
          body: "Flow-backed local databases and background sync that keep working when coverage drops.",
          href: "/industries/logistics-app-development",
        },
        {
          title: "Rule-heavy financial products",
          body: "Sealed types and exhaustive checks make complex state such as payments and approvals harder to get wrong.",
          href: "/industries/fintech-app-development",
        },
      ],
    },
    faqs: [
      {
        q: "Is Kotlin Multiplatform ready for production?",
        a: "For shared business logic, yes; it has been stable since late 2023 and is used in production apps. Compose Multiplatform for iOS is stable as well, though some teams still prefer native SwiftUI for the interface. We recommend starting with shared data and domain layers and deciding on shared UI per product.",
      },
      {
        q: "How is this different from your Android app development service?",
        a: "The Android service is about shipping an Android product: devices, Play Console, Material design, and release management. This page covers Kotlin as a language across targets, including multiplatform code, server-side Kotlin, and Java migration.",
      },
      {
        q: "Should we use Kotlin Multiplatform, Flutter, or React Native?",
        a: "Kotlin Multiplatform suits teams that want native UI on each platform and to share logic underneath. Flutter and React Native share the UI layer as well, which usually means faster delivery of identical screens. The right answer depends on your team's skills and how platform-specific the interface needs to be.",
      },
      {
        q: "Can we migrate from Java to Kotlin without stopping feature work?",
        a: "Yes. Kotlin and Java compile into the same module and call each other directly. We convert files as they are touched, add nullability annotations to remaining Java, and keep test coverage around the code being moved.",
      },
      {
        q: "When does server-side Kotlin make sense?",
        a: "When your mobile team already writes Kotlin, when you want to share models between app and API, or when you need the JVM ecosystem with a more concise language than Java. If your team is mostly TypeScript, Node.js may be the better fit.",
      },
      {
        q: "What does Kotlin development cost?",
        a: "It depends on scope, the number of targets, and the state of any existing code. We estimate after a technical review, and our cost guide explains the main factors.",
      },
    ],
    cta: {
      heading: "Put Kotlin to work across your product",
      body: "Tell us what you are building and where Kotlin already lives in your stack. We will suggest what to share, what to keep native, and how to get there safely.",
    },
    related: [
      "/services/mobile-app-development/android-app-development",
      "/services/mobile-app-development/cross-platform-app-development",
      "/services/app-lifecycle/app-modernization",
      "/technologies/nodejs-development",
      "/hire-developers/android-developers",
    ],
    guides: [
      "/cross-platform-flutter-rn/kotlin-multiplatform",
      "/android-development/android-software-development",
      "/resources/flutter-vs-react-native",
      "/cost-pricing",
    ],
  },

  // 2. Node.js
  {
    section: "technologies",
    slug: "nodejs-development",
    navLabel: "Node.js Development",
    navBlurb: "TypeScript APIs and real-time services for mobile apps",
    title: "Node.js Development Services | ClickMasters",
    description:
      "Node.js development services for mobile products: TypeScript APIs, real-time messaging, background queues, and serverless functions that stay maintainable.",
    h1: "Node.js development services for mobile products",
    eyebrow: "Node.js development",
    primaryKeyword: "node.js development services",
    secondaryKeywords: [
      "node.js api development",
      "nestjs development",
      "typescript backend developers",
      "node.js real-time server",
      "hire node.js developers",
    ],
    serviceType: "Node.js development",
    intro: [
      "Node.js is a natural fit for the server side of a mobile app: most of the work is I/O, such as reading a database, calling a payment provider, or pushing a message to a socket, and that is exactly what Node's event loop is built for. ClickMasters provides Node.js development services in TypeScript, so the API that feeds your app is typed, testable, and readable by the next engineer who opens it.",
      "If your app is built in React Native, there is an extra benefit. The same language, tooling, and even validation schemas can span the app and the server, which shortens the distance between a product change and a working build on both sides.",
    ],
    overview: {
      heading: "Where Node.js fits, and where it does not",
      paragraphs: [
        "Node handles many concurrent connections with modest resources because it does not dedicate a thread to each request. That makes it a good choice for REST and GraphQL APIs, WebSocket servers for chat and live status, webhook receivers, and backend-for-frontend layers that combine several services into one mobile-friendly response.",
        "The weak spot is CPU-heavy work. Image processing, large report generation, or model inference on the main thread blocks every other request. We move that work to worker threads, a job queue, or a separate service in a language better suited to it, such as Python for data and machine learning tasks.",
        "Framework choice matters for long-term maintenance. NestJS gives larger teams modules, dependency injection, and conventions that keep a growing codebase consistent. Fastify is lean and fast for focused services. Express remains common in existing code, and we work with it when it is already in place, but we rarely start new projects on it.",
      ],
    },
    problems: {
      heading: "Node.js problems we fix",
      items: [
        {
          title: "Untyped JavaScript that nobody wants to touch",
          body: "Years of plain JavaScript with implicit shapes everywhere. We introduce TypeScript incrementally, starting at the API boundary where it catches the most bugs.",
        },
        {
          title: "A blocked event loop",
          body: "One synchronous call or CPU-bound loop makes every request slow. Profiling shows where, and the fix is usually a queue or worker thread.",
        },
        {
          title: "Unhandled promise rejections",
          body: "Missing awaits and swallowed errors make failures silent until a customer reports them. Consistent error handling and structured logs make them visible.",
        },
        {
          title: "Dependency sprawl",
          body: "Hundreds of packages, several abandoned, some with known vulnerabilities. We audit, prune, and pin, and set up automated update checks.",
        },
        {
          title: "Real-time features that fall over",
          body: "A WebSocket server that works on one instance breaks when you scale to two. A Redis adapter or managed pub/sub solves fan-out across instances.",
        },
      ],
    },
    features: {
      heading: "What our Node.js development includes",
      items: [
        {
          title: "TypeScript APIs",
          body: "REST with OpenAPI specs or GraphQL with a typed schema, request validation with Zod or class-validator, and generated clients for the mobile app where useful.",
        },
        {
          title: "Real-time services",
          body: "Socket.IO or native WebSockets for chat, presence, and live tracking, scaled horizontally with Redis pub/sub.",
        },
        {
          title: "Queues and background jobs",
          body: "BullMQ on Redis or a managed queue such as SQS for push notifications, emails, media processing, and retries that must not block a request.",
        },
        {
          title: "Backend for frontend",
          body: "A thin Node layer that aggregates existing services into compact responses shaped for each mobile screen.",
        },
        {
          title: "Serverless functions",
          body: "Node.js on AWS Lambda or Cloud Functions for Firebase when traffic is spiky and you would rather not run servers.",
        },
        {
          title: "Data access",
          body: "PostgreSQL through Prisma or Drizzle with versioned migrations, and MongoDB where a document model genuinely fits.",
        },
        {
          title: "Observability and performance",
          body: "Structured logging with Pino, OpenTelemetry tracing, Sentry error tracking, and load tests on the endpoints your app calls most.",
        },
      ],
    },
    process: {
      heading: "How we build with Node.js",
      steps: [
        {
          title: "Agree the contract",
          body: "We define the API with your mobile engineers first, as an OpenAPI spec or GraphQL schema, so app and server can be built in parallel.",
        },
        {
          title: "Choose the runtime shape",
          body: "Long-running containers, serverless functions, or a mix, decided by traffic pattern, latency needs, and real-time requirements.",
        },
        {
          title: "Build core flows with tests",
          body: "Authentication, the main data paths, and integrations come first, with unit and integration tests running in CI.",
        },
        {
          title: "Add async and real-time pieces",
          body: "Queues, scheduled jobs, sockets, and webhook handlers, each with retry and failure handling.",
        },
        {
          title: "Harden and release",
          body: "Dependency audit, rate limiting, load testing, and dashboards and alerts in place before production traffic arrives.",
        },
      ],
    },
    technologies: {
      heading: "Our Node.js toolset",
      groups: [
        {
          label: "Runtime and frameworks",
          items: [
            "Node.js LTS",
            "TypeScript",
            "NestJS",
            "Fastify",
            "Express",
            "Apollo Server",
          ],
        },
        {
          label: "Data and messaging",
          items: [
            "PostgreSQL",
            "Prisma",
            "Drizzle ORM",
            "MongoDB",
            "Redis",
            "BullMQ",
            "Socket.IO",
          ],
        },
        {
          label: "Validation and testing",
          items: ["Zod", "Vitest", "Jest", "Supertest", "k6"],
        },
        {
          label: "Delivery and monitoring",
          items: [
            "Docker",
            "AWS Lambda",
            "GitHub Actions",
            "Pino",
            "OpenTelemetry",
            "Sentry",
          ],
        },
      ],
    },
    useCases: {
      heading: "Products where Node.js is a strong fit",
      items: [
        {
          title: "Chat and social features",
          body: "Messaging, typing indicators, presence, and feeds that update in real time.",
          href: "/industries/social-media-app-development",
        },
        {
          title: "On-demand and delivery apps",
          body: "Live order status, driver location fan-out, and dispatch events between several apps.",
          href: "/solutions/on-demand-app-development",
        },
        {
          title: "SaaS products adding mobile",
          body: "A backend-for-frontend layer that gives the new app compact, versioned endpoints without destabilizing the web platform.",
          href: "/solutions/saas-app-development",
        },
        {
          title: "React Native teams",
          body: "One language and shared validation schemas across the app and the API.",
          href: "/services/mobile-app-development/react-native-app-development",
        },
      ],
    },
    faqs: [
      {
        q: "Is Node.js fast enough for a production mobile backend?",
        a: "For typical API work, yes. Most mobile backend time is spent waiting on databases and external services, which Node handles efficiently. CPU-heavy tasks belong in workers or separate services, and we design for that from the start.",
      },
      {
        q: "Should we use NestJS or Express?",
        a: "For new projects with more than a couple of engineers, we usually recommend NestJS for its structure and conventions. Fastify suits small, focused services. We keep Express in existing codebases where rewriting would not pay back.",
      },
      {
        q: "Node.js or Python for our backend?",
        a: "Node.js is a strong default for API and real-time work, especially alongside a React Native app. Python is the better choice when the backend is dominated by data processing or machine learning. Many products use both, with Node serving the app and Python running data jobs.",
      },
      {
        q: "Can you take over an existing Node.js codebase?",
        a: "Yes. We start with a review of structure, dependencies, test coverage, and error handling, then fix the riskiest issues first while continuing feature work.",
      },
      {
        q: "Do you deploy Node.js on serverless platforms?",
        a: "Yes, on AWS Lambda and Cloud Functions for Firebase, among others. Serverless suits spiky or low traffic; long-lived WebSocket connections and steady high load often run better in containers.",
      },
      {
        q: "How much does a Node.js backend cost?",
        a: "Scope drives it: the number of roles, integrations, and real-time features. We estimate after reviewing requirements, and our cost guide covers the main factors.",
      },
    ],
    cta: {
      heading: "Build a Node.js backend your app can rely on",
      body: "Tell us what the app needs from its server. We will propose an API contract, a runtime approach, and a plan your mobile team can build against.",
    },
    related: [
      "/services/app-design-engineering/backend-development",
      "/services/app-design-engineering/api-development",
      "/services/mobile-app-development/react-native-app-development",
      "/technologies/aws-development",
      "/technologies/python-development",
    ],
    guides: [
      "/resources/app-development-process",
      "/how-to-build-an-app",
      "/cost-pricing/app-build-cost",
    ],
  },

  // 3. Python
  {
    section: "technologies",
    slug: "python-development",
    navLabel: "Python Development",
    navBlurb: "FastAPI and Django services, data pipelines, and ML",
    title: "Python Development Services | ClickMasters",
    description:
      "Python development services for mobile apps: FastAPI and Django backends, data pipelines, admin tools, and ML models served to iOS and Android apps.",
    h1: "Python development services behind data-heavy mobile apps",
    eyebrow: "Python development",
    primaryKeyword: "python development services",
    secondaryKeywords: [
      "fastapi development",
      "django backend development",
      "python api for mobile app",
      "machine learning model deployment",
      "python data pipeline development",
    ],
    serviceType: "Python development",
    intro: [
      "Python earns its place in a mobile product when the interesting work is in the data: recommendations, document processing, forecasting, search, or a model that has to be trained, evaluated, and served. ClickMasters provides Python development services for those parts of the stack, built with the same discipline as the app itself: typed code, tests, migrations, and deployments that can be repeated.",
      "Python is also a sound choice for a general API, especially with FastAPI or Django. If your team already writes Python, or the backend will grow into analytics and machine learning, starting there avoids a language split later.",
    ],
    overview: {
      heading: "Choosing Python for the right reasons",
      paragraphs: [
        "The strongest reason to pick Python is its ecosystem. pandas and Polars for data work, scikit-learn and PyTorch for models, and mature libraries for PDFs, images, geospatial data, and scientific computing. When your app needs those, writing the backend in another language means rebuilding tools Python already has.",
        "For APIs, FastAPI gives you async request handling, automatic OpenAPI docs, and validation through Pydantic type hints, which makes it a clean fit for mobile clients. Django brings an ORM, migrations, authentication, and an admin interface out of the box, and that admin alone can save weeks when your operations team needs to manage content and users.",
        "Python's trade-off is raw throughput on CPU-bound work in a single process. We handle it with async I/O for request handling, multiple worker processes, task queues for heavy jobs, and native-backed libraries that do the number crunching outside the interpreter. For most mobile backends, the database is the bottleneck long before Python is.",
      ],
    },
    problems: {
      heading: "Python problems we are brought in to solve",
      items: [
        {
          title: "Notebooks that never reached production",
          body: "A data scientist built a promising model in Jupyter, but nobody turned it into a versioned, tested service the app can call.",
        },
        {
          title: "Slow endpoints doing heavy work inline",
          body: "Report generation or image processing runs inside the request, so the app times out. Moving it to Celery or a queue with status polling or push fixes the experience.",
        },
        {
          title: "Untyped code that breaks on refactor",
          body: "Large Python codebases without type hints become risky to change. We add hints, run mypy or Pyright in CI, and validate every API boundary with Pydantic.",
        },
        {
          title: "Dependency and environment drift",
          body: "Works on one laptop, fails in production. Locked dependencies with uv or Poetry and container builds make environments reproducible.",
        },
        {
          title: "No internal tooling",
          body: "Staff ask engineers to edit records by hand. Django's admin or a small internal app gives them safe, audited access.",
        },
      ],
    },
    features: {
      heading: "What our Python development covers",
      items: [
        {
          title: "FastAPI services",
          body: "Async APIs with Pydantic models, generated OpenAPI documentation, and dependency-injected auth that mobile clients can integrate against quickly.",
        },
        {
          title: "Django and Django REST Framework",
          body: "Full backends with migrations, permissions, and a customized admin for support and content teams.",
        },
        {
          title: "Background processing",
          body: "Celery or Dramatiq workers with Redis or a managed queue for exports, notifications, media work, and scheduled jobs.",
        },
        {
          title: "Machine learning in production",
          body: "Model training pipelines, evaluation, and serving behind an API, or conversion to Core ML, LiteRT, or ONNX for on-device inference in the app.",
        },
        {
          title: "LLM features",
          body: "Retrieval-augmented generation with pgvector, prompt and response logging, and guardrails, so AI features are measurable rather than magic.",
        },
        {
          title: "Data pipelines and analytics",
          body: "Ingesting app events and third-party data, cleaning it with pandas or Polars, and feeding dashboards or recommendation models.",
        },
        {
          title: "Code quality",
          body: "Type hints, Ruff for linting and formatting, pytest with fixtures and factories, and CI that runs it all on every change.",
        },
      ],
    },
    process: {
      heading: "How a Python project runs",
      steps: [
        {
          title: "Clarify the data and the job",
          body: "We map what data exists, where it lives, and what the app or model needs to do with it before choosing frameworks.",
        },
        {
          title: "Pick the framework",
          body: "FastAPI for focused, async services; Django when you want batteries included and an admin; both when the product has both needs.",
        },
        {
          title: "Define the contract",
          body: "Pydantic models and an OpenAPI spec reviewed with the mobile engineers, so app and API develop in parallel.",
        },
        {
          title: "Build and test",
          body: "Core endpoints, background workers, and any model pipeline, each with automated tests and reproducible environments.",
        },
        {
          title: "Deploy and monitor",
          body: "Containerized deployment, database backups verified by restore, and metrics on latency, errors, and model quality.",
        },
      ],
    },
    technologies: {
      heading: "Python tools we use",
      groups: [
        {
          label: "Web frameworks",
          items: [
            "FastAPI",
            "Django",
            "Django REST Framework",
            "Pydantic",
            "SQLAlchemy",
            "Alembic",
          ],
        },
        {
          label: "Data and machine learning",
          items: [
            "pandas",
            "Polars",
            "NumPy",
            "scikit-learn",
            "PyTorch",
            "Core ML Tools",
            "ONNX Runtime",
            "pgvector",
          ],
        },
        {
          label: "Async work and storage",
          items: ["Celery", "Dramatiq", "Redis", "PostgreSQL", "Amazon S3"],
        },
        {
          label: "Quality and delivery",
          items: ["uv", "Ruff", "mypy", "pytest", "Docker", "GitHub Actions"],
        },
      ],
    },
    useCases: {
      heading: "Where Python makes the difference",
      items: [
        {
          title: "AI-powered app features",
          body: "Recommendations, classification, semantic search, and assistant features served from a Python backend or shipped on device.",
          href: "/solutions/ai-mobile-app-development",
        },
        {
          title: "Healthcare data workflows",
          body: "Processing clinical documents and device data with careful access control and audit trails.",
          href: "/industries/healthcare-app-development",
        },
        {
          title: "Personalized learning",
          body: "Adaptive content and progress analytics that adjust to each learner.",
          href: "/industries/education-app-development",
        },
        {
          title: "Commerce recommendations and search",
          body: "Product ranking, related items, and search relevance tuned on real behavior data.",
          href: "/industries/ecommerce-app-development",
        },
      ],
    },
    faqs: [
      {
        q: "FastAPI or Django for a mobile backend?",
        a: "FastAPI is a great fit for lean, async APIs and model-serving endpoints. Django is better when you need an admin, complex permissions, and a mature ORM from day one. Some products use Django for the core and FastAPI for specialized services.",
      },
      {
        q: "Can you put our existing machine learning model into production?",
        a: "Yes. We review the training code and data, make the pipeline reproducible, add evaluation, and serve the model behind an API or convert it for on-device inference where size and accuracy allow.",
      },
      {
        q: "Should models run on the device or on the server?",
        a: "On-device inference works offline, keeps data on the phone, and avoids server cost per request, but models must be small enough. Server-side inference allows larger models and faster updates. Many apps combine the two.",
      },
      {
        q: "Is Python fast enough to serve a mobile app?",
        a: "For most apps, yes. Async frameworks handle many concurrent requests, heavy work runs in background workers, and numeric libraries run in native code. Database design usually matters more than language speed.",
      },
      {
        q: "Can Python work alongside our Node.js or Kotlin backend?",
        a: "Yes. A common pattern keeps the main API in Node.js or Kotlin and runs Python services for data and machine learning, connected through internal APIs or a queue.",
      },
      {
        q: "What does Python development cost?",
        a: "It depends on the scope, the state of your data, and whether machine learning is involved. We estimate after a discovery call, and our cost guide explains the main drivers.",
      },
    ],
    cta: {
      heading: "Turn your data into app features",
      body: "Tell us about the data you have and what you want the app to do with it. We will suggest an architecture and a first deliverable that proves the value.",
    },
    related: [
      "/solutions/ai-mobile-app-development",
      "/services/app-design-engineering/backend-development",
      "/services/app-design-engineering/api-development",
      "/technologies/nodejs-development",
      "/technologies/aws-development",
    ],
    guides: [
      "/resources/mobile-app-trends",
      "/resources/app-development-process",
      "/cost-pricing",
    ],
  },

  // 4. AWS
  {
    section: "technologies",
    slug: "aws-development",
    navLabel: "AWS Development",
    navBlurb: "Serverless and container backends on Amazon Web Services",
    title: "AWS App Development Services | ClickMasters",
    description:
      "AWS app development for iOS and Android: Cognito auth, serverless APIs, DynamoDB or Aurora data, SNS push, and infrastructure as code in your account.",
    h1: "AWS app development for mobile products that need to scale",
    eyebrow: "AWS development",
    primaryKeyword: "aws app development",
    secondaryKeywords: [
      "aws amplify development",
      "aws serverless backend",
      "aws cognito integration",
      "aws lambda development",
      "aws cdk infrastructure",
    ],
    serviceType: "AWS app development",
    intro: [
      "Amazon Web Services gives a mobile product nearly every building block it could need, which is both the appeal and the risk. ClickMasters handles AWS app development for teams that want those services assembled into a backend that is secure by default, defined as code, and understandable by whoever operates it next.",
      "We choose AWS when a product needs fine-grained control over data, networking, compliance boundaries, or long-term cost, or when your company already runs on it. Everything we build lives in your own AWS account, so you own the infrastructure, the data, and the bill.",
    ],
    overview: {
      heading: "How we use AWS behind a mobile app",
      paragraphs: [
        "A typical serverless mobile backend on AWS uses Cognito for sign-up, sign-in, and tokens; API Gateway or AppSync in front of Lambda functions; DynamoDB or Aurora PostgreSQL for data; S3 with CloudFront for media; and SNS for push to APNs and Firebase Cloud Messaging. Amplify Gen 2 can wire much of this together from TypeScript definitions when speed matters more than custom control.",
        "When workloads are steady or long-running, containers on ECS with Fargate often beat functions on cost and predictability, and they handle WebSockets and background workers more naturally. We pick per workload rather than forcing one model across the whole system.",
        "The trade-offs on AWS are complexity and cost visibility. IAM policies, VPC design, and dozens of pricing dimensions punish improvisation. We define infrastructure with the AWS CDK or Terraform, apply least-privilege roles from the start, and set up budgets and alarms so spending surprises are caught early.",
      ],
    },
    problems: {
      heading: "AWS problems we see most often",
      items: [
        {
          title: "Infrastructure clicked together in the console",
          body: "Nobody remembers how production was configured, and staging does not match it. We capture it in CDK or Terraform so environments are reproducible.",
        },
        {
          title: "Over-broad IAM permissions",
          body: "Functions and users with administrator access because tightening it was never prioritized. Least-privilege roles reduce the blast radius of a leaked key.",
        },
        {
          title: "A DynamoDB table modeled like SQL",
          body: "Scans instead of queries and access patterns nobody planned for. We redesign keys and indexes around how the app actually reads data, or move to Aurora where relational queries fit better.",
        },
        {
          title: "Unexpected bills",
          body: "NAT gateway traffic, chatty Lambda invocations, and forgotten resources add up. Tagging, budgets, and architecture fixes bring cost under control.",
        },
        {
          title: "Cold starts on critical paths",
          body: "Latency spikes on login or checkout from large function bundles or VPC setup. Smaller bundles, provisioned concurrency where justified, or containers fix it.",
        },
      ],
    },
    features: {
      heading: "What our AWS development covers",
      items: [
        {
          title: "Authentication with Cognito",
          body: "User pools with email, phone, Sign in with Apple, and Google, plus token handling in the mobile app and authorization checks on every API.",
        },
        {
          title: "Serverless APIs",
          body: "API Gateway or AppSync GraphQL backed by Lambda, with request validation, throttling, and real-time subscriptions where the app needs live data.",
        },
        {
          title: "Data layer design",
          body: "DynamoDB single-table or multi-table designs built from access patterns, or Aurora PostgreSQL for relational data and reporting.",
        },
        {
          title: "Media and file handling",
          body: "Direct-to-S3 uploads with presigned URLs, processing triggered by events, and delivery through CloudFront.",
        },
        {
          title: "Push and events",
          body: "SNS mobile push to APNs and FCM, EventBridge for domain events, SQS for reliable background work, and Step Functions for multi-step workflows.",
        },
        {
          title: "Containers when they fit",
          body: "ECS on Fargate for steady APIs, WebSocket servers, and workers, behind an Application Load Balancer.",
        },
        {
          title: "Security and compliance groundwork",
          body: "KMS encryption, Secrets Manager, CloudTrail, WAF, and for health data, architecture limited to HIPAA-eligible services under your own AWS agreement.",
        },
        {
          title: "Observability and cost control",
          body: "CloudWatch dashboards and alarms, X-Ray tracing, AWS Budgets, and cost allocation tags from day one.",
        },
      ],
    },
    process: {
      heading: "How an AWS build runs",
      steps: [
        {
          title: "Map workloads and constraints",
          body: "We list the app's access patterns, traffic expectations, data sensitivity, and any compliance boundaries before choosing services.",
        },
        {
          title: "Design the account structure",
          body: "Separate accounts or environments for development, staging, and production, with roles and guardrails set up first.",
        },
        {
          title: "Define infrastructure as code",
          body: "CDK or Terraform stacks reviewed like application code and deployed through CI, never by hand.",
        },
        {
          title: "Build services and integrate the app",
          body: "Auth, APIs, data, and storage come online in staging early so the mobile team integrates against real endpoints.",
        },
        {
          title: "Load test and review",
          body: "Load tests on critical paths, an IAM and network review, and cost projections at expected traffic.",
        },
        {
          title: "Launch and operate",
          body: "Production rollout with alarms, runbooks, and backups verified by restore.",
        },
      ],
    },
    technologies: {
      heading: "AWS services and tools we work with",
      groups: [
        {
          label: "Compute and APIs",
          items: [
            "AWS Lambda",
            "API Gateway",
            "AWS AppSync",
            "Amazon ECS on Fargate",
            "Amplify Gen 2",
          ],
        },
        {
          label: "Data and storage",
          items: [
            "Amazon DynamoDB",
            "Aurora PostgreSQL",
            "Amazon S3",
            "CloudFront",
            "ElastiCache",
          ],
        },
        {
          label: "Identity, messaging, and events",
          items: [
            "Amazon Cognito",
            "Amazon SNS",
            "Amazon SQS",
            "EventBridge",
            "Step Functions",
          ],
        },
        {
          label: "Infrastructure and operations",
          items: [
            "AWS CDK",
            "Terraform",
            "CloudWatch",
            "AWS X-Ray",
            "Secrets Manager",
            "AWS Device Farm",
          ],
        },
      ],
    },
    useCases: {
      heading: "Products that benefit from AWS",
      items: [
        {
          title: "Enterprise apps inside an existing AWS estate",
          body: "Connect the app to systems your company already runs, within established network and security controls.",
          href: "/solutions/enterprise-app-development",
        },
        {
          title: "Healthcare apps handling protected data",
          body: "Architectures limited to eligible services, with encryption, audit logging, and access control designed in.",
          href: "/industries/healthcare-app-development",
        },
        {
          title: "Banking and fintech workloads",
          body: "Isolated environments, strong key management, and event-driven processing for transactions.",
          href: "/industries/banking-app-development",
        },
        {
          title: "Media-heavy and social apps",
          body: "Uploads, processing pipelines, and CDN delivery that scale with content volume.",
          href: "/industries/social-media-app-development",
        },
      ],
    },
    faqs: [
      {
        q: "Should we use AWS Amplify or build directly on AWS services?",
        a: "Amplify Gen 2 is a productive way to start, especially for TypeScript teams, and it generates real AWS resources you can extend. When you need custom networking, complex data models, or tight control over every resource, defining the services directly with CDK or Terraform is cleaner.",
      },
      {
        q: "AWS or Firebase for our app?",
        a: "Firebase is faster to start and excellent for real-time sync and small teams. AWS offers more control, a wider choice of databases, and finer-grained security boundaries. Many products start on Firebase and move specific workloads to AWS as needs grow.",
      },
      {
        q: "Serverless or containers?",
        a: "Serverless suits spiky traffic and event-driven work with little operational overhead. Containers suit steady load, long-lived connections, and heavier processes. We often use both in one system.",
      },
      {
        q: "Can AWS support HIPAA-regulated apps?",
        a: "AWS offers a Business Associate Addendum and a list of HIPAA-eligible services. Your organization signs that agreement with AWS, and we design the architecture to use only eligible services with encryption, logging, and access control in place. Compliance also depends on your own policies and processes.",
      },
      {
        q: "How do you keep AWS costs predictable?",
        a: "Budgets and alarms from the first deploy, cost allocation tags, right-sized resources, and architecture choices that avoid expensive patterns. We review projected cost at expected traffic before launch; for overall project budgets, see our cost guide.",
      },
      {
        q: "Who owns the AWS account?",
        a: "You do. We work inside your account with roles you grant and can revoke, and all infrastructure is defined in code that lives in your repository.",
      },
    ],
    cta: {
      heading: "Build your app's backend on AWS the right way",
      body: "Share your app's requirements, data sensitivity, and any existing AWS setup. We will propose an architecture, an account structure, and a plan to get to production.",
    },
    related: [
      "/services/app-design-engineering/backend-development",
      "/solutions/enterprise-app-development",
      "/industries/healthcare-app-development",
      "/technologies/firebase-development",
      "/technologies/nodejs-development",
      "/technologies/python-development",
    ],
    guides: [
      "/resources/app-development-process",
      "/cost-pricing/app-build-cost",
      "/cost-pricing",
    ],
  },

  // 5. Firebase
  {
    section: "technologies",
    slug: "firebase-development",
    navLabel: "Firebase Development",
    navBlurb: "Auth, Firestore, Functions, and messaging done properly",
    title: "Firebase App Development Services | ClickMasters",
    description:
      "Firebase app development with secure Firestore rules, Cloud Functions, Auth, push messaging, Crashlytics, and Remote Config, set up for growth from launch.",
    h1: "Firebase app development that stays secure as you grow",
    eyebrow: "Firebase development",
    primaryKeyword: "firebase app development",
    secondaryKeywords: [
      "firestore development",
      "firebase cloud functions",
      "firebase security rules",
      "firebase developers",
      "firebase remote config",
    ],
    serviceType: "Firebase app development",
    intro: [
      "Firebase lets a small team ship a real-time, authenticated app without running servers, which is why so many products start there. ClickMasters provides Firebase app development with the parts that tutorials skip: security rules that are tested, data models that keep read costs sensible, and Cloud Functions that handle the logic clients should never be trusted with.",
      "We build with Firebase across native iOS and Android, Flutter through FlutterFire, and React Native through React Native Firebase. When a product outgrows parts of it, we know how to move specific workloads elsewhere without throwing away what works.",
    ],
    overview: {
      heading: "What Firebase does well, and where to be careful",
      paragraphs: [
        "Firebase's core strength is that the client talks to the backend directly. Firestore listeners push changes to every connected device, offline persistence is built into the mobile SDKs, and Firebase Auth handles sign-in with Apple, Google, email, and phone. For chat, collaboration, live dashboards, and MVPs, that can remove a whole backend tier.",
        "The same directness is the main risk. Because clients read and write the database, security rules are your authorization layer, and permissive rules are one of the most common causes of exposed user data. We write rules alongside the data model and test them in the Emulator Suite in CI, the same way we test application code.",
        "Firestore is a document database billed largely by reads, writes, and storage, so data modeling decisions show up directly on the bill. Denormalizing for screens, using aggregation queries, and avoiding listeners on large collections keeps it efficient. When relational data is unavoidable, Firebase Data Connect brings PostgreSQL into the platform, and Cloud Functions or Cloud Run can host any logic that outgrows rules.",
      ],
    },
    problems: {
      heading: "Firebase problems we fix",
      items: [
        {
          title: "Rules left in test mode",
          body: "Open or overly broad security rules from early development that let any signed-in user read or change data they should not see.",
        },
        {
          title: "Read costs climbing with usage",
          body: "Listeners on whole collections and screens that load every document. Restructuring data and queries brings reads back in line with what users actually view.",
        },
        {
          title: "Business logic trusted to the client",
          body: "Prices, balances, or roles written from the app, where a modified client can change them. These belong in Cloud Functions or server-side code.",
        },
        {
          title: "Retired features still in the app",
          body: "Firebase Dynamic Links has been shut down, so links that relied on it need replacing with App Links, Universal Links, and your own routing.",
        },
        {
          title: "Abuse from unverified clients",
          body: "Scripts calling your backend directly with a copied API config. App Check with Play Integrity and App Attest limits access to genuine app installs.",
        },
      ],
    },
    features: {
      heading: "What our Firebase development includes",
      items: [
        {
          title: "Authentication",
          body: "Sign in with Apple, Google, email link, and phone, account linking, custom claims for roles, and multi-factor authentication through Identity Platform when required.",
        },
        {
          title: "Firestore data modeling and rules",
          body: "Collections shaped around screens and queries, composite indexes defined in code, and security rules covered by automated tests.",
        },
        {
          title: "Cloud Functions",
          body: "TypeScript functions for triggers, callable endpoints, payment webhooks, and scheduled jobs, kept small and idempotent.",
        },
        {
          title: "Messaging and engagement",
          body: "Firebase Cloud Messaging with topic and token targeting, plus In-App Messaging where it fits the product.",
        },
        {
          title: "Release safety",
          body: "Remote Config feature flags and A/B Testing to roll changes out gradually, and Crashlytics with Performance Monitoring to watch the results.",
        },
        {
          title: "App Check and abuse protection",
          body: "Play Integrity on Android and App Attest on iOS, enforced on Firestore, Storage, and Functions.",
        },
        {
          title: "AI features",
          body: "Firebase AI Logic for calling Gemini models from the app with App Check protection, or Genkit in Cloud Functions for server-side flows.",
        },
        {
          title: "Testing and distribution",
          body: "Emulator Suite in CI, Test Lab device runs, and App Distribution for pre-release builds to testers.",
        },
      ],
    },
    process: {
      heading: "How we build on Firebase",
      steps: [
        {
          title: "Model data around screens",
          body: "We list each screen's reads and writes, then design collections and indexes to serve them efficiently.",
        },
        {
          title: "Write rules with the model",
          body: "Security rules and their tests are written alongside the data model, never as a cleanup step before launch.",
        },
        {
          title: "Set up projects and environments",
          body: "Separate Firebase projects for development, staging, and production, deployed from CI with the Firebase CLI.",
        },
        {
          title: "Build features with the emulators",
          body: "Client features and Cloud Functions are developed against the local Emulator Suite, then promoted to staging.",
        },
        {
          title: "Launch with flags and monitoring",
          body: "Remote Config gates new features, while Crashlytics, Performance Monitoring, and usage dashboards track stability and cost.",
        },
      ],
    },
    technologies: {
      heading: "The Firebase toolkit we use",
      groups: [
        {
          label: "Build",
          items: [
            "Firebase Authentication",
            "Cloud Firestore",
            "Realtime Database",
            "Cloud Storage for Firebase",
            "Cloud Functions for Firebase",
            "Firebase Data Connect",
          ],
        },
        {
          label: "Run and engage",
          items: [
            "Firebase Cloud Messaging",
            "Remote Config",
            "A/B Testing",
            "Crashlytics",
            "Performance Monitoring",
            "Google Analytics for Firebase",
          ],
        },
        {
          label: "Security and AI",
          items: [
            "App Check",
            "Identity Platform",
            "Firebase AI Logic",
            "Genkit",
          ],
        },
        {
          label: "SDKs and tooling",
          items: [
            "FlutterFire",
            "React Native Firebase",
            "Firebase iOS and Android SDKs",
            "Emulator Suite",
            "Firebase CLI",
            "App Distribution",
          ],
        },
      ],
    },
    useCases: {
      heading: "Where Firebase is a great fit",
      items: [
        {
          title: "MVPs that need to ship quickly",
          body: "Auth, data, storage, and push without building a custom backend first, with a clear path to grow beyond it.",
          href: "/solutions/mvp-development",
        },
        {
          title: "Real-time and social features",
          body: "Chat, feeds, and presence that update on every device through Firestore listeners.",
          href: "/industries/social-media-app-development",
        },
        {
          title: "Fitness and habit apps",
          body: "Offline-friendly logging, streak reminders through FCM, and Remote Config to tune engagement features.",
          href: "/industries/fitness-app-development",
        },
        {
          title: "Flutter apps",
          body: "FlutterFire gives Flutter teams first-party-quality access to the whole Firebase platform.",
          href: "/services/mobile-app-development/flutter-app-development",
        },
      ],
    },
    faqs: [
      {
        q: "Is Firebase suitable for a production app, or only prototypes?",
        a: "It runs many production apps. The difference between a prototype and production on Firebase is mostly in the details: tested security rules, sensible data modeling, App Check, separate environments, and server-side logic for anything sensitive.",
      },
      {
        q: "Firestore or Realtime Database?",
        a: "Firestore is the default for most new apps because of its richer queries, scaling model, and offline support. Realtime Database still suits very frequent, small updates such as presence or live cursors, and the two can be used together.",
      },
      {
        q: "What happens if we outgrow Firebase?",
        a: "Usually you outgrow one part, not all of it. Relational reporting can move to PostgreSQL through Data Connect or an external database, and heavy logic can move to Cloud Run or another backend, while Auth, messaging, and Crashlytics stay in place.",
      },
      {
        q: "How do you control Firebase costs?",
        a: "Data models designed around reads, limited listeners, pagination, aggregation queries, and budget alerts on the Google Cloud billing account. For overall project budgets, see our cost guide.",
      },
      {
        q: "Can Firebase work with Flutter and React Native?",
        a: "Yes. FlutterFire is the official Flutter plugin set, and React Native Firebase is the widely used library for React Native. We also use the native iOS and Android SDKs directly in native apps.",
      },
      {
        q: "Can you fix our existing Firebase project?",
        a: "Yes. We start with an audit of security rules, data structure, Cloud Functions, and costs, then fix the riskiest issues first, usually the rules.",
      },
    ],
    cta: {
      heading: "Get more out of Firebase",
      body: "Tell us about your app and your current Firebase setup, if any. We will review the risks and suggest a plan to build or harden it.",
    },
    related: [
      "/solutions/mvp-development",
      "/services/mobile-app-development/flutter-app-development",
      "/services/app-design-engineering/backend-development",
      "/technologies/aws-development",
      "/technologies/kotlin-development",
    ],
    guides: [
      "/how-to-build-an-app",
      "/resources/flutter-vs-react-native",
      "/cost-pricing",
    ],
  },
];
