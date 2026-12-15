import {
  checkLongformLinks,
  type Card,
  type LongformHead,
  type LongformPage,
} from "./longform";

/**
 * /technologies/backend-technologies: Backend Technologies pillar, a category
 * pillar under the Technology Stack page (/technologies). Built from the
 * Backend Technologies pillar SEO brief (December 15, 2026). Targets
 * "backend development technologies".
 *
 * The brief plans six child pages under /technologies/backend-technologies/
 * <x> and says not to build them in this task. Until a page exists (set
 * `live` in BACKEND_PAGES and register the route in paths.ts and in
 * codeLongformPaths in ./index.ts), each card is clickable to the closest
 * existing page and says a dedicated guide is coming soon.
 *
 * Accuracy: Node.js is a runtime, Express.js a framework on Node.js, Laravel
 * a PHP framework, Python a language, .NET a platform (ASP.NET Core is its web
 * framework) and Django a Python framework; each card states its category.
 * No benchmarks, rankings or "secure by default" claims.
 *
 * Cannibalization: /services/app-design-engineering/backend-development
 * ("mobile backend development services") and the Node.js and Python
 * technology pages keep the commercial intents; this page is the overview.
 *
 * Images: public/assets/technologies/backend-technologies (see
 * ../CREDITS.md). Technology tiles are original typographic illustrations,
 * not official logos.
 */

const A = "/assets/technologies/backend-technologies";
const BACKEND = "/services/app-design-engineering/backend-development";
const API = "/services/app-design-engineering/api-development";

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

export const backendTechnologiesHead: LongformHead = {
  section: "technologies",
  navLabel: "Backend Technologies",
  eyebrow: "Technology stack · Backend technologies",
  h1: "Backend Technologies for Modern Applications",
  intro: [
    "Behind every mobile app, website and business system is a backend: the servers, APIs and services that sign users in, store and process data, run business rules, take payments and connect to other systems. Users never see it, but they feel it in every request that is fast, correct and secure.",
    "This guide covers six backend development technologies we work with: Node.js and Express.js, Laravel, Python and Django, and .NET. They are not all the same kind of tool (some are runtimes, languages or platforms, others are frameworks), and the right combination affects functionality, data management, security, scalability, integration and long-term maintenance.",
  ],
};

/** Planned child pages. Flip `live` once a page exists (see file comment). */
const BACKEND_PAGES: Record<string, { path: string; live: boolean }> = {
  "node-js": {
    path: "/technologies/backend-technologies/node-js",
    live: false,
  },
  laravel: { path: "/technologies/backend-technologies/laravel", live: false },
  python: { path: "/technologies/backend-technologies/python", live: false },
  dotnet: { path: "/technologies/backend-technologies/dotnet", live: false },
  django: { path: "/technologies/backend-technologies/django", live: false },
  "express-js": {
    path: "/technologies/backend-technologies/express-js",
    live: false,
  },
};

type Tech = {
  key: keyof typeof BACKEND_PAGES;
  name: string;
  category: string;
  alt: string;
  overview: string;
  howItWorks: string;
  capabilities: string;
  useCases: string;
  advantages: string;
  considerations: string;
  fallback: { href: string; label: string };
  related: string;
};

