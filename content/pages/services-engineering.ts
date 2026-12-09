import type { LandingPage } from "./types";

export const servicesEngineering: LandingPage[] = [
  // 1. Mobile app UI/UX design
  {
    section: "services",
    slug: "mobile-app-design",
    navLabel: "Mobile App UI/UX Design",
    navBlurb: "Flows, prototypes, and design systems engineers can build",
    title: "Mobile App Design Services | ClickMasters",
    description:
      "Mobile app design services for iOS and Android: user flows, Figma prototypes, design systems, and a handoff your engineers can build from without guessing.",
    h1: "Mobile app design services that hold up in code",
    eyebrow: "Mobile app UI/UX design",
    primaryKeyword: "mobile app design services",
    secondaryKeywords: [
      "mobile ui ux design",
      "app ui design company",
      "figma app prototype",
      "mobile design system",
      "ios and android app design",
    ],
    serviceType: "Mobile app UI/UX design",
    intro: [
      "A mobile screen has to work under a thumb, in bright sun, on a slow connection, with the font size turned up. ClickMasters provides mobile app design services that start from those conditions rather than from a mood board. We map the task a user came to finish, design the path to it, and test that path on a real phone before it reaches an engineer.",
      "The output is not a folder of pretty screens. It is a Figma file with flows, components, states, and annotations that a developer can turn into SwiftUI, Jetpack Compose, Flutter, or React Native without inventing the missing parts. Design and engineering sit on the same team here, so the handoff is a conversation, not a throw over the wall.",
    ],
    overview: {
      heading: "What UI/UX design covers on a mobile project",
      paragraphs: [
        "UX is the structure: who the user is, what they need to do, and the fewest steps between opening the app and getting it done. That includes navigation, onboarding, permission prompts, account creation, and the moments where things go wrong. UI is the surface: type, color, spacing, iconography, motion, and how all of it behaves at different screen sizes and accessibility settings.",
        "Both have to respect the platform. iOS users expect Human Interface Guidelines patterns such as a bottom tab bar, swipe-back navigation, and sheets. Android users expect Material 3 conventions, the system back gesture, and predictable app bars. A cross-platform app can share a brand and most layouts while still honoring the few differences users notice immediately.",
        "We design for the build you are actually going to ship. If the app is Flutter, components are drawn with Flutter's widget model in mind. If it is native, we flag where a custom control will cost real engineering time compared to a system component that already handles accessibility and dark mode.",
      ],
    },
    problems: {
      heading: "Design problems we are usually brought in to fix",
      items: [
        {
          title: "Screens without states",
          body: "The happy path is polished, but nobody drew the empty list, the loading skeleton, the offline banner, or the failed payment. Engineers fill those gaps on the fly, and the app feels inconsistent.",
        },
        {
          title: "A web design squeezed onto a phone",
          body: "Hover menus, dense tables, and tiny tap targets copied from a desktop product. The layout technically fits but the app is hard to use one-handed.",
        },
        {
          title: "No reusable components",
          body: "Every screen was drawn from scratch, so there are nine button styles and four spacing scales. The code ends up with the same sprawl, and every change touches many files.",
        },
        {
          title: "Accessibility left for later",
          body: "Low-contrast text, icons with no labels, and layouts that break at larger Dynamic Type or Android font scales. Retrofitting this after launch costs more than designing for it.",
        },
        {
          title: "Onboarding that loses people",
          body: "Long sign-up forms and permission requests fired on first launch, before the user understands why the app needs location or notifications.",
        },
      ],
    },
    features: {
      heading: "What our mobile app design services include",
      items: [
        {
          title: "Discovery and user flows",
          body: "Stakeholder sessions and, where possible, short interviews with real users. The result is a written list of jobs and a flow diagram for each one, agreed before visual work starts.",
        },
        {
          title: "Wireframes and information architecture",
          body: "Low-fidelity layouts that settle navigation, content hierarchy, and screen count. Cheap to change, which is the point.",
        },
        {
          title: "Interactive Figma prototypes",
          body: "Clickable prototypes that run on a phone through Figma's mobile app, so you judge reach, scroll, and pacing on the device instead of a monitor.",
        },
        {
          title: "Visual design and branding on mobile",
          body: "Type scale, color tokens, iconography, and illustration that carry your brand while staying legible at small sizes and in dark mode.",
        },
        {
          title: "Design systems and component libraries",
          body: "Figma components with variants and auto layout, backed by design tokens that map to code. One button definition, used everywhere.",
        },
        {
          title: "Accessibility review",
          body: "Contrast checks against WCAG 2.2, touch target sizing, screen reader labels for VoiceOver and TalkBack, and layouts tested at large text sizes.",
        },
        {
          title: "Usability testing",
          body: "Moderated or unmoderated sessions on the prototype with a handful of target users. We watch where people hesitate and change the design before code makes it expensive.",
        },
        {
          title: "Developer handoff",
          body: "Annotated specs, redlines where needed, exported assets, motion notes, and a walkthrough with the engineers building it. Questions get answered in the file, not in a lost thread.",
        },
      ],
    },
    process: {
      heading: "How a design engagement runs",
      steps: [
        {
          title: "Frame the problem",
          body: "We document the audience, the core tasks, business constraints, and any existing brand or product. If there is an app already, we audit it screen by screen.",
        },
        {
          title: "Map flows and structure",
          body: "Flow diagrams and wireframes for every core task, including error and edge states. You review structure before anyone argues about colors.",
        },
        {
          title: "Prototype and test",
          body: "A clickable prototype goes in front of real users on real devices. Findings are written up and prioritized, not just collected.",
        },
        {
          title: "Visual design and system",
          body: "High-fidelity screens built from a component library, with light and dark themes and platform-specific variants where they matter.",
        },
        {
          title: "Handoff and build support",
          body: "Engineers receive specs and assets, and the designer stays available during the build to review implemented screens against the file.",
        },
      ],
    },
    technologies: {
      heading: "Design tools and standards we work with",
      intro:
        "We use mainstream tools so your team can keep working in the files after we hand them over.",
      groups: [
        {
          label: "Design and prototyping",
          items: [
            "Figma",
            "FigJam",
            "Figma Dev Mode",
            "Tokens Studio",
            "Lottie",
            "Rive",
          ],
        },
        {
          label: "Platform guidelines",
          items: [
            "Apple Human Interface Guidelines",
            "Material Design 3",
            "SF Symbols",
            "Material Symbols",
          ],
        },
        {
          label: "Research and testing",
          items: [
            "Maze",
            "Lookback",
            "UserTesting",
            "Hotjar for companion web",
            "Firebase Analytics funnels",
          ],
        },
        {
          label: "Accessibility",
          items: [
            "WCAG 2.2",
            "Stark",
            "Xcode Accessibility Inspector",
            "Android Accessibility Scanner",
          ],
        },
      ],
    },
    useCases: {
      heading: "Where design work fits",
      items: [
        {
          title: "A new product before the first build",
          body: "Founders validating an idea get a tested prototype and a scoped set of screens that fit an MVP budget.",
          href: "/solutions/mvp-development",
        },
        {
          title: "A redesign of an app that already ships",
          body: "We audit the live app, identify where users drop off, and redesign the flows that matter most without breaking what already works.",
          href: "/services/app-modernization",
        },
        {
          title: "Internal tools for field and office staff",
          body: "Enterprise apps need dense information on small screens and fast, repeatable tasks. Design focuses on speed and error prevention.",
          href: "/solutions/enterprise-app-development",
        },
        {
          title: "Regulated and sensitive flows",
          body: "Health and finance apps need consent screens, clear disclosures, and careful handling of personal data in the interface itself.",
          href: "/industries/healthcare-app-development",
        },
      ],
    },
    faqs: [
      {
        q: "Can you design the app if another team will build it?",
        a: "Yes. We deliver a Figma file with components, states, annotations, and exported assets, and we hold a handoff session with your engineers. We can also stay on for design review during the build so implemented screens match the intent.",
      },
      {
        q: "Should iOS and Android look identical?",
        a: "Usually not exactly. The brand, content, and most layouts can be shared, but navigation patterns, back behavior, system controls, and some typography should follow each platform. Users notice when an Android app behaves like an iPhone app, and the reverse.",
      },
      {
        q: "Do you test designs with real users?",
        a: "We recommend it for any flow that carries revenue or onboarding. Even a few sessions with target users on a phone prototype tend to surface problems that internal reviews miss. The size of the test depends on your audience and how much risk sits in the flow.",
      },
      {
        q: "What do we own at the end?",
        a: "You own the design files, components, tokens, and assets. They live in your Figma organization or are transferred to it, so you are not dependent on us to make the next change.",
      },
      {
        q: "How do you handle accessibility?",
        a: "It is part of the design from the first wireframe: contrast, touch target size, focus order, screen reader labels, and layouts that survive large text. We check against WCAG 2.2 and the platform accessibility guidance, and we flag anything the engineers need to label in code.",
      },
      {
        q: "How is design priced?",
        a: "It depends on the number of flows, how much research is needed, and whether a design system already exists. We scope it after a discovery call. Our cost guide explains the factors that move the number.",
      },
      {
        q: "Which mobile development firms offer UI/UX research and app prototyping?",
        a: "These firms offer user research, competitor analysis, wireframing, interactive prototypes, usability testing, and interface design. Research and prototyping help validate concepts, identify usability issues, and improve the product before full development.",
      },
      {
        q: "How can I find mobile app creators focused on accessibility standards compliance?",
        a: "Review developers' experience with WCAG, relevant ADA accessibility considerations, Apple accessibility features, and Android accessibility services. Ask about accessibility audits, screen reader testing, inclusive design, and documented remediation.",
      },
    ],
    cta: {
      heading: "Get a design your engineers can build",
      body: "Tell us about the app, the users, and where you are today. We will suggest a design scope that fits the build you plan to ship.",
    },
    related: [
      "/services/mobile-app-development",
      "/services/ios-app-development",
      "/services/android-app-development",
      "/services/cross-platform-app-development",
      "/solutions/mvp-development",
    ],
    guides: [
      "/how-to-build-an-app",
      "/resources/app-development-process",
      "/cost-pricing",
    ],
  },

  // 2. Backend development
  {
    section: "services",
    slug: "backend-development",
    navLabel: "Mobile Backend Development",
    navBlurb: "APIs, auth, data, push, and admin tools for your app",
    title: "Mobile App Backend Development | ClickMasters",
    description:
      "Mobile app backend development: APIs, authentication, databases, push notifications, file storage, and admin tools built for real traffic and real phones.",
    h1: "Mobile app backend development",
    eyebrow: "Backend for mobile apps",
    primaryKeyword: "mobile app backend development",
    secondaryKeywords: [
      "backend for mobile apps",
      "mobile backend as a service",
      "node.js backend for app",
      "push notification server",
      "app admin panel development",
    ],
    serviceType: "Mobile app backend development",
    intro: [
      "Most of what makes an app useful happens on a server the user never sees: accounts, data, payments, notifications, and the rules that decide who can do what. ClickMasters handles mobile app backend development for teams that need that server built properly, whether it starts on Firebase or Supabase or needs a custom service on AWS or Google Cloud from day one.",
      "A backend for a phone has different pressures than one for a website. Connections drop. Old app versions stay installed for months. Push tokens expire. Clients retry. We design for those realities so the app stays fast and the data stays correct when the network does not cooperate.",
    ],
    overview: {
      heading: "What a mobile backend actually has to do",
      paragraphs: [
        "At minimum, a backend authenticates users, stores and serves data through an API, and enforces permissions. Most apps also need file uploads, push notifications, background jobs, email or SMS, webhooks from payment providers, and an admin panel so your staff can support customers without asking an engineer to run a query.",
        "The mobile part shows up in the details. Responses should be shaped for screens, not dumped from tables. Endpoints need versioning because you cannot force everyone to update. Writes should be idempotent so a retry on a flaky connection does not create two orders. Pagination, caching headers, and compact payloads matter on cellular data.",
        "We choose between a managed backend and a custom one based on your data and growth plans. Firebase and Supabase are fast to start and fine for many products. A custom Node.js, Kotlin, or Go service on PostgreSQL makes more sense when you have complex business rules, reporting needs, or compliance requirements that a managed platform makes awkward.",
      ],
    },
    problems: {
      heading: "Backend problems that show up in the app",
      items: [
        {
          title: "Slow screens from chatty APIs",
          body: "A single screen makes eight requests because endpoints mirror database tables. On cellular data, that is several seconds of spinner.",
        },
        {
          title: "Old app versions breaking",
          body: "A field was renamed on the server, and every user who has not updated sees a crash. Without versioning or a minimum-version check, there is no safe way to change the API.",
        },
        {
          title: "Duplicate records from retries",
          body: "A request times out, the app retries, and the server processes it twice. Double charges and duplicate bookings come from missing idempotency keys.",
        },
        {
          title: "Security rules that are too open",
          body: "Firebase or Supabase rules left permissive during development, or a custom API that checks login but not ownership, so one user can read another's data by changing an ID.",
        },
        {
          title: "No tools for the support team",
          body: "Refunds, account changes, and content moderation all require an engineer. The business cannot operate the product it paid for.",
        },
      ],
    },
    features: {
      heading: "What we build on the server side",
      items: [
        {
          title: "API design and implementation",
          body: "REST or GraphQL APIs shaped around screens, documented with OpenAPI or a typed schema, and versioned so old clients keep working.",
        },
        {
          title: "Authentication and authorization",
          body: "Email, phone, Sign in with Apple, and Google sign-in, using providers such as Firebase Auth, Auth0, Cognito, or Supabase Auth. Role and ownership checks on every endpoint, not just login.",
        },
        {
          title: "Data modeling and storage",
          body: "PostgreSQL schemas with migrations, Redis where caching earns its keep, and object storage on S3 or Cloud Storage with signed URLs for uploads.",
        },
        {
          title: "Push notifications and messaging",
          body: "APNs and Firebase Cloud Messaging integration, token lifecycle handling, topic and segment targeting, and transactional email or SMS through providers like SendGrid or Twilio.",
        },
        {
          title: "Background jobs and webhooks",
          body: "Queues for work that should not block a request, scheduled jobs, and verified webhook handlers for payments and other external events.",
        },
        {
          title: "Real-time features",
          body: "Chat, live status, and presence through WebSockets, Firestore listeners, or Supabase Realtime, with sensible fallbacks when a socket drops.",
        },
        {
          title: "Admin panels and internal tools",
          body: "Web dashboards for support, content, and operations staff, with audit logs so you can see who changed what.",
        },
        {
          title: "Infrastructure and observability",
          body: "Infrastructure as code, staging and production environments, CI/CD with GitHub Actions, and logging, metrics, and alerting through tools like Sentry, Datadog, or Cloud Monitoring.",
        },
      ],
    },
    process: {
      heading: "How we build a mobile backend",
      steps: [
        {
          title: "Model the domain",
          body: "We list the entities, who owns them, and what each role may do. Permissions are written down before any table exists.",
        },
        {
          title: "Agree the API contract",
          body: "An OpenAPI spec or GraphQL schema is reviewed with the mobile engineers so both sides can build in parallel against mocks.",
        },
        {
          title: "Build the core services",
          body: "Auth, the main data flows, and file handling first, deployed to a staging environment the app can talk to early.",
        },
        {
          title: "Add the edges",
          body: "Push, payments, background jobs, admin tools, and third-party connections, each with its own tests and failure handling.",
        },
        {
          title: "Harden and load test",
          body: "Security review of auth and data access, load testing on the endpoints that matter, and alerting configured before launch.",
        },
        {
          title: "Launch and operate",
          body: "Production rollout with monitoring, backups verified by restore, and a runbook for the incidents most likely to happen.",
        },
      ],
    },
    technologies: {
      heading: "Backend technologies we use",
      intro:
        "We pick the stack for your data and team, not for novelty. These are the tools we reach for most.",
      groups: [
        {
          label: "Languages and frameworks",
          items: [
            "Node.js with NestJS or Express",
            "TypeScript",
            "Kotlin with Ktor or Spring Boot",
            "Go",
            "Python with FastAPI",
          ],
        },
        {
          label: "Data and storage",
          items: [
            "PostgreSQL",
            "Redis",
            "Amazon S3",
            "Google Cloud Storage",
            "Firestore",
            "Supabase",
          ],
        },
        {
          label: "Cloud and delivery",
          items: [
            "AWS",
            "Google Cloud",
            "Firebase",
            "Docker",
            "Terraform",
            "GitHub Actions",
          ],
        },
        {
          label: "Messaging and monitoring",
          items: [
            "APNs",
            "Firebase Cloud Messaging",
            "Twilio",
            "SendGrid",
            "Sentry",
            "Datadog",
          ],
        },
      ],
    },
    useCases: {
      heading: "Apps that depend on a solid backend",
      items: [
        {
          title: "Marketplaces with two sides",
          body: "Buyers, sellers, listings, messaging, payouts, and disputes all live on the server, with permissions that differ per role.",
          href: "/solutions/marketplace-app-development",
        },
        {
          title: "On-demand and dispatch apps",
          body: "Location updates, job assignment, and real-time status between customers, workers, and operators.",
          href: "/solutions/on-demand-app-development",
        },
        {
          title: "SaaS products adding a mobile client",
          body: "An existing web platform needs mobile-friendly endpoints, push, and token-based auth without destabilizing the web app.",
          href: "/solutions/saas-app-development",
        },
        {
          title: "Apps with heavy integrations",
          body: "When the backend mostly brokers data between your app and payment, CRM, or ERP systems, integration design becomes the core of the work.",
          href: "/services/api-development",
        },
      ],
    },
    faqs: [
      {
        q: "Should we use Firebase or a custom backend?",
        a: "Firebase or Supabase is a reasonable start when your data model is straightforward and you want to move quickly. A custom service is better when you have complex business rules, relational reporting, strict data residency or compliance requirements, or heavy integration work. We can also start managed and plan a migration path if the product grows into it.",
      },
      {
        q: "Can you build the backend if we already have the mobile app?",
        a: "Yes. We start by reviewing what the app expects from the server, then design an API that fits it, or adjust both sides where the current contract is causing problems.",
      },
      {
        q: "How do you keep old app versions working?",
        a: "We version the API, avoid breaking field changes, and add a minimum supported version check so the app can prompt users to update when a change is truly unavoidable. Deprecations are tracked so old versions can be retired on a schedule you control.",
      },
      {
        q: "Who hosts the backend?",
        a: "It runs in your cloud account, on AWS, Google Cloud, or a managed platform, so you own the infrastructure and the data. We set up access, environments, and billing alerts with you.",
      },
      {
        q: "Do you build admin dashboards too?",
        a: "Yes. Most products need a web admin for support and operations. We build it against the same API with role-based access and an audit log, so staff actions are traceable.",
      },
      {
        q: "What does a backend cost?",
        a: "It depends on the number of roles, integrations, real-time features, and compliance needs. We estimate after reviewing your scope. The cost guide covers how backend work affects the overall budget.",
      },
      {
        q: "Which software vendors build cloud-connected mobile applications?",
        a: "Cloud-connected app vendors use cloud platforms, secure APIs, real-time databases, and scalable backend infrastructure to support synchronization, remote access, backups, and enterprise integrations. Relevant experience may include AWS, Microsoft Azure, and Google Cloud.",
      },
      {
        q: "How do mobile app developers plan for high traffic and rapid business growth?",
        a: "Developers plan for growth with scalable architecture, cloud infrastructure, load balancing, database optimization, caching, monitoring, and load testing. These practices help applications handle increasing users and transactions while maintaining performance.",
      },
    ],
    cta: {
      heading: "Plan the backend before it becomes the bottleneck",
      body: "Share what your app needs to store, sync, and send. We will propose an architecture and an API contract your mobile team can build against.",
    },
    related: [
      "/services/api-development",
      "/services/mobile-app-development",
      "/services/custom-app-development",
      "/solutions/saas-app-development",
      "/solutions/enterprise-app-development",
    ],
    guides: [
      "/resources/app-development-process",
      "/cost-pricing/app-build-cost",
      "/how-to-build-an-app",
    ],
  },

  // 3. API development and integration
  {
    section: "services",
    slug: "api-development",
    navLabel: "API Development & Integration",
    navBlurb: "Connect your app to payments, CRMs, ERPs, and more",
    title: "API Development & Integration Services | ClickMasters",
    description:
      "API development and integration services: well-designed APIs plus reliable connections to payment, CRM, ERP, EHR, and mapping systems your app depends on.",
    h1: "API development and integration services",
    eyebrow: "APIs and third-party integrations",
    primaryKeyword: "api development and integration services",
    secondaryKeywords: [
      "third party api integration",
      "payment gateway integration",
      "crm integration mobile app",
      "erp integration services",
      "ehr integration fhir",
    ],
    serviceType: "API development and integration",
    intro: [
      "Few apps stand alone. A booking app needs payments and a calendar. A field service app needs the ERP. A patient app needs the EHR. ClickMasters offers API development and integration services for the seams between systems: designing clean APIs of your own, and connecting your app to the third-party platforms your business already runs on.",
      "Integration work fails in quiet ways. A webhook is missed, a token expires overnight, a vendor changes a field, and records drift out of sync for weeks before anyone notices. We build integrations that expect those failures, log them, retry them safely, and tell someone when a human needs to look.",
    ],
    overview: {
      heading: "Two jobs: designing APIs and integrating other people's",
      paragraphs: [
        "Designing an API means deciding the contract other software will depend on: resources, naming, error formats, pagination, authentication, and how versions change over time. A good contract is written down in OpenAPI or a GraphQL schema, reviewed before it is built, and tested against that spec in CI so the documentation never lies.",
        "Integrating a third-party API means working within someone else's design and limits. Rate limits, sandbox quirks, OAuth flows, webhook signatures, and data models that do not match yours. The skill is in the adapter layer: mapping their data to your domain, isolating their failures from your users, and keeping a clear record of what was sent and received.",
        "Where the integration lives matters. Secrets and business rules belong on a server, not in the app binary where they can be extracted. Most of our integrations run as backend services the app calls through your own API, which also lets you switch vendors later without shipping a new app version.",
      ],
    },
    problems: {
      heading: "Integration problems we see often",
      items: [
        {
          title: "API keys shipped inside the app",
          body: "A payment or CRM secret embedded in the mobile binary can be pulled out by anyone with a decompiler. It needs to move server-side.",
        },
        {
          title: "Silent sync failures",
          body: "Records stop flowing to the CRM or ERP and nobody knows until a customer complains. There is no dead-letter queue, alerting, or reconciliation job.",
        },
        {
          title: "Webhooks trusted without verification",
          body: "Incoming events are accepted without checking signatures or handling duplicates, which opens the door to spoofed or double-processed payments.",
        },
        {
          title: "Vendor lock-in through the client",
          body: "The app talks to a vendor directly, so changing providers requires an app store release and waiting for users to update.",
        },
        {
          title: "Undocumented internal APIs",
          body: "Your own API grew without a spec. New developers learn it by reading code, and partners cannot integrate without long email threads.",
        },
      ],
    },
    features: {
      heading: "What our API development and integration work covers",
      items: [
        {
          title: "Contract-first API design",
          body: "OpenAPI 3 or GraphQL schemas reviewed before build, with consistent errors, pagination, and auth. Mock servers let client teams start early.",
        },
        {
          title: "Payment integrations",
          body: "Stripe, Braintree, Adyen, and Square, plus Apple Pay and Google Pay. Server-side payment intents, signed webhook handling, refunds, and the rules for in-app purchases where Apple and Google require their billing.",
        },
        {
          title: "CRM and marketing systems",
          body: "Salesforce, HubSpot, and similar platforms. Contact and event sync, field mapping, and deduplication so sales and support see the same customer the app sees.",
        },
        {
          title: "ERP and back-office systems",
          body: "Connections to NetSuite, SAP, Microsoft Dynamics, and similar systems for inventory, orders, pricing, and work orders, often through middleware or batch interfaces.",
        },
        {
          title: "Healthcare data integration",
          body: "HL7 FHIR APIs and SMART on FHIR authorization for EHR platforms such as Epic and Oracle Health, with careful handling of protected health information.",
        },
        {
          title: "Maps and location services",
          body: "Google Maps Platform, Mapbox, and Apple MapKit for geocoding, routing, places search, and geofencing, with usage controls to keep request volume in check.",
        },
        {
          title: "Reliability patterns",
          body: "Retries with backoff, idempotency keys, circuit breakers, dead-letter queues, and reconciliation jobs that compare both sides and fix drift.",
        },
        {
          title: "Documentation and developer portals",
          body: "Generated reference docs, example requests, SDK generation where useful, and changelogs so partners know what changed and when.",
        },
      ],
    },
    process: {
      heading: "How an integration project runs",
      steps: [
        {
          title: "Inventory the systems",
          body: "We list every system involved, who owns it, how it authenticates, its limits, and which direction data flows. Sandbox access is requested on day one, because it is often the slowest part.",
        },
        {
          title: "Map the data",
          body: "Field-by-field mapping between your domain and each external model, including what happens with missing, conflicting, or deleted records.",
        },
        {
          title: "Design the contract",
          body: "Your own API surface is specified in OpenAPI or GraphQL and reviewed with the app team and any partners.",
        },
        {
          title: "Build adapters and tests",
          body: "Each integration sits behind its own adapter with contract tests and recorded fixtures, so vendor changes are caught before production.",
        },
        {
          title: "Monitor and reconcile",
          body: "Structured logs, alerts on failure rates, and scheduled reconciliation give you a clear picture of integration health after launch.",
        },
      ],
    },
    technologies: {
      heading: "Standards and platforms we integrate with",
      groups: [
        {
          label: "API styles and tooling",
          items: [
            "REST",
            "GraphQL",
            "gRPC",
            "OpenAPI 3",
            "Postman",
            "Pact contract testing",
            "OAuth 2.0 and OpenID Connect",
          ],
        },
        {
          label: "Payments and commerce",
          items: [
            "Stripe",
            "Braintree",
            "Adyen",
            "Square",
            "Apple Pay",
            "Google Pay",
            "StoreKit and Play Billing",
          ],
        },
        {
          label: "Business systems",
          items: [
            "Salesforce",
            "HubSpot",
            "NetSuite",
            "SAP",
            "Microsoft Dynamics 365",
            "Shopify",
          ],
        },
        {
          label: "Healthcare and location",
          items: [
            "HL7 FHIR",
            "SMART on FHIR",
            "Google Maps Platform",
            "Mapbox",
            "Apple MapKit",
          ],
        },
      ],
    },
    useCases: {
      heading: "Where integration is the main event",
      items: [
        {
          title: "Patient apps connected to the EHR",
          body: "Appointments, records, and messaging pulled from FHIR endpoints, with consent and access scopes handled correctly.",
          href: "/industries/healthcare-app-development",
        },
        {
          title: "Fintech apps on payment and banking rails",
          body: "Payment processors, account linking, and ledger updates that must reconcile to the cent.",
          href: "/industries/fintech-app-development",
        },
        {
          title: "Commerce apps synced with inventory",
          body: "Product, price, and stock data from Shopify or an ERP, with order status flowing back to the customer.",
          href: "/industries/ecommerce-app-development",
        },
        {
          title: "Field and logistics apps",
          body: "Work orders from the ERP, routing from a maps provider, and proof of delivery pushed back to operations.",
          href: "/industries/logistics-app-development",
        },
      ],
    },
    faqs: [
      {
        q: "How is this different from your backend development service?",
        a: "Backend development covers the whole server for an app: accounts, data, push, and admin tools. API development and integration focuses on contracts and connections, either designing an API that others will rely on or wiring your app into payment, CRM, ERP, EHR, and other external systems. Many projects need both, and the same team handles them.",
      },
      {
        q: "Can the app call third-party APIs directly?",
        a: "Sometimes, for public data such as maps tiles or when the vendor provides a mobile SDK designed for it. Anything involving secrets, money, or sensitive records should go through your server. That keeps keys out of the binary and lets you change vendors without an app release.",
      },
      {
        q: "Do you work with legacy systems that have no modern API?",
        a: "Yes. Older ERPs and line-of-business systems often expose SOAP services, database views, file drops, or batch exports. We build an adapter that turns those into a clean API your app can use, and we document the limits honestly.",
      },
      {
        q: "Can you integrate with Epic or other EHRs?",
        a: "We build against FHIR and SMART on FHIR, which is how most US EHR vendors expose data to third-party apps. Access usually requires registration or approval through the vendor's developer program, and the health system has to grant production access. We help you through that process; the approval itself is controlled by the vendor and the provider organization.",
      },
      {
        q: "What happens when a vendor changes their API?",
        a: "Each integration has contract tests and monitoring, so breaking changes surface quickly. Because the logic is isolated in an adapter on the server, the fix is usually a backend deploy rather than an app update. Ongoing upkeep can be covered by a maintenance arrangement.",
      },
      {
        q: "Which mobile app developers have experience integrating apps with Salesforce or other business software?",
        a: "Look for developers experienced with Salesforce, CRM and ERP platforms, payment systems, and business APIs. They should understand secure integration, data synchronization, authentication, and enterprise architecture.",
      },
      {
        q: "How can I find a mobile app developer experienced in integrating payment gateways and digital wallets?",
        a: "Review experience with payment gateways and wallets such as Stripe, PayPal, Apple Pay, and Google Pay. Developers should understand secure payment flows, transaction verification, tokenization, error handling, and applicable payment security requirements.",
      },
    ],
    cta: {
      heading: "Connect your app to the systems you already run",
      body: "List the platforms your app needs to talk to. We will map the data, flag the risks, and propose an integration plan.",
    },
    related: [
      "/services/backend-development",
      "/services/custom-app-development",
      "/solutions/enterprise-app-development",
      "/industries/fintech-app-development",
      "/industries/healthcare-app-development",
    ],
    guides: [
      "/resources/app-development-process",
      "/how-to-build-an-app/build-an-app-for-my-business",
      "/cost-pricing",
    ],
  },

  // 4. Mobile app testing
  {
    section: "services",
    slug: "mobile-app-testing",
    navLabel: "Mobile App Testing & QA",
    navBlurb: "Manual, automated, and device testing before release",
    title: "Mobile App Testing Services | ClickMasters",
    description:
      "Mobile app testing services for iOS and Android: test plans, real-device runs, UI automation with XCTest, Espresso, and Maestro, and release gates in CI.",
    h1: "Mobile app testing services",
    eyebrow: "Testing and QA",
    primaryKeyword: "mobile app testing services",
    secondaryKeywords: [
      "mobile qa services",
      "ios app testing",
      "android app testing",
      "mobile test automation",
      "real device testing",
    ],
    serviceType: "Mobile app testing and QA",
    intro: [
      "Users do not file bug reports. They leave a one-star review or uninstall. ClickMasters provides mobile app testing services that catch the failures users would otherwise find for you: the crash on an older Android device, the checkout that breaks when the network drops, the screen that becomes unreadable at large text sizes.",
      "We test apps we build and apps built by other teams. The work combines exploratory testing by people who know how mobile apps break, automated suites that run on every pull request, and a clear release checklist so that shipping to the App Store or Google Play is a decision based on evidence.",
    ],
    overview: {
      heading: "What good mobile QA looks like",
      paragraphs: [
        "Mobile testing has more variables than web testing. Device models, OS versions, screen sizes, permissions, background and foreground transitions, interrupted network, low storage, notifications arriving mid-flow, and two app stores with their own review rules. A useful test strategy decides which of those combinations matter for your users and covers them on purpose.",
        "The base of that strategy is automated: unit tests for logic, integration tests for API and storage layers, and a focused set of UI tests for the critical paths. On top sits manual and exploratory testing, which is still the fastest way to find usability problems, odd states, and bugs nobody thought to script. Both feed into crash reporting once the app is live.",
      ],
    },
    problems: {
      heading: "Quality problems teams bring to us",
      items: [
        {
          title: "Regressions in every release",
          body: "A fix in one screen breaks another, and nobody finds out until users do. There is no automated regression suite to catch it.",
        },
        {
          title: "Flaky UI tests nobody trusts",
          body: "The test suite fails randomly, so the team ignores red builds. Tests rely on sleeps and fragile selectors instead of stable identifiers and proper waits.",
        },
        {
          title: "Testing only on the developer's phone",
          body: "The app works on a recent iPhone and a flagship Android device. Users on smaller screens, older OS versions, or budget hardware see crashes and broken layouts.",
        },
        {
          title: "Store rejections at the last minute",
          body: "Apple or Google rejects a build over a missing privacy disclosure, a broken demo account, or a guideline issue that a pre-submission check would have caught.",
        },
        {
          title: "No plan for bad networks",
          body: "The app was tested on office Wi-Fi. On a weak cellular signal, requests hang, retries duplicate actions, and offline data is lost.",
        },
      ],
    },
    features: {
      heading: "What our mobile app testing services include",
      items: [
        {
          title: "Test strategy and plan",
          body: "A written plan covering scope, device and OS matrix, account roles, test data, and what gets automated versus tested by hand.",
        },
        {
          title: "Functional and regression testing",
          body: "Structured test cases for every feature, maintained in a test management tool, run before each release and after significant changes.",
        },
        {
          title: "Exploratory testing",
          body: "Time-boxed sessions by experienced testers probing interruptions, edge inputs, permission denials, backgrounding, and rotation.",
        },
        {
          title: "UI test automation",
          body: "XCTest and XCUITest for iOS, Espresso and Compose testing for Android, Maestro or Detox for cross-platform flows, and Appium where one suite must span both.",
        },
        {
          title: "Real-device coverage",
          body: "Runs on physical devices and device clouds such as Firebase Test Lab, BrowserStack, or AWS Device Farm, chosen to match your actual user base.",
        },
        {
          title: "API and backend testing",
          body: "Contract and integration tests against your API so mobile failures can be traced to the client or the server quickly.",
        },
        {
          title: "Performance and network testing",
          body: "Startup time, memory, battery impact, and frame rendering using Xcode Instruments and Android Studio profilers, plus throttled and offline network conditions.",
        },
        {
          title: "Accessibility and release readiness",
          body: "VoiceOver and TalkBack passes, large text checks, and a pre-submission review of store metadata, privacy labels, and review notes.",
        },
      ],
    },
    process: {
      heading: "How we set up testing on a project",
      steps: [
        {
          title: "Assess the current state",
          body: "We review existing tests, crash data, store reviews, and the release process to find where quality is leaking.",
        },
        {
          title: "Define the device matrix",
          body: "Using your analytics, we pick the devices and OS versions that represent your users, plus a few edge cases worth covering.",
        },
        {
          title: "Write and prioritize test cases",
          body: "Critical paths such as sign-in, purchase, and the core task come first. Each case has clear steps, data, and expected results.",
        },
        {
          title: "Automate the stable paths",
          body: "Reliable UI and API tests are added to CI with GitHub Actions, Bitrise, or your existing pipeline, so every pull request gets feedback.",
        },
        {
          title: "Run release cycles",
          body: "Each release candidate goes through regression, exploratory sessions, and a sign-off checklist before it is submitted to the stores.",
        },
        {
          title: "Close the loop in production",
          body: "Crash and error data from Crashlytics or Sentry feeds back into new test cases, so the same bug does not ship twice.",
        },
      ],
    },
    technologies: {
      heading: "Testing tools we use",
      groups: [
        {
          label: "Native automation",
          items: [
            "XCTest",
            "XCUITest",
            "Espresso",
            "Compose UI testing",
            "UI Automator",
          ],
        },
        {
          label: "Cross-platform automation",
          items: [
            "Maestro",
            "Detox",
            "Appium",
            "Flutter integration_test",
            "Patrol",
          ],
        },
        {
          label: "Devices and pipelines",
          items: [
            "Firebase Test Lab",
            "BrowserStack",
            "AWS Device Farm",
            "GitHub Actions",
            "Bitrise",
            "Fastlane",
          ],
        },
        {
          label: "Monitoring and performance",
          items: [
            "Firebase Crashlytics",
            "Sentry",
            "Xcode Instruments",
            "Android Studio Profiler",
            "Charles Proxy",
          ],
        },
      ],
    },
    useCases: {
      heading: "When to bring in dedicated QA",
      items: [
        {
          title: "Before a first public launch",
          body: "A focused test cycle on the core flows and a store-readiness review before an MVP goes to real users.",
          href: "/solutions/mvp-development",
        },
        {
          title: "Apps that handle money",
          body: "Payment, refund, and balance flows tested against failure cases, duplicate submissions, and interrupted sessions.",
          href: "/industries/fintech-app-development",
        },
        {
          title: "Cross-platform codebases",
          body: "Flutter and React Native apps still behave differently per platform. Testing confirms the shared code holds on both.",
          href: "/services/cross-platform-app-development",
        },
        {
          title: "Ongoing release support",
          body: "Regression testing folded into a maintenance plan so every OS update and feature release is checked the same way.",
          href: "/services/app-maintenance",
        },
      ],
    },
    faqs: [
      {
        q: "Can you test an app another company built?",
        a: "Yes. We need a build, test accounts, and access to any staging backend. If you want automation, read access to the source code helps us add stable test identifiers and wire tests into your CI, but manual and exploratory testing can start without it.",
      },
      {
        q: "Should we automate everything?",
        a: "No. Automate the paths that are stable and run often, such as sign-in, the core task, and checkout. Keep exploratory and usability testing manual. A small suite that is reliable is worth far more than a large one that fails randomly.",
      },
      {
        q: "How many devices do we need to test on?",
        a: "Enough to represent your real users. We start from your analytics or target market and choose a matrix across screen sizes, OS versions, and manufacturers, then use device clouds to widen coverage without buying every phone.",
      },
      {
        q: "Which automation framework should we use?",
        a: "It depends on the stack. XCUITest and Espresso give the most control for native apps. Maestro is quick to write and readable for cross-platform flows. Detox suits React Native, and Flutter has its own integration_test package. Appium fits when one suite must cover both platforms and several app types.",
      },
      {
        q: "Do you help with App Store and Google Play rejections?",
        a: "Yes. We review rejection notices, fix or document the issue, and add the check to the release checklist. Before submission we review privacy labels, data safety forms, demo credentials, and guideline-sensitive features to reduce the chance of rejection.",
      },
      {
        q: "Which mobile app development companies provide accessibility testing for apps?",
        a: "Look for companies that test screen readers, keyboard navigation, color contrast, text resizing, and assistive technology compatibility. Experience with WCAG guidance and iOS and Android accessibility features is valuable.",
      },
    ],
    cta: {
      heading: "Find the bugs before your users do",
      body: "Send us your app and your biggest quality worry. We will recommend a testing plan sized to your release schedule and risk.",
    },
    related: [
      "/services/app-maintenance",
      "/services/mobile-app-development",
      "/services/ios-app-development",
      "/services/android-app-development",
      "/services/cross-platform-app-development",
    ],
    guides: [
      "/resources/app-development-process",
      "/android-development/publish-to-google-play",
      "/ios-development/develop-ios-app",
    ],
  },

  // 5. App maintenance and support
  {
    section: "services",
    slug: "app-maintenance",
    navLabel: "App Maintenance & Support",
    navBlurb: "OS updates, crash fixes, monitoring, and SDK upkeep",
    title: "App Maintenance and Support Services | ClickMasters",
    description:
      "App maintenance and support services: OS and SDK updates, store policy changes, crash triage, monitoring, and security patches that keep your app shipping.",
    h1: "App maintenance and support services",
    eyebrow: "Maintenance and support",
    primaryKeyword: "app maintenance and support services",
    secondaryKeywords: [
      "mobile app maintenance",
      "app support services",
      "ios update support",
      "android target sdk update",
      "app crash monitoring",
    ],
    serviceType: "Mobile app maintenance and support",
    intro: [
      "An app that nobody touches does not stay working. Apple and Google release major OS versions every year, raise the minimum SDK requirements for store submissions, and change privacy and payment rules. Third-party SDKs deprecate old versions. ClickMasters offers app maintenance and support services that keep up with that churn so your app stays installable, stable, and accepted by the stores.",
      "Maintenance is also how you learn what is going wrong. We watch crash reports, error rates, and store reviews, triage what we find, and fix the issues that affect the most users first. You get a predictable rhythm of small, safe releases rather than an emergency every time something outside your control changes.",
    ],
    overview: {
      heading: "Why apps need ongoing maintenance",
      paragraphs: [
        "Google Play requires new apps and updates to target a recent Android API level, and the deadline moves each year. Apple periodically requires builds to use a recent Xcode and iOS SDK. Each new OS can change permission behavior, background execution limits, or how notifications and photos are accessed. None of this is optional if you want to keep shipping updates.",
        "Dependencies age as well. Payment SDKs, analytics libraries, Firebase, React Native, and Flutter all release breaking versions and eventually stop supporting old ones. Left alone, the gap grows until a simple bug fix requires a week of upgrades first. Regular, small updates keep that gap narrow and the codebase easy to work in.",
        "Support covers the human side: someone who knows the app answers when a feature misbehaves, a store review flags an issue, or a backend certificate is about to expire.",
      ],
    },
    problems: {
      heading: "What happens without maintenance",
      items: [
        {
          title: "Blocked from releasing updates",
          body: "The app targets an old Android API level or builds with an outdated Xcode, so the stores will not accept a new version until it is upgraded.",
        },
        {
          title: "Crashes after an OS release",
          body: "A new iOS or Android version changes behavior, and a flow that worked last month now crashes for everyone who updated their phone.",
        },
        {
          title: "Deprecated SDKs and services",
          body: "A sign-in provider, payment SDK, or push service retires an old API. The feature stops working on a date someone else chose.",
        },
        {
          title: "Policy and privacy changes",
          body: "New privacy manifest requirements, data safety disclosures, account deletion rules, or payment policy updates go unaddressed until a rejection notice arrives.",
        },
        {
          title: "No one watching production",
          body: "Crash rates climb and reviews turn negative, but nobody is assigned to look at the dashboards or act on what they show.",
        },
      ],
    },
    features: {
      heading: "What our app maintenance and support services cover",
      items: [
        {
          title: "OS release readiness",
          body: "We test against iOS and Android betas each year, fix compatibility issues early, and adopt new requirements before they become store deadlines.",
        },
        {
          title: "Target SDK and toolchain upgrades",
          body: "Android target API updates, Xcode and Swift upgrades, Gradle and Kotlin versions, and Flutter or React Native framework upgrades done on a schedule.",
        },
        {
          title: "Dependency management",
          body: "Regular review of third-party libraries for deprecations and vulnerabilities, with tools like Dependabot or Renovate, and planned upgrades instead of forced ones.",
        },
        {
          title: "Crash and error triage",
          body: "Daily review of Firebase Crashlytics or Sentry, grouping issues by impact, and fixing the ones that affect the most users or the most valuable flows first.",
        },
        {
          title: "Monitoring and alerting",
          body: "Alerts on crash-free rate, API error rates, and backend health, so problems are noticed by us before they are noticed by your users.",
        },
        {
          title: "Store policy compliance",
          body: "Privacy manifests, App Store privacy labels, Google Play data safety forms, account deletion, and payment rules kept current as policies change.",
        },
        {
          title: "Security patches",
          body: "Fixes for vulnerable dependencies, certificate and key rotation, and review of authentication and data storage as new guidance emerges.",
        },
        {
          title: "Small enhancements",
          body: "Room in each cycle for minor features, copy changes, and UX fixes, so the app improves instead of only standing still.",
        },
      ],
    },
    process: {
      heading: "How maintenance works with us",
      steps: [
        {
          title: "Onboarding audit",
          body: "We review the codebase, build setup, dependencies, store accounts, and monitoring. You get a written list of risks ranked by urgency.",
        },
        {
          title: "Stabilize the pipeline",
          body: "Reproducible builds, signing managed in CI with Fastlane, and access to store consoles and crash tools set up properly.",
        },
        {
          title: "Agree the rhythm",
          body: "We set a release cadence, response expectations for different severities, and how requests are submitted and prioritized.",
        },
        {
          title: "Run regular cycles",
          body: "Each cycle includes crash fixes, dependency updates, any requested changes, regression testing, and a staged rollout to the stores.",
        },
        {
          title: "Report and plan ahead",
          body: "Regular summaries of what changed, what we found, and upcoming OS or policy deadlines that will need attention.",
        },
      ],
    },
    technologies: {
      heading: "Tools we use to keep apps healthy",
      groups: [
        {
          label: "Monitoring",
          items: [
            "Firebase Crashlytics",
            "Sentry",
            "Datadog",
            "Google Play Console vitals",
            "App Store Connect metrics",
          ],
        },
        {
          label: "Build and release",
          items: [
            "Fastlane",
            "GitHub Actions",
            "Bitrise",
            "TestFlight",
            "Play Console staged rollouts",
            "Firebase App Distribution",
          ],
        },
        {
          label: "Dependency and security",
          items: [
            "Dependabot",
            "Renovate",
            "Snyk",
            "OWASP MASVS",
            "Gradle version catalogs",
            "Swift Package Manager",
          ],
        },
      ],
    },
    useCases: {
      heading: "Who uses our maintenance service",
      items: [
        {
          title: "Teams whose original developer has moved on",
          body: "We take over an app built by a freelancer or agency, document it, and keep it shipping.",
        },
        {
          title: "Companies that just launched",
          body: "The first months after launch surface the most bugs. Maintenance keeps a team on hand to respond quickly.",
          href: "/solutions/mvp-development",
        },
        {
          title: "Apps that have fallen behind",
          body: "When the gap is too large for routine updates, a modernization project closes it and maintenance keeps it closed.",
          href: "/services/app-modernization",
        },
        {
          title: "Enterprise and internal apps",
          body: "Line-of-business apps that must keep working through OS updates and device fleet changes, with predictable support.",
          href: "/solutions/enterprise-app-development",
        },
      ],
    },
    faqs: [
      {
        q: "Can you maintain an app you did not build?",
        a: "Yes, and that is common. We start with an audit of the code, build process, and dependencies, then document what we find. If something needs to be fixed before routine maintenance is practical, such as a broken build or an outdated framework, we tell you up front.",
      },
      {
        q: "What do we need to give you?",
        a: "Access to the source repository, the App Store Connect and Google Play Console accounts with appropriate roles, signing credentials or the ability to set them up, crash reporting, and any backend environments. We help you grant access in a way that keeps you in control.",
      },
      {
        q: "How do you handle urgent issues?",
        a: "We agree severity levels and response expectations at the start. A crash affecting a core flow is handled differently from a cosmetic bug. Fixes for critical issues go out as soon as they are tested, using expedited review when the situation warrants it.",
      },
      {
        q: "Does maintenance include new features?",
        a: "Small enhancements fit within a maintenance arrangement. Larger features are scoped separately so they get proper design and testing without crowding out the upkeep work.",
      },
      {
        q: "How is app maintenance priced?",
        a: "It depends on the size of the app, the number of platforms, backend involvement, and how quickly you need responses. We recommend a scope after the onboarding audit. Our cost guide explains how ongoing costs fit into the total cost of owning an app.",
      },
      {
        q: "Can a mobile development company maintain and update an existing app?",
        a: "Yes. Services can include bug fixing, security updates, performance optimization, operating system compatibility, UI/UX improvements, API integrations, and new feature development. Regular maintenance helps keep applications secure, functional, and up to date.",
      },
      {
        q: "What ongoing support should I expect after an app launches?",
        a: "Post-launch support can include bug fixes, security updates, performance monitoring, operating system compatibility, feature enhancements, and troubleshooting. Agree on maintenance coverage, response times, costs, and support arrangements before launch.",
      },
      {
        q: "How do I find app development partners that offer post-launch maintenance agreements?",
        a: "Look for maintenance agreements covering bug fixes, security updates, performance monitoring, OS compatibility, and feature enhancements. Review response times, service levels, costs, support coverage, and exclusions before signing.",
      },
      {
        q: "What app analytics and crash-reporting tools can a development team integrate?",
        a: "Teams can integrate tools such as Firebase Analytics, Firebase Crashlytics, Sentry, and Mixpanel. These help monitor user engagement, crashes, performance, and usage patterns so businesses can identify issues and make informed improvements.",
      },
    ],
    cta: {
      heading: "Keep your app current and stable",
      body: "Tell us about your app and when it was last updated. We will review it and outline what it needs to stay healthy.",
    },
    related: [
      "/services/mobile-app-testing",
      "/services/app-modernization",
      "/services/ios-app-development",
      "/services/android-app-development",
      "/services/backend-development",
    ],
    guides: [
      "/cost-pricing/cost-to-develop-an-app",
      "/android-development/publish-to-google-play",
      "/ios-development",
    ],
  },

  // 6. App modernization
  {
    section: "services",
    slug: "app-modernization",
    navLabel: "App Modernization",
    navBlurb: "Migrate legacy apps to modern native or cross-platform",
    title: "App Modernization Services | ClickMasters",
    description:
      "App modernization services for legacy apps: incremental migration or rewrite, Objective-C to Swift, Java to Kotlin, and Cordova to native or Flutter.",
    h1: "App modernization services for legacy mobile apps",
    eyebrow: "Legacy app modernization",
    primaryKeyword: "app modernization services",
    secondaryKeywords: [
      "legacy app modernization",
      "objective-c to swift migration",
      "java to kotlin migration",
      "cordova to flutter migration",
      "convert website to mobile app",
    ],
    serviceType: "Mobile app modernization",
    intro: [
      "Every older app reaches a point where changes take too long, crashes are hard to trace, and nobody wants to touch certain files. ClickMasters provides app modernization services that move a legacy mobile app onto a current stack without stopping the business that depends on it. That might mean migrating Objective-C to Swift, Java to Kotlin, a Cordova or Ionic app to native or Flutter, or turning a mobile website into a real app.",
      "The first decision is not which framework to use. It is whether to rewrite or to migrate in place. We make that call from the code, your roadmap, and the risk you can tolerate, and we write down the reasoning so you can check it.",
    ],
    overview: {
      heading: "Rewrite or incremental migration",
      paragraphs: [
        "A full rewrite builds a new app alongside the old one and switches users over when it reaches parity. It suits apps where the architecture is the problem, the technology is a dead end, or the product itself is changing. The risk is the long gap where the old app still needs fixes, the new one is not done, and parity keeps moving.",
        "An incremental migration replaces the app piece by piece while it keeps shipping. Swift and Objective-C interoperate in the same target. Kotlin and Java live side by side in one module. Flutter and React Native can be embedded into existing native apps screen by screen. This approach delivers value continuously and lowers risk, though it requires discipline to keep the boundary between old and new clean.",
        "Most modernization projects use some of both: an incremental path for the bulk of the app, with targeted rewrites of the modules that cannot be saved. We also treat modernization as a business solution, not just a code exercise. The goal is a faster release cycle, fewer production incidents, and a codebase new engineers can learn.",
      ],
    },
    problems: {
      heading: "Signs an app needs modernizing",
      items: [
        {
          title: "Features take far longer than they should",
          body: "Simple changes ripple through tightly coupled code. Estimates grow, and the team hesitates to touch anything important.",
        },
        {
          title: "A framework that is fading",
          body: "Cordova, PhoneGap, Xamarin, and older hybrid stacks have shrinking support. Plugins break on new OS versions and fixes depend on unmaintained projects.",
        },
        {
          title: "Hard to hire for",
          body: "Objective-C and older Java Android patterns are fewer engineers' first language now. The codebase depends on knowledge only a few people hold.",
        },
        {
          title: "Performance and UX gaps",
          body: "WebView-based screens feel slow next to native apps, scroll poorly, and cannot use platform features users expect.",
        },
        {
          title: "Store requirements you cannot meet",
          body: "Toolchain and SDK requirements from Apple and Google become difficult or impossible to satisfy on the old stack.",
        },
      ],
    },
    features: {
      heading: "What our app modernization services include",
      items: [
        {
          title: "Codebase and architecture assessment",
          body: "A review of structure, dependencies, test coverage, crash data, and build health, with a recommendation on rewrite versus migration and the reasons for it.",
        },
        {
          title: "Objective-C to Swift migration",
          body: "File-by-file conversion using bridging headers, with new features written in Swift and SwiftUI adopted where it fits alongside UIKit.",
        },
        {
          title: "Java to Kotlin migration",
          body: "Incremental conversion with Kotlin coroutines replacing callbacks and AsyncTask, and Jetpack Compose introduced through interop with existing XML views.",
        },
        {
          title: "Hybrid to native or cross-platform",
          body: "Moving Cordova, Ionic, or Xamarin apps to native Swift and Kotlin, or to Flutter or React Native, with a plan for plugins that have no direct equivalent.",
        },
        {
          title: "Web-to-app conversion",
          body: "Turning a mobile website or PWA into a store app with native navigation, push notifications, offline support, and device features, not just a wrapped WebView.",
        },
        {
          title: "Architecture refactoring",
          body: "Breaking up massive view controllers and activities into testable layers, introducing dependency injection, and modularizing the codebase.",
        },
        {
          title: "Backend and API modernization",
          body: "Versioned APIs, modern authentication, and cleanup of the server endpoints that the old app relied on in fragile ways.",
        },
        {
          title: "Safe cutover and data migration",
          body: "Preserving user sessions, local data, and settings across the switch, with feature flags and staged rollouts so problems can be caught early.",
        },
      ],
    },
    process: {
      heading: "How a modernization project runs",
      steps: [
        {
          title: "Assess",
          body: "We read the code, run the build, review crash and usage data, and interview the people who maintain it. The output is a written assessment and options.",
        },
        {
          title: "Choose the path",
          body: "Rewrite, incremental migration, or a mix, with the target stack and the order of work agreed against your roadmap.",
        },
        {
          title: "Build a safety net",
          body: "Before changing behavior, we add tests around the critical flows and set up CI, crash reporting, and feature flags.",
        },
        {
          title: "Migrate in slices",
          body: "Modules or screens are moved one at a time, each released to users so value arrives continuously and risk stays small.",
        },
        {
          title: "Cut over and retire",
          body: "Remaining legacy code is removed, data and sessions are migrated, and old dependencies are retired.",
        },
        {
          title: "Hand off or maintain",
          body: "Documentation and a walkthrough for your team, or an ongoing maintenance arrangement to keep the new codebase current.",
        },
      ],
    },
    technologies: {
      heading: "From and to: the stacks we work with",
      groups: [
        {
          label: "Legacy stacks we migrate from",
          items: [
            "Objective-C",
            "Java on Android",
            "Apache Cordova and PhoneGap",
            "Ionic",
            "Xamarin",
            "WebView wrappers",
          ],
        },
        {
          label: "Modern targets",
          items: [
            "Swift and SwiftUI",
            "Kotlin and Jetpack Compose",
            "Flutter",
            "React Native",
            "Kotlin Multiplatform",
          ],
        },
        {
          label: "Migration tooling",
          items: [
            "Bridging headers",
            "Android Studio Java-to-Kotlin converter",
            "Flutter add-to-app",
            "React Native brownfield integration",
            "LaunchDarkly or Firebase Remote Config",
          ],
        },
      ],
    },
    useCases: {
      heading: "Common modernization scenarios",
      items: [
        {
          title: "An aging native iOS app",
          body: "An Objective-C app with UIKit screens moves to Swift and SwiftUI over several releases without a feature freeze.",
          href: "/services/ios-app-development",
        },
        {
          title: "An Android app on old patterns",
          body: "Java, AsyncTask, and XML layouts migrate to Kotlin, coroutines, and Compose, with targeted refactoring of the riskiest modules.",
          href: "/services/android-app-development",
        },
        {
          title: "A hybrid app moving to Flutter",
          body: "A Cordova or Ionic app is rebuilt in Flutter to get one codebase with native-quality performance on both platforms.",
          href: "/services/flutter-app-development",
        },
        {
          title: "Two native apps consolidated",
          body: "Separate iOS and Android codebases merged into React Native, starting with shared screens embedded in the existing apps.",
          href: "/services/react-native-app-development",
        },
        {
          title: "Enterprise apps tied to old systems",
          body: "Internal apps modernized alongside the backend and integrations they depend on.",
          href: "/solutions/enterprise-app-development",
        },
      ],
    },
    faqs: [
      {
        q: "Should we rewrite our app or migrate it gradually?",
        a: "Gradual migration is usually safer because the app keeps shipping and each step is small. A rewrite makes sense when the architecture or technology cannot support where the product is going, or when the codebase is small enough that rebuilding is simpler than untangling it. We recommend a path after reviewing the code and your plans, and we explain the tradeoffs in writing.",
      },
      {
        q: "Will users lose their data or have to log in again?",
        a: "They should not. We plan migration of local storage, keychain or keystore entries, and session tokens as part of the work, and we test the upgrade path from older app versions, not just fresh installs.",
      },
      {
        q: "Can we keep releasing features during modernization?",
        a: "With an incremental approach, yes. New features are written in the new stack while old code is migrated around them. During a full rewrite, we usually agree a short list of essential fixes for the old app and hold larger features for the new one.",
      },
      {
        q: "Should we move to Flutter, React Native, or native?",
        a: "It depends on your team, your performance needs, and how much platform-specific functionality the app uses. Native gives the closest fit to each platform. Flutter and React Native reduce duplicated work across iOS and Android. Our Flutter vs React Native and iOS vs Android resources walk through the factors.",
      },
      {
        q: "Can you turn our website into a mobile app?",
        a: "Yes. We avoid simply wrapping the site in a WebView, since Apple may reject apps that add little beyond the website and users notice the difference. Instead we build native or cross-platform screens for the core tasks, reuse your existing APIs, and add push, offline support, and device features.",
      },
      {
        q: "What does modernization cost?",
        a: "It depends on the size and condition of the codebase, the target stack, and whether you choose a rewrite or a migration. We estimate after an assessment. The cost guide explains the factors behind app budgets.",
      },
      {
        q: "Which firms offer mobile app modernization services for enterprise systems?",
        a: "Modernization firms upgrade legacy apps through code and architecture improvements, modern UI/UX, cloud integration, API development, and database modernization. Look for enterprise system experience and a migration plan that protects data and minimizes disruption.",
      },
      {
        q: "Can a mobile app development company help migrate an app to a new technology stack?",
        a: "Yes. An experienced company can assess existing code, plan architecture changes, migrate databases, rebuild APIs, transfer data, and test the new app. A structured migration plan helps reduce downtime and protect existing information.",
      },
    ],
    cta: {
      heading: "Get a clear modernization plan",
      body: "Share your app and what is slowing you down. We will assess the code and recommend a path, rewrite or migrate, with the reasons spelled out.",
    },
    related: [
      "/services/app-maintenance",
      "/services/ios-app-development",
      "/services/android-app-development",
      "/services/flutter-app-development",
      "/services/react-native-app-development",
      "/services/cross-platform-app-development",
    ],
    guides: [
      "/resources/flutter-vs-react-native",
      "/how-to-build-an-app/hybrid-app-development",
      "/ios-development/swift-app-development",
      "/cost-pricing",
    ],
  },
];