const technologies: Tech[] = [
  {
    key: "node-js",
    name: "Node.js",
    category: "JavaScript runtime environment",
    alt: "Illustration tile for Node.js: monogram Nd with the label JavaScript runtime, event-driven",
    overview:
      "Node.js is an open-source runtime that runs JavaScript, and increasingly TypeScript, outside the browser, on servers. It is built on Google's V8 JavaScript engine. Node.js is a runtime, not a framework.",
    howItWorks:
      "Node.js uses an event-driven, non-blocking I/O model: a single event loop handles many connections at once and does not wait while a database query or network call completes. Asynchronous code uses promises and async/await. CPU-heavy work should move to worker threads, background jobs or separate services so it does not block the event loop.",
    capabilities:
      "REST and GraphQL APIs, WebSockets for real-time features, the npm package ecosystem, drivers for every major database, and SDKs for AWS, Azure, Google Cloud and Firebase.",
    useCases:
      "mobile app backends, API services, real-time and collaborative apps, SaaS platforms, e-commerce backends and event-driven services.",
    advantages:
      "one language across frontend and backend, efficient handling of many concurrent connections, and a very large ecosystem.",
    considerations:
      "application structure comes from frameworks such as Express.js or NestJS, and dependencies need careful review and updates.",
    fallback: {
      href: "/technologies/nodejs-development",
      label: "Explore Node.js Development",
    },
    related:
      "Node.js runs [JavaScript](/technologies/programming-languages/javascript) and [TypeScript](/technologies/programming-languages/typescript) code.",
  },
  {
    key: "laravel",
    name: "Laravel",
    category: "PHP web application framework",
    alt: "Illustration tile for Laravel: monogram Lv with the label PHP framework, MVC",
    overview:
      "Laravel is an open-source web application framework for PHP. It provides a structured, convention-based way to build web applications and APIs.",
    howItWorks:
      "Laravel follows the model-view-controller (MVC) pattern. Routes map requests to controllers, middleware handles concerns such as authentication, and the Eloquent ORM maps database tables to models, with migrations versioning the schema. Built-in queues move slow tasks to background workers, and the Artisan command line generates code and runs maintenance tasks.",
    capabilities:
      "routing and middleware, Eloquent ORM and migrations, authentication and API tokens, queues and scheduled jobs, caching, file storage, notifications and built-in testing support.",
    useCases:
      "business management systems, e-commerce platforms, SaaS applications, admin dashboards, customer portals, REST API backends and content-driven apps.",
    advantages:
      "a consistent structure, many common features included, and readable code that new developers can follow.",
    considerations:
      "it fits teams comfortable with PHP; like any framework, performance and security depend on how the application is designed, configured and hosted.",
    fallback: { href: BACKEND, label: "Explore Backend Development" },
    related: `Laravel is one of the frameworks we use for [mobile and web backends](${BACKEND}).`,
  },
  {
    key: "python",
    name: "Python",
    category: "General-purpose programming language",
    alt: "Illustration tile for Python: monogram Py with the label Language, Django, Flask and FastAPI",
    overview:
      "Python is a general-purpose programming language, not a framework. On the backend it is used with frameworks such as Django, Flask and FastAPI, and it is the leading language for data processing, AI and machine learning.",
    howItWorks:
      "A framework handles HTTP requests, routing and responses, while Python libraries connect to databases, queues and external services. Django provides a full, batteries-included structure; Flask is a minimal microframework; FastAPI builds typed, asynchronous APIs with automatic documentation. Background work typically runs through task queues such as Celery.",
    capabilities:
      "API development, database access through ORMs such as SQLAlchemy and the Django ORM, automation, data pipelines, and AI and machine learning integration with libraries such as PyTorch and scikit-learn.",
    useCases:
      "AI-powered app backends, data-intensive applications, analytics services, automation platforms, business software, REST APIs and SaaS applications.",
    advantages:
      "readable code, mature web frameworks, and one language for both application and data or AI work.",
    considerations:
      "CPU-heavy workloads need careful design, and large codebases benefit from type hints and static checks.",
    fallback: {
      href: "/technologies/python-development",
      label: "Explore Python Development",
    },
    related:
      "Read about [Python for mobile app backends](/technologies/programming-languages/python), and how it powers [AI-powered mobile applications](/solutions/ai-mobile-app-development).",
  },
  {
    key: "dotnet",
    name: ".NET",
    category: "Development platform (ASP.NET Core for web and APIs)",
    alt: "Illustration tile for .NET: monogram NET with the label Platform, ASP.NET Core and C#",
    overview:
      ".NET is Microsoft's open-source, cross-platform development platform, used mainly with C#. ASP.NET Core is the .NET framework for building web applications and APIs; .NET is the platform, ASP.NET Core is the web framework.",
    howItWorks:
      "ASP.NET Core apps are built with minimal APIs or controllers on a configurable middleware pipeline. Dependency injection is built in, authentication and authorization support standards such as OpenID Connect and JWT, Entity Framework Core maps data to databases, hosted background services run long-running work, and SignalR adds real-time communication. Apps run on Windows, Linux and containers.",
    capabilities:
      "REST APIs, built-in dependency injection, identity and access control, Entity Framework Core, background services, SignalR, and integration with Microsoft Azure and Microsoft 365.",
    useCases:
      "enterprise applications, business management platforms, secure APIs, financial and operational systems, SaaS applications and integrated application ecosystems.",
    advantages:
      "a strongly typed language, consistent first-party libraries, long-term support releases and a good fit with Microsoft-centric organizations.",
    considerations:
      "best suited to teams with C# experience, and some Microsoft services involve licensing costs.",
    fallback: { href: API, label: "Explore API Development" },
    related:
      "Common in [enterprise app development](/solutions/enterprise-app-development), where existing systems already run on Microsoft technologies.",
  },
  {
    key: "django",
    name: "Django",
    category: "High-level Python web framework",
    alt: "Illustration tile for Django: monogram Dj with the label Python framework, batteries included",
    overview:
      "Django is a high-level, open-source web framework written in Python. Its batteries-included approach means many common backend features ship with the framework.",
    howItWorks:
      "Django uses a model-template-view (MTV) pattern, its version of MVC: models define data, views handle requests, and templates render HTML. URL routing maps addresses to views, the ORM and migrations manage the database, and an automatic admin interface lets staff manage data. REST APIs are usually built with extensions such as Django REST Framework.",
    capabilities:
      "ORM and migrations, URL routing, authentication and permissions, an automatic admin, form handling and validation, protections against common attacks such as CSRF and SQL injection, and built-in testing tools.",
    useCases:
      "content management platforms, data-driven applications, business portals, admin systems, marketplace backends, SaaS applications and API-powered apps.",
    advantages:
      "many common tasks are already solved, which saves time and keeps projects consistent.",
    considerations:
      "built-in protections help, but security and scalability still depend on configuration, code and infrastructure; Django's conventions can feel heavy for very small services.",
    fallback: {
      href: "/technologies/python-development",
      label: "Explore Python and Django",
    },
    related:
      "Django is a frequent choice for [marketplace](/solutions/marketplace-app-development) and [SaaS](/solutions/saas-app-development) backends with admin needs.",
  },
  {
    key: "express-js",
    name: "Express.js",
    category: "Web framework for Node.js",
    alt: "Illustration tile for Express.js: monogram Ex with the label Node.js framework, routing and middleware",
    overview:
      "Express.js is a minimal, open-source web framework that runs on Node.js. It is not a language or a runtime; it adds web application structure on top of Node.js.",
    howItWorks:
      "Express maps HTTP methods and paths to route handlers and passes each request through a chain of middleware functions for tasks such as parsing, logging, authentication and error handling. Its minimalist design leaves database access, validation and project structure to libraries the team chooses.",
    capabilities:
      "routing, middleware, request and response handling, error-handling middleware, integration with authentication libraries and any database driver or ORM, and straightforward API testing.",
    useCases:
      "REST APIs, mobile app backends, lightweight web services, SaaS backends, real-time services alongside WebSocket libraries, and microservices.",
    advantages:
      "small, flexible and widely known, with a large middleware ecosystem.",
    considerations:
      "few built-in conventions, so larger projects need an agreed structure or a more opinionated Node.js framework.",
    fallback: {
      href: "/technologies/nodejs-development",
      label: "Explore Node.js and Express",
    },
    related: `Express is a common base for [API development](${API}) on Node.js.`,
  },
];

const techCards: Card[] = technologies.map((tech) => {
  const page = BACKEND_PAGES[tech.key];
  return {
    id: tech.key,
    title: tech.name,
    image: tile(`backend-technologies-${tech.key}-illustration`, tech.alt),
    body: [tech.overview, tech.howItWorks],
    bullets: [
      { label: "Technical category:", text: tech.category },
      { label: "Main capabilities:", text: tech.capabilities },
      { label: "Typical use cases:", text: tech.useCases },
      { label: "Advantages:", text: tech.advantages },
      { label: "Considerations:", text: tech.considerations },
    ],
    href: page.live ? page.path : tech.fallback.href,
    hrefLabel: page.live ? `Explore ${tech.name}` : tech.fallback.label,
    link: page.live
      ? tech.related
      : `A dedicated ${tech.name} guide is coming soon. ${tech.related}`,
  };
});

export const backendTechnologiesLongform: LongformPage = {
  path: "/technologies/backend-technologies",
  breadcrumbName: "Backend Technologies",
  hero: {
    image: photo(
      "backend-technologies-server-racks-with-cabling",
      "Server racks in a dark data center with colored network cables and status lights",
    ),
    cta: {
      primaryLabel: "Discuss Your Backend Development Project",
      secondaryLabel: "Explore the Technologies",
      secondaryHref: "#technologies",
    },
    trust: [
      "NDA before you share details",
      "Reply within 24 hours",
      "You own the code",
    ],
  },
  sections: [
    {
      id: "technologies",
      kicker: "Six technologies",
      heading: "Explore Backend Technologies",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Backend development technologies fall into different layers: a language you write, a runtime or platform that executes it, and a framework that structures the application. The six below span all three.",
        },
        {
          type: "image",
          photo: {
            src: `${A}/backend-technologies-layers-diagram.webp`,
            alt: "Diagram of backend technology layers: JavaScript or TypeScript runs on the Node.js runtime with the Express.js framework; PHP runs Laravel; the Python language runs Django, FastAPI and Flask; C# runs on the .NET platform with the ASP.NET Core framework",
            width: 1600,
            height: 900,
          },
          caption:
            "Language, runtime or platform, framework: where each of the six technologies sits.",
        },
        { type: "cards", columns: 2, items: techCards },
      ],
    },
    {
      id: "what-is-backend",
      kicker: "Fundamentals",
      heading: "What Is Backend Development?",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Backend development is building the server-side part of an application: the code that receives requests from apps and browsers, applies business rules, reads and writes data, and sends back responses.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Server-side logic.",
              text: "Prices, permissions, workflows and calculations that must not run on the user's device.",
            },
            {
              label: "HTTP requests and responses.",
              text: "The app asks; the server answers with data or an error.",
            },
            {
              label: "API endpoints.",
              text: "Defined addresses such as /orders or /profile that apps call.",
            },
            {
              label: "Database operations.",
              text: "Storing, querying and updating data safely.",
            },
            { label: "Authentication.", text: "Confirming who the user is." },
            {
              label: "Authorization.",
              text: "Deciding what that user is allowed to do.",
            },
            {
              label: "Business workflows.",
              text: "Orders, bookings, approvals and notifications.",
            },
            {
              label: "Background processing.",
              text: "Emails, reports and imports that run outside the request.",
            },
            {
              label: "External integrations.",
              text: "Payments, maps, CRMs, ERPs and other services.",
            },
          ],
        },
        {
          type: "p",
          text: "Mobile apps and [web frontends](/technologies/frontend-technologies) never talk to the database directly. They send requests over HTTPS to the backend's API, which checks the request, does the work and returns only the data the user is allowed to see.",
        },
      ],
    },
    {
      id: "how-to-choose",
      kicker: "Choosing",
      heading: "How to Choose the Right Backend Technology",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Technology decisions should follow project requirements, not popularity. These factors usually decide the choice.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Project requirements.",
              text: "Features, data, users and integrations.",
            },
            {
              label: "Application architecture.",
              text: "One application, modules or several services.",
            },
            {
              label: "Language expertise.",
              text: "JavaScript, PHP, Python or C# skills in your team.",
            },
            {
              label: "Database requirements.",
              text: "Relational, document, cache or real-time data.",
            },
            {
              label: "API complexity.",
              text: "Number of clients, versions and partners.",
            },
            {
              label: "Traffic and workload.",
              text: "Concurrent users, peaks and heavy processing.",
            },
            {
              label: "Security requirements.",
              text: "Sensitive data, compliance and audit needs.",
            },
            {
              label: "Third-party integrations.",
              text: "SDK support for the services you rely on.",
            },
            {
              label: "Cloud infrastructure.",
              text: "AWS, Azure, Google Cloud or Firebase.",
            },
            {
              label: "Costs and long-term scalability.",
              text: "Hosting, hiring, maintenance and growth.",
            },
          ],
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "Real-time app with a JavaScript team",
              body: ["Node.js with Express.js or another Node framework."],
            },
            {
              title: "AI features and data processing",
              body: ["Python with FastAPI or Django."],
            },
            {
              title: "Admin-heavy platform built quickly",
              body: ["Django or Laravel, with their built-in conventions."],
            },
            {
              title: "Microsoft-centric enterprise",
              body: [".NET with ASP.NET Core."],
            },
          ],
        },
        {
          type: "cta",
          text: "Need a backend that grows with your app? Tell us what it has to do and we will recommend the technology and architecture.",
          primaryLabel: "Build a Scalable Application Backend",
          secondaryLabel: "Explore Our API Development Services",
          secondaryHref: API,
        },
      ],
    },
    {
      id: "comparison",
      kicker: "Comparison",
      heading: "Node.js vs Laravel vs Python vs .NET vs Django vs Express.js",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "These six are not interchangeable products. Node.js pairs with Express.js, and Python pairs with Django, so the realistic choices are combinations. The table compares roles, not speed.",
        },
        {
          type: "table",
          caption: "Backend technologies compared by role",
          columns: [
            "",
            "Node.js",
            "Express.js",
            "Laravel",
            "Python",
            "Django",
            ".NET",
          ],
          rows: [
            [
              "Technical category",
              "Runtime",
              "Framework on Node.js",
              "PHP framework",
              "Programming language",
              "Python framework",
              "Platform (ASP.NET Core framework)",
            ],
            [
              "Language",
              "JavaScript, TypeScript",
              "JavaScript, TypeScript",
              "PHP",
              "Python",
              "Python",
              "C#",
            ],
            [
              "Ecosystem",
              "npm",
              "npm middleware",
              "Laravel packages, Composer",
              "PyPI: web, data, AI",
              "Django packages, DRF",
              "NuGet, Microsoft libraries",
            ],
            [
              "Architecture and flexibility",
              "Choose your framework",
              "Minimal, flexible",
              "Opinionated MVC",
              "Depends on framework",
              "Batteries-included MTV",
              "Structured, configurable",
            ],
            [
              "API development",
              "Via frameworks",
              "Routes and middleware",
              "Routes, resources, API auth",
              "Django, FastAPI, Flask",
              "Django REST Framework",
              "Minimal APIs, controllers",
            ],
            [
              "Common use cases",
              "Real-time, APIs, SaaS",
              "REST APIs, microservices",
              "Business apps, e-commerce",
              "AI, data, automation",
              "Portals, admin, marketplaces",
              "Enterprise, finance, SaaS",
            ],
            [
              "Integration options",
              "Broad cloud and DB SDKs",
              "Any Node library",
              "Wide PHP ecosystem",
              "Strong data and AI libraries",
              "Python ecosystem",
              "Azure and Microsoft 365",
            ],
            [
              "Maintenance",
              "Dependency hygiene",
              "Agree on structure",
              "Framework upgrades",
              "Typing and packaging",
              "Framework upgrades",
              "LTS release cycle",
            ],
          ],
        },
      ],
    },
    {
      id: "mobile-backends",
      kicker: "Mobile",
      heading: "Backend Technologies for Mobile App Development",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "iOS, Android and cross-platform apps share one backend. It keeps users' data in sync across devices and does the work that should never run on a phone.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "REST APIs.",
              text: "The contract between app and server.",
            },
            {
              label: "Authentication and profiles.",
              text: "Sign-up, sign-in, sessions and account data.",
            },
            {
              label: "Database operations.",
              text: "Saving and syncing user data.",
            },
            {
              label: "Push notifications.",
              text: "Through Apple Push Notification service and Firebase Cloud Messaging.",
            },
            {
              label: "File and media storage.",
              text: "Uploads, images and video in cloud storage.",
            },
            {
              label: "Payments.",
              text: "Payment providers and in-app purchase validation.",
            },
            {
              label: "Real-time messaging.",
              text: "Chat, tracking and live updates.",
            },
            {
              label: "Analytics.",
              text: "Events and reporting for product decisions.",
            },
            {
              label: "Third-party integrations.",
              text: "Maps, CRMs and business systems.",
            },
            {
              label: "Background processing.",
              text: "Emails, reports and scheduled jobs.",
            },
          ],
        },
        {
          type: "p",
          text: `We build these as part of our [mobile backend development](${BACKEND}) service, alongside [iOS](/services/mobile-app-development/ios-app-development), [Android](/services/mobile-app-development/android-app-development) and [cross-platform](/services/mobile-app-development/cross-platform-app-development) apps. Some apps also use [Firebase](/technologies/firebase-development) for managed authentication, data and messaging.`,
        },
      ],
    },
    {
      id: "architecture-api",
      kicker: "Architecture",
      heading: "Backend Architecture and API Development",
      tone: "dark",
      aside: photo(
        "backend-technologies-code-on-monitors",
        "Developer workspace with several monitors showing code under neon lighting",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Architecture should match the application's complexity and the team that runs it. Microservices are not automatically better; many products are best served by a well-structured single application.",
        },
        {
          type: "list",
          columns: 1,
          items: [
            {
              label: "Monolithic architecture.",
              text: "One deployable application; simplest to build, test and run.",
            },
            {
              label: "Modular architecture.",
              text: "One application with clear internal boundaries, ready to split later if needed.",
            },
            {
              label: "Microservices.",
              text: "Independent services for large teams or very different workloads, at the cost of more operations work.",
            },
            {
              label: "REST APIs.",
              text: "Resource-based endpoints with clear status codes.",
            },
            {
              label: "Authentication and authorization.",
              text: "Standard protocols, tokens and role checks on every request.",
            },
            {
              label: "API versioning.",
              text: "Older app versions keep working while the API evolves.",
            },
            {
              label: "Request validation and error handling.",
              text: "Reject bad input early and return consistent errors.",
            },
            {
              label: "Logging and monitoring.",
              text: "Structured logs, metrics and alerts.",
            },
            {
              label: "Integration patterns.",
              text: "Webhooks, queues and scheduled sync with other systems.",
            },
          ],
        },
        {
          type: "p",
          text: `See our [API development and integration](${API}) service.`,
        },
      ],
    },
    {
      id: "data-cloud-infrastructure",
      kicker: "Infrastructure",
      heading: "Database, Cloud and Infrastructure Integration",
      tone: "cream",
      aside: photo(
        "backend-technologies-network-cables",
        "Bundles of blue network cables connected to equipment in a dark server room",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Every backend technology above can work with the same databases and cloud platforms. The choice depends on the data and how it is used.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "PostgreSQL and MySQL.",
              text: "Relational databases for structured, related data and transactions.",
            },
            {
              label: "MongoDB.",
              text: "A document database for flexible, nested data.",
            },
            {
              label: "Redis.",
              text: "In-memory storage for caching, sessions and queues.",
            },
            {
              label: "Firebase Firestore.",
              text: "A managed, real-time document database for mobile and web apps.",
            },
            {
              label: "AWS, Microsoft Azure and Google Cloud.",
              text: "Hosting, managed databases, storage and serverless functions.",
            },
            {
              label: "Docker.",
              text: "Packages the backend so it runs the same everywhere.",
            },
            {
              label: "Kubernetes.",
              text: "Orchestrates many containers; useful at scale, unnecessary for many apps.",
            },
          ],
        },
        {
          type: "p",
          text: "Explore [AWS development](/technologies/aws-development), [Firebase development](/technologies/firebase-development), and the [cloud infrastructure](/technologies/cloud-infrastructure) and [database](/technologies/databases) layers of our technology stack.",
        },
      ],
    },
    {
      id: "security-performance-scalability",
      kicker: "Quality",
      heading: "Backend Security, Performance and Scalability",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "No language or framework guarantees security or performance. Both come from design, implementation, configuration and ongoing maintenance.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Secure authentication.",
              text: "Proven libraries, hashed passwords and multi-factor options.",
            },
            {
              label: "Role-based authorization.",
              text: "Checked on the server for every request.",
            },
            {
              label: "Input validation.",
              text: "Never trust data from clients.",
            },
            {
              label: "Data protection.",
              text: "Encryption in transit and at rest, and data minimization.",
            },
            {
              label: "Secure API communication.",
              text: "HTTPS everywhere, rate limiting and secure tokens.",
            },
            {
              label: "Secrets management.",
              text: "Keys and passwords in a secrets manager, never in code.",
            },
            {
              label: "Dependency updates.",
              text: "Regular patching and vulnerability scanning.",
            },
            {
              label: "Database optimization and caching.",
              text: "Indexes, efficient queries and caches.",
            },
            {
              label: "Background jobs.",
              text: "Slow work moved out of the request.",
            },
            {
              label: "Monitoring and load testing.",
              text: "Know how the system behaves before and after launch.",
            },
            {
              label: "Backup and recovery.",
              text: "Tested backups and a recovery plan.",
            },
          ],
        },
        {
          type: "p",
          text: "Testing is part of our [mobile app testing](/services/quality-testing/mobile-app-testing) service, and long-term care is part of [app maintenance](/services/app-lifecycle/app-maintenance).",
        },
      ],
    },
    {
      id: "process",
      kicker: "Process",
      heading: "Our Backend Development Process",
      tone: "cream",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Business and Technical Requirements",
              body: "Understand users, data, workflows, integrations and constraints.",
              output: "Requirements and success criteria",
            },
            {
              title: "Backend Architecture Planning",
              body: "Choose the structure, from a modular monolith to services, that fits the product and team.",
              output: "Architecture plan",
            },
            {
              title: "Technology Selection",
              body: "Pick the runtime, language and framework that match requirements and skills.",
              output: "Recommended stack",
            },
            {
              title: "Database and API Design",
              body: "Model the data and define the API contract before building.",
              output: "Schema and API specification",
            },
            {
              title: "Backend Development",
              body: "Build features in iterations with code review and automated tests.",
              output: "Working services",
            },
            {
              title: "Frontend and Mobile Integration",
              body: "Connect the apps and web frontends to the API.",
              output: "Integrated product",
            },
            {
              title: "Security and Quality Testing",
              body: "Functional, security and load testing.",
              output: "Release candidate",
            },
            {
              title: "Deployment and Infrastructure Setup",
              body: "Environments, pipelines, monitoring and backups.",
              output: "Production environment",
            },
            {
              title: "Monitoring and Maintenance",
              body: "Watch, patch, optimize and extend.",
              output: "A healthy, current backend",
            },
          ],
        },
      ],
    },
    {
      id: "why-clickmasters",
      kicker: "Why ClickMasters",
      heading: "Why Choose ClickMasters for Backend Development?",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "We design backends together with the mobile apps and web frontends that use them, so the whole product works as one.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              title: "Backend architecture planning",
              body: ["Structure sized to your product and team."],
              link: `See [backend development](${BACKEND}).`,
            },
            {
              title: "API development",
              body: ["Documented, versioned APIs for apps and partners."],
              link: `See [API development](${API}).`,
            },
            {
              title: "Database integration",
              body: ["Data models and databases chosen for how data is used."],
            },
            {
              title: "Application integrations",
              body: ["Payments, CRMs, ERPs and other services."],
              link: "See [enterprise app development](/solutions/enterprise-app-development).",
            },
            {
              title: "Authentication workflows",
              body: ["Sign-in, roles and permissions done properly."],
            },
            {
              title: "Testing, maintenance and optimization",
              body: ["Quality checks before launch, improvements after it."],
              link: "See [app modernization](/services/app-lifecycle/app-modernization).",
            },
          ],
        },
        {
          type: "p",
          text: "Every project starts with an NDA, a reply within 24 hours and full ownership of your code. [Explore our technology stack](/technologies), including [programming languages](/technologies/programming-languages) and [mobile frameworks](/technologies/mobile-frameworks).",
        },
      ],
    },
  ],
  faqHeading: "Backend Technologies FAQs",
  faqs: [
    {
      q: "What are backend technologies?",
      a: "They are the languages, runtimes, platforms, frameworks and databases used to build the server side of an application, such as Node.js, Express.js, Laravel, Python, Django and .NET.",
    },
    {
      q: "What is the difference between frontend and backend development?",
      a: "Frontend development builds what users see in a browser or app. Backend development builds the servers, APIs, databases and business logic that the frontend calls.",
    },
    {
      q: "Which technologies are commonly used for backend development?",
      a: "Common choices include Node.js with Express.js or NestJS, Python with Django or FastAPI, PHP with Laravel, C# with ASP.NET Core on .NET, and Java or Kotlin with Spring, alongside databases such as PostgreSQL, MySQL and MongoDB.",
    },
    {
      q: "Is Node.js a programming language or a runtime?",
      a: "A runtime. Node.js runs JavaScript (and TypeScript) on servers; the programming language is JavaScript.",
    },
    {
      q: "What is the difference between Node.js and Express.js?",
      a: "Node.js is the runtime that executes JavaScript on the server. Express.js is a web framework that runs on Node.js and adds routing and middleware for building APIs and web apps.",
    },
    {
      q: "What is Laravel used for?",
      a: "Laravel is a PHP framework used for business systems, e-commerce, SaaS products, admin dashboards, customer portals and REST APIs.",
    },
    {
      q: "Can Python be used for backend development?",
      a: "Yes. Python is widely used for backends with frameworks such as Django, Flask and FastAPI, and is especially strong where data processing or AI is involved.",
    },
    {
      q: "What is the difference between Python and Django?",
      a: "Python is the programming language. Django is a web framework written in Python that provides routing, an ORM, authentication, an admin interface and more.",
    },
    {
      q: "What is .NET used for in backend development?",
      a: ".NET is used to build web APIs, enterprise applications, background services and integrations, usually in C# with ASP.NET Core.",
    },
    {
      q: "What is ASP.NET Core?",
      a: "ASP.NET Core is the open-source, cross-platform web framework of .NET for building web applications, REST APIs and real-time services.",
    },
    {
      q: "What types of applications can Django support?",
      a: "Content platforms, data-driven applications, business portals, SaaS products, marketplaces, admin systems and API backends for mobile and web apps.",
    },
    {
      q: "Is Express.js suitable for mobile app backends?",
      a: "Yes. Express.js is commonly used for REST APIs that mobile apps call. Larger projects benefit from an agreed structure or a more opinionated Node.js framework.",
    },
    {
      q: "How do backend technologies connect to databases?",
      a: "Through database drivers and ORMs, such as Eloquent, the Django ORM, Entity Framework Core or Prisma, which turn code into queries. Credentials stay on the server.",
    },
    {
      q: "How do you choose the right backend technology for an application?",
      a: "We weigh requirements, architecture, data, integrations, expected traffic, security needs, your team's skills, cloud platform and long-term costs, then recommend a combination. [Contact us](/contact) to discuss your project.",
    },
  ],
  finalCta: {
    primaryLabel: "Get a Custom Development Quote",
    heading: "Build a Scalable Backend for Your Application",
    body: "Tell us what your app or platform needs to do, the data it handles and the systems it connects to. We will recommend the backend technology and architecture, explain the trade-offs and outline a practical plan.",
    points: [
      "Share your project under NDA",
      "Get a backend recommendation with trade-offs",
      "Hear back within 24 hours",
    ],
    secondaryLabel: "Talk to Our Development Team",
    secondaryHref: "/contact",
  },
  schema: {
    name: "Backend Technologies for Modern Applications",
    serviceType: "Backend development",
    description:
      "An overview of backend development technologies (Node.js, Express.js, Laravel, Python, Django and .NET), their technical roles, and how ClickMasters chooses and builds backends for mobile and web applications.",
    image: `${A}/backend-technologies-server-racks-with-cabling.webp`,
    parent: { name: "Technology Stack", path: "/technologies" },
  },
};

checkLongformLinks(backendTechnologiesLongform);
