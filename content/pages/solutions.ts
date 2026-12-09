import type { LandingPage } from "./types";

export const solutionPages: LandingPage[] = [
  // 1. MVP development
  {
    section: "solutions",
    slug: "mvp-development",
    navLabel: "MVP Development",
    navBlurb: "Ship a focused first release and learn fast",
    title: "MVP App Development for Startups | ClickMasters",
    description:
      "MVP app development for startups: a narrow first release on iOS, Android or cross-platform, built to test one risky assumption and grow without a rewrite.",
    h1: "MVP app development for startups that need real answers",
    eyebrow: "Startup MVP development",
    primaryKeyword: "mvp app development",
    secondaryKeywords: [
      "startup mvp development",
      "minimum viable product app",
      "mvp mobile app",
      "mvp development company",
    ],
    serviceType: "MVP app development",
    intro: [
      "An MVP is not a smaller version of the full product. It is the least software that can answer the question your company is betting on: will people sign up, pay, come back, or switch from what they use today? ClickMasters does MVP app development for founders who want that answer from real users in the App Store and Google Play, not from a slide.",
      "We help you cut scope down to the one loop that matters, build it properly on iOS, Android, Flutter or React Native, and instrument it so the first cohort of users tells you something you can act on. The code is written to be kept, because the most common MVP failure is not a bad idea. It is a prototype that has to be thrown away the week it starts working.",
    ],
    overview: {
      heading: "What a good MVP build actually delivers",
      paragraphs: [
        "A useful first release has three parts: a core flow a new user can finish without help, analytics that show where they stop, and a backend that will not collapse when you add the second feature. Everything else is negotiable. Onboarding carousels, settings screens, social login with four providers and an admin dashboard with charts can usually wait, or be replaced by a spreadsheet and a support inbox for the first few months.",
        "Our MVP app development work starts with the assumption you are testing and works backward. If the risk is demand, we optimize for speed to a store listing and clear conversion events. If the risk is a technical capability, such as reliable background location or a camera pipeline, we prove that piece first, before polishing anything around it. If the risk is retention, we make sure notifications, re-engagement and cohort tracking are in the first build, not the third.",
        "You own the repository, the store accounts and the cloud project from day one. When the MVP works and you raise or hire, your next team inherits a documented codebase rather than a mystery.",
      ],
    },
    problems: {
      heading: "Where startup MVPs usually go wrong",
      items: [
        {
          title: "Scope that keeps growing",
          body: "Every stakeholder adds one more must-have, and the first release slips until the runway is gone. We keep a written cut list so deferred features are visible and deliberate, not forgotten.",
        },
        {
          title: "A prototype that cannot be extended",
          body: "No-code tools and rushed builds are fine for a demo but often hit a wall on auth, data model or performance. We choose a stack that supports the next twelve months of features.",
        },
        {
          title: "Launching without measurement",
          body: "Downloads alone say very little. Without events on the core flow, you cannot tell a weak idea from a confusing screen. Analytics are part of the definition of done.",
        },
        {
          title: "Store review surprises",
          body: "Login requirements, account deletion, in-app purchase rules and privacy labels catch first-time founders off guard. We plan for review guidelines before the build, not after a rejection.",
        },
        {
          title: "Building two native apps too early",
          body: "Two separate codebases double the work of every experiment. For most early products a single cross-platform codebase is the faster way to learn, with native modules where needed.",
        },
      ],
    },
    features: {
      heading: "What is included in our MVP app development",
      items: [
        {
          title: "Assumption and scope workshop",
          body: "We write down the riskiest assumption, the core user loop that tests it, and what is explicitly out of scope for version one.",
        },
        {
          title: "Clickable prototype",
          body: "A tappable Figma prototype of the core flow, so you can put it in front of a handful of target users before code is written.",
        },
        {
          title: "Production-grade core flow",
          body: "The screens that matter are built with real auth, real data and error states, not placeholders that collapse on a slow network.",
        },
        {
          title: "Lean backend",
          body: "A managed backend such as Firebase or Supabase, or a small Node.js API, chosen so you are not paying for infrastructure you do not need yet.",
        },
        {
          title: "Product analytics and crash reporting",
          body: "Funnel events, retention cohorts and crash reports wired in from the first TestFlight build, so the first users produce usable data.",
        },
        {
          title: "Beta and store launch",
          body: "TestFlight and Google Play internal testing for early users, then store listings, privacy disclosures and review submission for the public release.",
        },
        {
          title: "Post-launch iteration",
          body: "Short build cycles after launch to act on what the data shows: fix the drop-off, cut the unused feature, double down on the one that works.",
        },
      ],
    },
    process: {
      heading: "How we take an MVP from idea to the store",
      steps: [
        {
          title: "Define the bet",
          body: "We agree on the assumption, the target user, the success signal and the cut list. This becomes the brief every later decision is checked against.",
        },
        {
          title: "Prototype and validate",
          body: "Design the core flow, test the prototype with real prospects, and adjust before engineering time is committed.",
        },
        {
          title: "Build in short increments",
          body: "Weekly builds you can install on your phone, with a running list of what is done, what is next and what was cut.",
        },
        {
          title: "Private beta",
          body: "Ship to a small group through TestFlight and Play testing tracks, fix the issues they hit, and confirm the analytics are recording what we expect.",
        },
        {
          title: "Public launch",
          body: "Store listings, screenshots, review submission and a release checklist, followed by monitoring of crashes and the core funnel.",
        },
        {
          title: "Learn and decide",
          body: "Review the data with you and plan the next iteration, whether that is doubling down, adjusting the offer or changing direction.",
        },
      ],
    },
    technologies: {
      heading: "A stack chosen for speed now and room later",
      intro:
        "For most MVPs we recommend one cross-platform codebase and a managed backend. Native Swift or Kotlin makes sense when the product depends on deep platform features.",
      groups: [
        {
          label: "App",
          items: [
            "Flutter",
            "React Native with Expo",
            "Swift and SwiftUI",
            "Kotlin and Jetpack Compose",
          ],
        },
        {
          label: "Backend",
          items: ["Firebase", "Supabase", "Node.js", "PostgreSQL"],
        },
        {
          label: "Measurement and release",
          items: [
            "Mixpanel or Amplitude",
            "Firebase Crashlytics or Sentry",
            "TestFlight",
            "Google Play testing tracks",
          ],
        },
      ],
    },
    useCases: {
      heading: "Common startup MVP shapes",
      items: [
        {
          title: "Two-sided marketplace pilot",
          body: "One city or one category, with manual matching behind the scenes until demand justifies automation.",
          href: "/solutions/marketplace-app-development",
        },
        {
          title: "Mobile companion to a SaaS product",
          body: "A focused mobile client covering the one job users want on the go, rather than full parity with the web app.",
          href: "/solutions/saas-app-development",
        },
        {
          title: "AI-assisted consumer app",
          body: "A narrow feature built on a model API with cost limits and evaluation in place before scaling usage.",
          href: "/solutions/ai-mobile-app-development",
        },
        {
          title: "Subscription content or coaching app",
          body: "Content, a paywall using the store's billing, and the retention hooks that show whether people stay.",
          href: "/industries/fitness-app-development",
        },
      ],
    },
    faqs: [
      {
        q: "How do you decide what goes into the MVP?",
        a: "We start from the assumption you need to test and keep only the features required for a new user to complete that loop. Everything else goes on a written cut list. Login, analytics and crash reporting stay in; most settings, secondary roles and nice-to-have integrations wait until users ask for them.",
      },
      {
        q: "Should my MVP be native or cross-platform?",
        a: "For most startups, a single Flutter or React Native codebase is the faster way to reach both stores and iterate. Native is worth it when the core value depends on platform-specific capabilities such as advanced camera work, Bluetooth hardware or heavy background processing. We make the recommendation after the scope workshop, not before.",
      },
      {
        q: "Will we have to rebuild the app after the MVP?",
        a: "That is what we try to prevent. We use mainstream frameworks, a clear data model and tests on the critical paths, so the MVP becomes version one of the product rather than a throwaway. Some parts may be replaced as you scale, such as moving off a managed backend, but the app itself should carry forward.",
      },
      {
        q: "How long does MVP app development take?",
        a: "It depends on the number of user roles, integrations, payments and how finished the design is when we start. We give you a scoped plan with milestones after the discovery workshop. Cutting scope is almost always the most effective lever on timeline.",
      },
      {
        q: "What does an MVP cost?",
        a: "Cost follows the same drivers as timeline: platforms, roles, payments, integrations and design readiness. Our cost guide explains how those decisions add up, and we provide a scoped estimate once the brief is written.",
      },
      {
        q: "Who owns the code and accounts?",
        a: "You do. The repository, App Store Connect and Google Play Console accounts, and cloud projects are set up under your organization from the start, and we work inside them.",
      },
      {
        q: "How do I choose the best mobile app development company for my startup?",
        a: "Choose a mobile app development company with proven experience, a strong portfolio, positive client reviews, and expertise in iOS, Android, and cross-platform development. Look for transparent pricing, effective communication, scalable solutions, and ongoing technical support to ensure your startup receives a reliable mobile application.",
      },
      {
        q: "How can I find a reliable mobile app development partner for my startup?",
        a: "Review the company's portfolio, technical expertise, client feedback, development process, and pricing transparency. Choose a partner that understands your startup's goals and can deliver scalable, user-friendly applications with ongoing development and post-launch support.",
      },
      {
        q: "Which mobile engineering consultants are best for Series A startups?",
        a: "Look for consultants who provide technical strategy, product architecture, MVP development, and scalable mobile solutions. Experience with iOS, Android, cloud infrastructure, and agile delivery can help a startup optimize development and prepare for growth.",
      },
      {
        q: "How can I request a consultation with a mobile app product discovery workshop provider?",
        a: "Share your idea, target audience, goals, and initial feature requirements. A discovery workshop may cover product strategy, user research, competitor analysis, feature prioritization, technical feasibility, and MVP planning to create a development roadmap.",
      },
    ],
    cta: {
      heading: "Tell us the assumption you need to test",
      body: "Send a short description of your idea, your target user and what success would look like. We will reply with how we would scope the first release.",
    },
    related: [
      "/services/cross-platform-app-development",
      "/services/mobile-app-design",
      "/services/backend-development",
      "/solutions/saas-app-development",
      "/solutions/marketplace-app-development",
    ],
    guides: [
      "/how-to-build-an-app",
      "/cost-pricing/cost-to-develop-an-app",
      "/resources/flutter-vs-react-native",
    ],
  },

  // 2. Enterprise app development
  {
    section: "solutions",
    slug: "enterprise-app-development",
    navLabel: "Enterprise App Development",
    navBlurb: "Secure, managed apps for large organizations",
    title: "Enterprise Mobile App Development | ClickMasters",
    description:
      "Enterprise mobile app development with SSO, MDM, role-based access and integrations into SAP, Salesforce or ServiceNow, built for security review.",
    h1: "Enterprise mobile app development built for IT, security and the people in the field",
    eyebrow: "Enterprise mobile solutions",
    primaryKeyword: "enterprise mobile app development",
    secondaryKeywords: [
      "enterprise app development company",
      "mdm app development",
      "sso mobile app",
      "internal enterprise apps",
    ],
    serviceType: "Enterprise mobile app development",
    intro: [
      "Enterprise apps are judged by two audiences at once. Employees want an app that is fast and obvious on a phone in a warehouse, a hospital corridor or a client site. IT and security want single sign-on, device management, least-privilege access and an audit trail. Most projects that stall do so because one of those audiences was treated as an afterthought.",
      "ClickMasters provides enterprise mobile app development for organizations that need both. We build iOS, Android and cross-platform apps that sign in through your identity provider, deploy through your MDM, respect your role model and talk to the systems of record you already run, then we document them so your security team can review and approve them.",
    ],
    overview: {
      heading: "What makes enterprise mobile different",
      paragraphs: [
        "Consumer apps optimize for sign-up. Enterprise apps optimize for the first day an employee opens a managed device and expects the app to already be there, already know who they are, and already show only what their role allows. That means SAML or OpenID Connect sign-in through Microsoft Entra ID, Okta or Ping; app configuration pushed by Intune, Jamf or Workspace ONE; and data protection policies that control copy, paste, screenshots and local storage.",
        "Integration is usually the largest part of the work. Field technicians need work orders from ServiceNow or SAP, sales teams need accounts and opportunities from Salesforce, and operations staff need inventory or asset data that lives behind a corporate firewall. We design a backend-for-frontend layer that shapes those APIs for mobile, caches what can be cached, and handles the reality of intermittent connectivity.",
        "Distribution is different too. Internal apps generally go out as custom apps through Apple Business Manager and through managed Google Play as private apps, assigned to devices and groups by your MDM rather than downloaded from a public store listing.",
      ],
    },
    problems: {
      heading: "Problems we solve for enterprise teams",
      items: [
        {
          title: "Separate passwords for every tool",
          body: "Employees juggle credentials and IT fields reset requests. Federated SSO with your existing identity provider removes a whole category of support tickets and risk.",
        },
        {
          title: "Apps that fail security review",
          body: "Projects stall when nobody can answer how tokens are stored, how data at rest is protected, or what happens on a lost device. We build to answer those questions in writing.",
        },
        {
          title: "Data trapped in back-office systems",
          body: "SAP, Salesforce and ServiceNow hold the data people need in the field, but their standard mobile clients rarely fit a specific workflow. A purpose-built app can surface exactly the right slice.",
        },
        {
          title: "Connectivity that cannot be assumed",
          body: "Basements, rural sites and secure facilities have poor signal. Apps must queue work offline and sync safely without overwriting someone else's changes.",
        },
        {
          title: "Messy distribution and updates",
          body: "Side-loaded builds and shared links are hard to control. Managed distribution lets IT assign, update and revoke apps by group.",
        },
      ],
    },
    features: {
      heading: "Enterprise capabilities we build in",
      items: [
        {
          title: "Single sign-on",
          body: "OIDC with PKCE or SAML via a broker, against Microsoft Entra ID, Okta, Ping or your identity provider, with system browser sessions and secure token refresh.",
        },
        {
          title: "MDM and app configuration",
          body: "Support for Intune, Jamf and Workspace ONE, including managed app configuration, app protection policies and the Intune App SDK where required.",
        },
        {
          title: "Role-based access control",
          body: "Permissions mapped from identity provider groups or claims, enforced on the server and reflected in the UI, so users only see what their role allows.",
        },
        {
          title: "Systems of record integration",
          body: "Connectors to SAP, Salesforce, ServiceNow, Microsoft 365 and custom APIs through a mobile-focused backend layer with caching and rate limiting.",
        },
        {
          title: "Offline-first data",
          body: "Local encrypted storage, queued writes and conflict handling for staff who work where the network does not reach.",
        },
        {
          title: "Security engineering",
          body: "Keychain and Keystore for secrets, certificate pinning where appropriate, jailbreak and root signals, and alignment with OWASP MASVS controls.",
        },
        {
          title: "Audit logging and observability",
          body: "Structured logs of sensitive actions, crash and performance monitoring, and data handling that respects your retention policies.",
        },
        {
          title: "Managed distribution",
          body: "Custom apps through Apple Business Manager, private apps in managed Google Play, and release pipelines that fit your change management.",
        },
      ],
    },
    process: {
      heading: "How we run an enterprise app engagement",
      steps: [
        {
          title: "Discovery with business and IT",
          body: "We interview the people doing the work and the people who will approve the app, then document workflows, roles, systems and security requirements together.",
        },
        {
          title: "Architecture and security design",
          body: "Identity flow, data classification, storage, integration patterns and threat model are written up for review before major build work begins.",
        },
        {
          title: "Integration spikes",
          body: "We prove access to each system of record early, because API limits, firewall rules and permissions are the usual sources of delay.",
        },
        {
          title: "Iterative build with pilot users",
          body: "Builds go to a pilot group through your MDM so feedback comes from real devices under real policies.",
        },
        {
          title: "Security review support",
          body: "We supply architecture documentation, answer questionnaires and support your penetration testing, then fix findings before rollout.",
        },
        {
          title: "Rollout and handover",
          body: "Phased deployment by group, runbooks for support, and an agreed path for ongoing maintenance and OS updates.",
        },
      ],
    },
    technologies: {
      heading: "Enterprise technologies we work with",
      groups: [
        {
          label: "Identity and device management",
          items: [
            "Microsoft Entra ID",
            "Okta",
            "Ping Identity",
            "Microsoft Intune",
            "Jamf",
            "VMware Workspace ONE",
          ],
        },
        {
          label: "Systems of record",
          items: [
            "SAP",
            "Salesforce",
            "ServiceNow",
            "Microsoft 365 and Graph API",
            "Custom REST and SOAP services",
          ],
        },
        {
          label: "App and backend",
          items: [
            "Swift and SwiftUI",
            "Kotlin and Jetpack Compose",
            "Flutter",
            "React Native",
            "Node.js",
            ".NET",
            "Azure and AWS",
          ],
        },
        {
          label: "Distribution",
          items: [
            "Apple Business Manager",
            "Managed Google Play",
            "Android Enterprise",
          ],
        },
      ],
    },
    useCases: {
      heading: "Typical enterprise mobile use cases",
      items: [
        {
          title: "Field service and inspections",
          body: "Work orders, checklists, photos and signatures captured offline and synced back to ServiceNow or SAP.",
          href: "/solutions/business-app-development",
        },
        {
          title: "Healthcare staff tools",
          body: "Clinician-facing apps that must respect PHI handling, shared devices and strict access control.",
          href: "/industries/healthcare-app-development",
        },
        {
          title: "Financial services employee apps",
          body: "Advisor and branch tools with strong authentication, audit trails and controlled data exposure.",
          href: "/industries/banking-app-development",
        },
        {
          title: "Warehouse and fleet operations",
          body: "Scanning, proof of delivery and route data for logistics teams on rugged Android devices.",
          href: "/industries/logistics-app-development",
        },
        {
          title: "Replacing aging internal apps",
          body: "Moving legacy Xamarin, Cordova or web-wrapper apps to a maintainable modern stack.",
          href: "/services/app-modernization",
        },
      ],
    },
    faqs: [
      {
        q: "Can the app use our existing single sign-on?",
        a: "Yes. We implement sign-in through your identity provider using OpenID Connect with PKCE, or SAML through a broker when that is what your environment supports. Sessions use the system browser so existing SSO policies, MFA and conditional access apply, and tokens are stored in the platform's secure storage.",
      },
      {
        q: "Do you support Intune and other MDM platforms?",
        a: "Yes. We build apps that accept managed app configuration from Intune, Jamf or Workspace ONE, and we can integrate the Intune App SDK when you need app protection policies such as restricting copy, paste or saving to personal storage. We test against your actual policies during the pilot.",
      },
      {
        q: "How do you handle security review?",
        a: "We document the architecture, data flows, storage, authentication and third-party dependencies, and align controls with OWASP MASVS. We answer your security questionnaire, support penetration testing by your team or vendor, and remediate findings before rollout. We do not claim certifications on your behalf; we provide the evidence your reviewers need.",
      },
      {
        q: "How are internal apps distributed?",
        a: "On iOS, typically as custom apps through Apple Business Manager, assigned by your MDM. On Android, as private apps in managed Google Play under Android Enterprise. Both approaches keep the app out of public store listings and let IT control who has it.",
      },
      {
        q: "Can you integrate with SAP, Salesforce or ServiceNow?",
        a: "Yes. We usually place a backend layer between the app and those systems to shape data for mobile, cache what is safe to cache, enforce permissions and protect upstream APIs from mobile traffic patterns. The exact approach depends on which APIs, middleware and network access your environment allows.",
      },
      {
        q: "Who maintains the app after launch?",
        a: "That is agreed up front. We can provide ongoing maintenance for OS releases, dependency updates and feature work, or hand over to your internal team with documentation and a transition period.",
      },
      {
        q: "How do mobile development companies handle app security and privacy?",
        a: "Professional teams use measures such as data encryption, secure authentication, API protection, role-based access control, and vulnerability testing. They should also follow relevant privacy requirements and security best practices to protect sensitive user information.",
      },
      {
        q: "Which software development firms specialize in offline-first mobile architecture?",
        a: "Offline-first specialists build apps that continue working without internet access using local databases, cached content, background synchronization, and conflict resolution. Assess experience with SQLite, local storage, and reliable data synchronization.",
      },
    ],
    cta: {
      heading: "Plan an enterprise app your security team can approve",
      body: "Share the workflow, the systems involved and your identity and MDM setup. We will outline an architecture and a pilot plan.",
    },
    related: [
      "/services/api-development",
      "/services/backend-development",
      "/services/mobile-app-testing",
      "/services/app-modernization",
      "/services/app-maintenance",
      "/solutions/business-app-development",
    ],
    guides: [
      "/resources/app-development-process",
      "/cost-pricing",
      "/resources/ios-vs-android",
    ],
  },

  // 3. Business app development
  {
    section: "solutions",
    slug: "business-app-development",
    navLabel: "Business App Development",
    navBlurb: "Apps that run field work, operations and sales",
    title: "Custom Business App Development | ClickMasters",
    description:
      "Custom business app development for SMBs: field service, internal operations and customer apps that replace paperwork and spreadsheets with one workflow.",
    h1: "Custom business app development for companies that run on spreadsheets today",
    eyebrow: "Business mobile apps",
    primaryKeyword: "custom business app development",
    secondaryKeywords: [
      "business app development",
      "small business app development",
      "field service app development",
      "internal operations app",
    ],
    serviceType: "Custom business app development",
    intro: [
      "Most growing companies already have a workflow. It just lives in paper forms, group texts, shared spreadsheets and the memory of one operations manager. A business app turns that workflow into something consistent: the same steps, the same data, captured once, visible to the people who need it.",
      "ClickMasters provides custom business app development for small and mid-sized US companies. We start with the job your team does every day, figure out where time and accuracy are lost, and build an iOS, Android or cross-platform app that fits the way your crews, staff and customers actually work, then connect it to the accounting, CRM and scheduling tools you already pay for.",
    ],
    overview: {
      heading: "Start with the business case, not the feature list",
      paragraphs: [
        "Before we design a screen, we ask what the app has to change. Fewer re-typed job tickets. Faster invoicing after a job is complete. Fewer missed appointments. Photos attached to the right record instead of someone's camera roll. These are the outcomes a business app is paid for, and each one points to specific features and specific integrations.",
        "We help you frame the return in your own numbers: hours spent on manual entry, errors that cause rework or refunds, days between finishing work and getting paid. We do not promise a percentage. We help you measure the baseline before launch so you can see the change after it, and we build the reporting that makes that comparison possible.",
        "If you are comparing build options more broadly, our custom app development service covers the general engagement model. This page is about the business problems those apps solve and how we decide what is worth building first.",
      ],
    },
    problems: {
      heading: "Operational problems a business app can fix",
      items: [
        {
          title: "Double data entry",
          body: "Technicians write on paper, someone types it into a spreadsheet, then someone else re-enters it into QuickBooks. Every handoff costs time and introduces mistakes.",
        },
        {
          title: "No visibility from the field",
          body: "Managers call around to find out which jobs are done, which are late and who needs parts. Status should be visible without a phone call.",
        },
        {
          title: "Off-the-shelf tools that almost fit",
          body: "Generic SaaS apps force you into their workflow, charge per seat for features you do not use and still miss the one step your business depends on.",
        },
        {
          title: "Slow paperwork to payment",
          body: "Signatures, photos and completion notes that arrive days later delay invoices. Capturing them on site shortens the path to getting paid.",
        },
        {
          title: "Customers who cannot self-serve",
          body: "Booking, order status and reorders all go through phone and email. A customer app takes routine requests off your staff's plate.",
        },
      ],
    },
    features: {
      heading: "Features we commonly build for business apps",
      items: [
        {
          title: "Digital forms and checklists",
          body: "Configurable inspections, job sheets and safety checklists with required fields, photos, signatures and timestamps.",
        },
        {
          title: "Scheduling and dispatch",
          body: "Job assignment, calendar views and push notifications so crews know where to be and managers can reassign quickly.",
        },
        {
          title: "Offline capture",
          body: "Forms and photos saved on the device when there is no signal, then synced automatically when connectivity returns.",
        },
        {
          title: "Accounting and CRM integration",
          body: "Two-way connections to QuickBooks, Xero, HubSpot, Salesforce or your existing system, so records are created once.",
        },
        {
          title: "Customer-facing portal",
          body: "A branded app where customers book, approve quotes, track status and pay invoices without calling the office.",
        },
        {
          title: "Roles and permissions",
          body: "Different views for owners, managers, staff and customers, with access limited to the data each role needs.",
        },
        {
          title: "Reporting dashboards",
          body: "Operational reports on jobs completed, response times and outstanding work, so the impact of the app is measurable.",
        },
      ],
    },
    process: {
      heading: "How we build a business app",
      steps: [
        {
          title: "Shadow the workflow",
          body: "We talk to the people doing the work and walk through how a job moves from request to invoice today, including the workarounds.",
        },
        {
          title: "Define outcomes and baseline",
          body: "Agree which outcomes matter and how you will measure them, then capture the current baseline so improvement can be shown later.",
        },
        {
          title: "Design around real conditions",
          body: "Large tap targets for gloves, readable screens in sunlight, offline states and short flows for people on the move.",
        },
        {
          title: "Build and integrate",
          body: "Develop the app and backend in increments, connecting to accounting, CRM and calendar tools as each workflow is completed.",
        },
        {
          title: "Pilot with one team",
          body: "Roll out to a single crew or location first, adjust based on feedback, then expand to the rest of the business.",
        },
        {
          title: "Support and improve",
          body: "Maintain the app through OS updates and keep adding the next most valuable workflow once the first one is in use.",
        },
      ],
    },
    technologies: {
      heading: "Technology for practical business apps",
      intro:
        "Most business apps work well as a single cross-platform codebase, which keeps the cost of later changes down. We go native when hardware or performance requires it.",
      groups: [
        {
          label: "App",
          items: ["Flutter", "React Native", "Swift", "Kotlin"],
        },
        {
          label: "Backend and data",
          items: [
            "Node.js",
            "PostgreSQL",
            "Firebase",
            "SQLite for offline storage",
          ],
        },
        {
          label: "Business integrations",
          items: [
            "QuickBooks Online",
            "Xero",
            "HubSpot",
            "Salesforce",
            "Google Workspace",
            "Microsoft 365",
          ],
        },
      ],
    },
    useCases: {
      heading: "Where business apps pay off",
      items: [
        {
          title: "Field service crews",
          body: "HVAC, plumbing, landscaping and cleaning teams capturing jobs, photos and signatures on site.",
          href: "/industries/logistics-app-development",
        },
        {
          title: "Property and facilities management",
          body: "Maintenance requests, inspections and tenant communication in one place.",
          href: "/industries/real-estate-app-development",
        },
        {
          title: "Larger internal operations",
          body: "When SSO, MDM and system-of-record integration become requirements, the enterprise approach applies.",
          href: "/solutions/enterprise-app-development",
        },
        {
          title: "Customer ordering and reorders",
          body: "Wholesale and retail businesses letting customers place and track orders from their phone.",
          href: "/industries/ecommerce-app-development",
        },
      ],
    },
    faqs: [
      {
        q: "Why not just use an off-the-shelf app?",
        a: "Often you should, and we will say so when an existing tool fits. Custom business app development makes sense when your workflow is a competitive advantage, when per-seat SaaS fees grow with your team, or when you are stitching three tools together and still re-typing data between them.",
      },
      {
        q: "How do we know if the app is worth the investment?",
        a: "We help you identify measurable outcomes, such as time spent on data entry, days to invoice or error rates, and record the baseline before launch. The app includes reporting so you can compare after rollout. We do not promise specific returns because they depend on your operations.",
      },
      {
        q: "Can the app work without cell service?",
        a: "Yes. We store forms, photos and job data locally and sync when the device reconnects, with rules for what happens if two people edit the same record.",
      },
      {
        q: "Will it connect to QuickBooks or our CRM?",
        a: "In most cases, yes. QuickBooks Online, Xero, HubSpot, Salesforce and many scheduling tools have APIs we can integrate with. We confirm the specific API capabilities and limits during discovery.",
      },
      {
        q: "Do our employees need to download it from the App Store?",
        a: "Not necessarily. Internal apps can be distributed privately, for example as unlisted or custom apps, so only your staff can install them. Customer-facing apps usually go on the public stores.",
      },
      {
        q: "What will it cost?",
        a: "It depends on the number of workflows, roles, integrations and whether you need a customer-facing app as well as an internal one. Our cost guide explains the drivers, and we provide a scoped estimate after discovery.",
      },
      {
        q: "How can I find an agency to build a mobile app with offline functionality?",
        a: "Choose an agency experienced in local databases, cached content, offline data entry, background synchronization, and conflict handling. Ask how the app behaves without connectivity and how it reconciles changes when the device reconnects.",
      },
    ],
    cta: {
      heading: "Show us the workflow you want to fix",
      body: "Describe how a job or order moves through your business today and where it breaks down. We will suggest what an app should handle first.",
    },
    related: [
      "/services/custom-app-development",
      "/services/cross-platform-app-development",
      "/services/api-development",
      "/solutions/enterprise-app-development",
      "/services/app-maintenance",
    ],
    guides: [
      "/how-to-build-an-app/build-an-app-for-my-business",
      "/cost-pricing/app-build-cost",
      "/cost-pricing",
    ],
  },

  // 4. On-demand app development
  {
    section: "solutions",
    slug: "on-demand-app-development",
    navLabel: "On-Demand App Development",
    navBlurb: "Customer, provider and admin apps for services",
    title: "On-Demand App Development Company | ClickMasters",
    description:
      "On-demand app development for service businesses: customer and provider apps, admin panel, dispatch, real-time tracking, payments and provider payouts.",
    h1: "On-demand app development for service businesses",
    eyebrow: "On-demand service apps",
    primaryKeyword: "on-demand app development",
    secondaryKeywords: [
      "on-demand service app development",
      "uber-like app development",
      "home services app",
      "dispatch app development",
    ],
    serviceType: "On-demand service app development",
    intro: [
      "An on-demand product is really three products that have to agree with each other in real time: a customer app that books and tracks, a provider app that accepts and completes jobs, and an admin console that keeps the whole thing running. When any one of them lags, the customer sees a spinning map and the provider misses a job.",
      "ClickMasters handles on-demand app development for home services, mobile repair, cleaning, pet care, moving, beauty, courier and similar businesses. We build the customer and provider apps on iOS and Android, the dispatch and pricing logic on the server, and the payment flows that collect from customers and pay out to providers.",
    ],
    overview: {
      heading: "The moving parts of an on-demand service app",
      paragraphs: [
        "The customer side needs fast booking, clear pricing, live status and easy rebooking. The provider side needs reliable job offers, navigation handoff, background location that does not drain the battery, and a transparent view of earnings. The admin side needs a live map, manual reassignment, refund tools, provider onboarding and the ability to change pricing or service areas without an app release.",
        "Underneath sits the dispatch engine. Some services work best with automatic assignment to the nearest qualified provider; others need a broadcast where several providers can accept; scheduled work often needs a manual review step. We model the matching rules for your service, not a generic ride-hailing template, and make them configurable so you can adjust as you learn.",
        "Payments are where many on-demand apps get into trouble. Because the service is performed in the physical world, you generally use a payment processor rather than in-app purchase. That brings authorization holds, tips, cancellations, partial refunds and provider payouts with identity verification, which we handle through platforms such as Stripe Connect.",
      ],
    },
    problems: {
      heading: "Common failure points in on-demand apps",
      items: [
        {
          title: "Location that stops updating",
          body: "iOS and Android aggressively limit background work. Without careful use of location APIs and foreground services, tracking freezes when the provider locks the phone.",
        },
        {
          title: "Dispatch that does not fit the service",
          body: "Copying a ride-hailing model onto a two-hour cleaning job creates poor matches. Assignment rules need to reflect skills, schedules and travel time.",
        },
        {
          title: "Payment edge cases",
          body: "No-shows, cancellations, price changes on site and tips all need defined behavior. Unhandled cases turn into chargebacks and angry providers.",
        },
        {
          title: "Weak provider experience",
          body: "Supply is the hard side. If the provider app is confusing or payouts are unclear, good providers leave and service quality drops.",
        },
        {
          title: "Operations without tools",
          body: "Without an admin console, every exception becomes a database query. Support staff need to see, reassign and refund in a few clicks.",
        },
      ],
    },
    features: {
      heading: "What we build into on-demand platforms",
      items: [
        {
          title: "Customer booking app",
          body: "Service selection, address and time slot, upfront or estimated pricing, saved payment methods and rebooking.",
        },
        {
          title: "Provider app",
          body: "Availability toggles, job offers with accept and decline, navigation handoff, job checklists, photos and earnings history.",
        },
        {
          title: "Dispatch and matching",
          body: "Nearest-available, broadcast or scheduled assignment with rules for skills, ratings, service areas and time windows.",
        },
        {
          title: "Real-time tracking",
          body: "Live provider location and status updates over WebSockets or a realtime database, with battery-aware background location.",
        },
        {
          title: "Payments and payouts",
          body: "Card authorization and capture, tips, cancellation fees and refunds, with provider onboarding and payouts through Stripe Connect or similar.",
        },
        {
          title: "Notifications and messaging",
          body: "Push and SMS for status changes, plus masked calling or in-app chat between customer and provider.",
        },
        {
          title: "Admin console",
          body: "Live operations map, manual assignment, provider approval, pricing and zone configuration, refunds and reporting.",
        },
        {
          title: "Ratings and quality",
          body: "Two-way ratings, issue reporting and flags that help operations act on poor experiences quickly.",
        },
      ],
    },
    process: {
      heading: "How we build an on-demand app",
      steps: [
        {
          title: "Map the service lifecycle",
          body: "Document every state a job moves through, from request to payout, including cancellations, disputes and no-shows.",
        },
        {
          title: "Design three apps together",
          body: "Customer, provider and admin flows are designed side by side so each state change has a matching screen on every side.",
        },
        {
          title: "Prove tracking and dispatch",
          body: "Early builds test background location on real devices and run the matching logic against realistic scenarios.",
        },
        {
          title: "Build payments end to end",
          body: "Implement charges, holds, tips, refunds and payouts in test mode, with provider identity verification and tax information collection.",
        },
        {
          title: "Launch in one area",
          body: "Start with a single city or zone to tune pricing, supply and dispatch rules before expanding.",
        },
        {
          title: "Scale operations",
          body: "Add zones, service types and automation as volume grows, while monitoring performance and support load.",
        },
      ],
    },
    technologies: {
      heading: "Technologies behind on-demand apps",
      groups: [
        {
          label: "Apps",
          items: [
            "Flutter",
            "React Native",
            "Swift",
            "Kotlin",
            "React for admin console",
          ],
        },
        {
          label: "Realtime and location",
          items: [
            "WebSockets",
            "Firebase Realtime Database or Firestore",
            "Google Maps Platform",
            "Mapbox",
            "Core Location and Fused Location Provider",
          ],
        },
        {
          label: "Payments and communication",
          items: [
            "Stripe Connect",
            "Adyen for Platforms",
            "Twilio",
            "Firebase Cloud Messaging and APNs",
          ],
        },
        {
          label: "Backend",
          items: [
            "Node.js",
            "PostgreSQL with PostGIS",
            "Redis",
            "AWS or Google Cloud",
          ],
        },
      ],
    },
    useCases: {
      heading: "On-demand models we build for",
      items: [
        {
          title: "Food and grocery delivery",
          body: "Restaurant or store, courier and customer flows with order batching and delivery windows.",
          href: "/industries/food-delivery-app-development",
        },
        {
          title: "Courier and last-mile delivery",
          body: "Package pickup, proof of delivery and route-aware dispatch.",
          href: "/industries/logistics-app-development",
        },
        {
          title: "Home and personal services",
          body: "Cleaning, repair, beauty and pet care with scheduled and same-day bookings.",
        },
        {
          title: "Open provider marketplaces",
          body: "When customers browse and choose providers rather than being matched, the marketplace model fits better.",
          href: "/solutions/marketplace-app-development",
        },
      ],
    },
    faqs: [
      {
        q: "Do I need separate apps for customers and providers?",
        a: "Usually yes. The two audiences need very different screens, permissions and background behavior, and providers often need location access that customers should never be asked for. They can share a codebase and design system, but shipping them as separate store listings keeps each experience focused and simplifies review.",
      },
      {
        q: "Can I use in-app purchase for bookings?",
        a: "Generally no. Apple and Google require their billing for digital goods and services consumed in the app, but services performed in the physical world, such as cleaning or delivery, typically use a standard payment processor. We review the current store guidelines for your specific model during scoping.",
      },
      {
        q: "How do providers get paid?",
        a: "We typically use a platform such as Stripe Connect, which handles provider onboarding, identity verification and payouts to bank accounts. Your platform collects from the customer, keeps its fee and transfers the remainder on the schedule you define.",
      },
      {
        q: "How accurate is real-time tracking?",
        a: "Accuracy depends on the device, the environment and how often location is sampled. We tune update frequency against battery use, smooth the provider's position on the customer map, and handle background restrictions on both iOS and Android so tracking continues when the screen is off.",
      },
      {
        q: "Should I launch everywhere at once?",
        a: "We recommend starting in one area. On-demand businesses depend on having enough providers close enough to customers, and a single zone lets you tune pricing and dispatch with real data before you expand.",
      },
      {
        q: "What does an on-demand app cost to build?",
        a: "Three apps, realtime infrastructure and payments make this one of the larger mobile builds, but scope varies widely with dispatch complexity and launch features. Our cost guide covers the drivers, and we scope a phased plan after discovery.",
      },
      {
        q: "What agencies can build a mobile app that connects customers with local service providers?",
        a: "Marketplace app agencies can build customer-provider platforms with profiles, service listings, location search, booking, payments, ratings, and notifications. Look for experience in marketplace workflows, scheduling, and scalable backend systems.",
      },
    ],
    cta: {
      heading: "Plan your on-demand service app",
      body: "Tell us the service, how jobs are assigned today and how providers are paid. We will outline the three apps and a phased launch plan.",
    },
    related: [
      "/solutions/marketplace-app-development",
      "/services/backend-development",
      "/services/api-development",
      "/industries/food-delivery-app-development",
      "/industries/logistics-app-development",
    ],
    guides: [
      "/industry-ecommerce/delivery-app",
      "/cost-pricing/cost-to-develop-an-app",
      "/resources/app-development-process",
    ],
  },

  // 5. SaaS app development
  {
    section: "solutions",
    slug: "saas-app-development",
    navLabel: "SaaS App Development",
    navBlurb: "Native mobile clients for your SaaS product",
    title: "SaaS Mobile App Development | ClickMasters",
    description:
      "SaaS mobile app development: iOS and Android clients with multi-tenant auth, store-compliant subscriptions, offline sync and the right feature parity.",
    h1: "SaaS mobile app development for products that started on the web",
    eyebrow: "Mobile apps for SaaS",
    primaryKeyword: "saas mobile app development",
    secondaryKeywords: [
      "saas app development",
      "mobile app for saas product",
      "multi-tenant mobile app",
      "b2b saas mobile app",
    ],
    serviceType: "SaaS mobile app development",
    intro: [
      "Most SaaS companies reach mobile the same way: customers start asking for it, a sales deal depends on it, or a competitor ships one. The web product already has accounts, tenants, permissions and billing. The question is how much of that the mobile app should carry, and how to add it without forking your product into two systems that drift apart.",
      "ClickMasters provides SaaS mobile app development for B2B and B2C software teams. We build iOS, Android and cross-platform clients that authenticate against your existing tenant model, follow app store rules for subscriptions, work on poor connections and focus on the jobs your users actually do on a phone.",
    ],
    overview: {
      heading: "Decisions that shape a SaaS mobile client",
      paragraphs: [
        "Feature parity is the first decision and the one most often gotten wrong. Mobile users rarely want your full settings area, report builder or bulk import. They want to approve something, check status, capture data, respond to a notification. We map your web feature set against mobile jobs and recommend what to bring over, what to link out to and what to leave on desktop.",
        "Authentication comes next. Multi-tenant products need users to land in the right workspace, switch between organizations, and sign in with whatever their company enforces, which for B2B often means SSO via SAML or OIDC. We integrate with your existing auth provider, whether that is Auth0, Cognito, Clerk, WorkOS or a homegrown service, so the mobile app is a peer of the web app rather than a special case.",
        "Billing is where store policy matters. If your app sells digital subscriptions to consumers inside the app, Apple and Google generally require their in-app purchase systems. Many B2B products instead sell through web billing and let users sign in to an account purchased elsewhere, which store rules permit in specific forms. Policies and regional rules change, so we review the current guidelines for your model and design the entitlement sync accordingly.",
      ],
    },
    problems: {
      heading: "What slows SaaS teams down on mobile",
      items: [
        {
          title: "APIs built only for the web app",
          body: "Endpoints that return huge payloads or require many round trips work on desktop but feel slow on mobile networks. A thin mobile-optimized layer often helps.",
        },
        {
          title: "Subscription rules and entitlements",
          body: "Users who pay on the web, in the App Store or on Google Play must all see the same plan. Without a single source of entitlement truth, access breaks.",
        },
        {
          title: "Tenant and role complexity",
          body: "Users who belong to several workspaces with different roles need clear switching and correct permission checks on every request.",
        },
        {
          title: "Offline expectations",
          body: "Field users and travelers expect to view and edit data without signal, which a web-first data model rarely anticipates.",
        },
        {
          title: "Release coordination",
          body: "Web deploys are instant; app updates are not. Backward-compatible APIs and remote feature flags are needed so old app versions keep working.",
        },
      ],
    },
    features: {
      heading: "What our SaaS mobile builds include",
      items: [
        {
          title: "Multi-tenant authentication",
          body: "Workspace selection and switching, SSO for enterprise tenants, magic links or passwords for others, and secure token handling.",
        },
        {
          title: "Subscriptions and entitlements",
          body: "StoreKit 2 and Google Play Billing where required, RevenueCat or server-side receipt validation, and sync with your existing web billing.",
        },
        {
          title: "Offline sync",
          body: "Local storage with a sync strategy that suits your data: last-write-wins, field-level merges or server-resolved conflicts.",
        },
        {
          title: "Mobile-optimized API layer",
          body: "A backend-for-frontend or GraphQL layer that trims payloads and batches requests without changing your core services.",
        },
        {
          title: "Push notifications that matter",
          body: "Actionable notifications for approvals, mentions and alerts, with per-user preferences that match your web settings.",
        },
        {
          title: "Feature flags and versioning",
          body: "Remote configuration and minimum-version checks so you can roll out features gradually and retire old API versions safely.",
        },
        {
          title: "Shared design language",
          body: "A mobile design system that feels native on each platform while staying recognizably part of your product.",
        },
      ],
    },
    process: {
      heading: "How we add mobile to a SaaS product",
      steps: [
        {
          title: "Audit the product and API",
          body: "Review your web features, auth, tenant model, billing and API to find what mobile can reuse and what needs adjusting.",
        },
        {
          title: "Define the mobile scope",
          body: "Agree on the mobile jobs, the parity decisions and the billing approach, written down so product and sales tell the same story.",
        },
        {
          title: "Design native flows",
          body: "Design screens that follow iOS and Android conventions while sharing your brand and terminology.",
        },
        {
          title: "Build alongside your team",
          body: "Work in your repositories and sprint rhythm, coordinating API changes with your backend engineers.",
        },
        {
          title: "Beta with real tenants",
          body: "Release to a few customer workspaces through TestFlight and Play testing tracks to validate auth, permissions and data.",
        },
        {
          title: "Launch and maintain",
          body: "Submit to the stores, monitor adoption and crashes, and keep the app in step with your web roadmap.",
        },
      ],
    },
    technologies: {
      heading: "SaaS mobile technology",
      groups: [
        {
          label: "Mobile",
          items: [
            "Swift and SwiftUI",
            "Kotlin and Jetpack Compose",
            "React Native",
            "Flutter",
          ],
        },
        {
          label: "Auth and billing",
          items: [
            "Auth0",
            "AWS Cognito",
            "Clerk",
            "WorkOS",
            "StoreKit 2",
            "Google Play Billing",
            "RevenueCat",
            "Stripe",
          ],
        },
        {
          label: "Data and sync",
          items: [
            "GraphQL",
            "REST",
            "SQLite",
            "Realm",
            "WatermelonDB",
            "PowerSync",
          ],
        },
      ],
    },
    useCases: {
      heading: "SaaS products that benefit from mobile",
      items: [
        {
          title: "Field and operations software",
          body: "Inspections, work orders and job tracking where the work happens away from a desk.",
          href: "/solutions/business-app-development",
        },
        {
          title: "Enterprise B2B platforms",
          body: "Products sold to large customers who require SSO, MDM compatibility and security review.",
          href: "/solutions/enterprise-app-development",
        },
        {
          title: "Fintech and finance tools",
          body: "Approvals, spend management and account visibility with strong authentication.",
          href: "/industries/fintech-app-development",
        },
        {
          title: "Learning platforms",
          body: "Course access, offline content and progress tracking for students and staff.",
          href: "/industries/education-app-development",
        },
      ],
    },
    faqs: [
      {
        q: "Do we have to use Apple and Google billing for our SaaS app?",
        a: "It depends on what you sell and to whom. Apps that sell digital subscriptions inside the app generally must offer in-app purchase. Many B2B products sell through their own web billing and let users sign in to existing accounts, which the guidelines allow in defined ways. Rules differ by store and region and change over time, so we review them for your model during scoping.",
      },
      {
        q: "Should the mobile app have every feature of the web app?",
        a: "Rarely. Full parity is expensive and often produces a cramped experience. We identify the jobs users need on mobile, build those well, and link to the web for complex administration or reporting. Parity can grow later based on usage data.",
      },
      {
        q: "Can the app support SSO for our enterprise customers?",
        a: "Yes. We integrate with your existing auth setup so tenants that require SAML or OIDC sign in through their identity provider, while other users keep their usual login method.",
      },
      {
        q: "How do you handle offline use?",
        a: "We choose a sync approach that matches your data. Read-mostly data can be cached; collaborative records need conflict rules. We design this with your backend team so the server remains the source of truth.",
      },
      {
        q: "Will you work with our in-house engineers?",
        a: "Yes. We typically work in your repositories, follow your code review process and coordinate API changes with your backend team, so the mobile app is maintainable by your organization after launch.",
      },
      {
        q: "Native or cross-platform for a SaaS client?",
        a: "If your team already works in TypeScript and React, React Native often fits well. Flutter is a strong choice for consistent UI across platforms. Native makes sense for heavy platform integration. Our comparison guides cover the trade-offs.",
      },
      {
        q: "Which mobile development companies have experience building subscription-based apps?",
        a: "Look for developers experienced in recurring billing, subscription management, user accounts, premium features, and payment integrations. They should understand Apple and Google in-app purchase requirements, subscription lifecycle events, and secure billing workflows.",
      },
    ],
    cta: {
      heading: "Bring your SaaS product to mobile",
      body: "Share your product, your auth and billing setup and what customers are asking for on mobile. We will recommend a scope and approach.",
    },
    related: [
      "/services/react-native-app-development",
      "/services/flutter-app-development",
      "/services/api-development",
      "/solutions/enterprise-app-development",
      "/solutions/mvp-development",
    ],
    guides: [
      "/resources/flutter-vs-react-native",
      "/cross-platform-flutter-rn",
      "/cost-pricing",
    ],
  },

  // 6. Marketplace app development
  {
    section: "solutions",
    slug: "marketplace-app-development",
    navLabel: "Marketplace App Development",
    navBlurb: "Two-sided marketplaces with payments and trust",
    title: "Marketplace App Development Company | ClickMasters",
    description:
      "Marketplace app development for two-sided platforms: listings, search, trust and safety, split payments via Stripe Connect, reviews and moderation tools.",
    h1: "Marketplace app development for two-sided platforms",
    eyebrow: "Marketplace solutions",
    primaryKeyword: "marketplace app development",
    secondaryKeywords: [
      "two-sided marketplace app",
      "peer-to-peer marketplace app",
      "marketplace platform development",
      "stripe connect marketplace",
    ],
    serviceType: "Marketplace app development",
    intro: [
      "A marketplace only works when both sides trust it enough to transact. Buyers need to find the right listing quickly and believe it is real. Sellers need to list easily, get paid reliably and feel protected from bad actors. The software has to earn that trust on every screen, and it has to do it before the network effect exists to carry it.",
      "ClickMasters provides marketplace app development for founders and operators building rental, resale, services, B2B sourcing and peer-to-peer platforms. We build the buyer and seller experiences on iOS and Android, the search and payment infrastructure behind them, and the moderation tools your team needs to keep the marketplace healthy.",
    ],
    overview: {
      heading: "What a marketplace app actually has to do",
      paragraphs: [
        "Listings and search are the front door. Sellers need a fast creation flow with photos, categories and structured attributes; buyers need filters, location-aware results and sorting that surfaces good inventory rather than just the newest. Search quality drives conversion more than almost any other feature, so we treat ranking and filtering as product work, not an afterthought.",
        "Money movement is the core. Marketplaces collect from buyers, hold or route funds, take a platform fee and pay sellers, which brings know-your-customer checks, tax reporting obligations and dispute handling. Platforms such as Stripe Connect handle much of the regulated work, but the flow of funds, refund rules and payout timing are product decisions we design with you. Where goods or services are physical, standard payment processors apply rather than in-app purchase.",
        "Trust and safety holds it together: verified identities, reviews that cannot be gamed, messaging that keeps transactions on the platform, and reporting tools that let your team act on fraud or abuse quickly. The earlier these are designed in, the less they cost.",
      ],
    },
    problems: {
      heading: "Marketplace problems we help solve",
      items: [
        {
          title: "The cold start",
          body: "A marketplace with no supply cannot attract demand. Product choices like a narrow launch category, concierge onboarding and seller tools help seed the first side.",
        },
        {
          title: "Leakage off the platform",
          body: "Buyers and sellers who meet once may transact directly next time. Protected payments, messaging and guarantees give both sides a reason to stay.",
        },
        {
          title: "Fraud and fake listings",
          body: "Scam listings and stolen cards erode trust fast. Verification, risk signals and quick takedown tools limit the damage.",
        },
        {
          title: "Complex payment flows",
          body: "Split payments, delayed payouts, refunds, disputes and seller tax forms are hard to build from scratch and risky to get wrong.",
        },
        {
          title: "Reviews that lose meaning",
          body: "Unverified or retaliatory reviews make ratings useless. Review rules tied to completed transactions keep them credible.",
        },
      ],
    },
    features: {
      heading: "Core features of the marketplaces we build",
      items: [
        {
          title: "Listing creation",
          body: "Guided listing flows with photo capture and upload, structured attributes, pricing options, availability and drafts.",
        },
        {
          title: "Search and discovery",
          body: "Full-text and faceted search, geographic filtering, saved searches and alerts, backed by a dedicated search engine.",
        },
        {
          title: "Split payments and escrow-style holds",
          body: "Buyer charges, platform fees, delayed capture or held funds, and seller payouts through Stripe Connect or comparable platforms.",
        },
        {
          title: "Identity and verification",
          body: "Seller onboarding with identity checks through the payment provider or a verification vendor, plus phone and email verification.",
        },
        {
          title: "In-app messaging",
          body: "Buyer and seller chat with attachments, push notifications, and filters that flag attempts to move payment off the platform.",
        },
        {
          title: "Reviews and ratings",
          body: "Two-way reviews tied to completed transactions, with reporting and moderation queues.",
        },
        {
          title: "Trust and safety console",
          body: "Admin tools to review reported listings and users, suspend accounts, manage disputes and issue refunds.",
        },
        {
          title: "Seller tools",
          body: "Inventory management, order and booking management, payout history and performance insights for sellers.",
        },
      ],
    },
    process: {
      heading: "How we build a marketplace",
      steps: [
        {
          title: "Define the transaction",
          body: "Decide what is being exchanged, who sets price, when money moves and what happens when something goes wrong.",
        },
        {
          title: "Pick the launch wedge",
          body: "Choose a narrow category or geography where you can seed supply and prove the transaction works.",
        },
        {
          title: "Design both sides",
          body: "Design buyer and seller journeys in parallel, plus the admin tools that support them.",
        },
        {
          title: "Build payments and trust first",
          body: "Implement the payment flow, verification and reporting early, since they shape the data model and are hard to retrofit.",
        },
        {
          title: "Launch and moderate",
          body: "Release to the first market with active moderation, then refine search, ranking and policies from real behavior.",
        },
        {
          title: "Expand categories and regions",
          body: "Add inventory types, locations and automation as liquidity grows.",
        },
      ],
    },
    technologies: {
      heading: "Marketplace technology",
      groups: [
        {
          label: "Apps and web",
          items: [
            "Flutter",
            "React Native",
            "Swift",
            "Kotlin",
            "Next.js for web listings",
          ],
        },
        {
          label: "Search and data",
          items: [
            "Algolia",
            "Elasticsearch or OpenSearch",
            "Typesense",
            "PostgreSQL with PostGIS",
          ],
        },
        {
          label: "Payments and trust",
          items: [
            "Stripe Connect",
            "Adyen for Platforms",
            "Stripe Identity",
            "Persona",
            "Sendbird or Stream for chat",
          ],
        },
      ],
    },
    useCases: {
      heading: "Marketplace models",
      items: [
        {
          title: "Rental and property marketplaces",
          body: "Listings with availability calendars, deposits and verified hosts.",
          href: "/industries/real-estate-app-development",
        },
        {
          title: "Retail and resale marketplaces",
          body: "Multi-vendor commerce with shipping, returns and seller storefronts.",
          href: "/industries/ecommerce-app-development",
        },
        {
          title: "Service provider marketplaces",
          body: "Browse-and-book platforms for professionals; instant matching suits the on-demand model.",
          href: "/solutions/on-demand-app-development",
        },
        {
          title: "Experience and travel marketplaces",
          body: "Tours, activities and stays with bookings and cancellation policies.",
          href: "/industries/travel-app-development",
        },
      ],
    },
    faqs: [
      {
        q: "How do marketplace payments work?",
        a: "Typically the buyer pays the platform, the platform keeps its fee and the rest is paid out to the seller, often after the transaction is confirmed. Platforms such as Stripe Connect handle seller onboarding, identity verification, payouts and tax forms. We design the timing, refund rules and dispute handling to fit your model.",
      },
      {
        q: "Can marketplaces use in-app purchase?",
        a: "Marketplaces for physical goods and real-world services generally use standard payment processors, not Apple or Google billing. Digital goods sold in the app are different and usually require store billing. We review current store guidelines for your exact model before building.",
      },
      {
        q: "How do you prevent fraud?",
        a: "We combine identity verification, payment risk signals from the processor, rate limits on account creation and listings, reporting tools and admin review queues. No system stops all fraud, but layered controls and fast moderation keep it manageable.",
      },
      {
        q: "Should we launch on mobile, web or both?",
        a: "Many marketplaces benefit from web listing pages for search engine discovery and sharing, with mobile apps for engaged buyers and active sellers. We help decide based on how your users find and use the product.",
      },
      {
        q: "How do you keep reviews trustworthy?",
        a: "Reviews are tied to completed transactions, can be reported, and go through moderation rules you define. Double-blind reviews, where neither side sees the other's review until both submit, reduce retaliation.",
      },
      {
        q: "What does marketplace app development cost?",
        a: "Marketplaces involve two user experiences, payments, search and moderation, so they are larger than single-sided apps. A narrow first version helps. Our cost guide explains the drivers, and we provide a scoped estimate after discovery.",
      },
    ],
    cta: {
      heading: "Design a marketplace both sides trust",
      body: "Tell us what is being exchanged, who your buyers and sellers are and how money should move. We will outline the first release.",
    },
    related: [
      "/solutions/on-demand-app-development",
      "/solutions/mvp-development",
      "/industries/ecommerce-app-development",
      "/services/backend-development",
      "/services/mobile-app-design",
    ],
    guides: [
      "/cost-pricing/cost-to-develop-an-app",
      "/how-to-build-an-app",
      "/resources/app-development-process",
    ],
  },

  // 7. AI mobile app development
  {
    section: "solutions",
    slug: "ai-mobile-app-development",
    navLabel: "AI Mobile App Development",
    navBlurb: "On-device ML and LLM features that hold up",
    title: "AI Mobile App Development | ClickMasters",
    description:
      "AI mobile app development with on-device ML, LLM features via APIs and RAG, built with privacy, cost controls and evaluation so the features stay useful.",
    h1: "AI mobile app development grounded in what users need",
    eyebrow: "AI-powered mobile apps",
    primaryKeyword: "ai mobile app development",
    secondaryKeywords: [
      "ai app development",
      "on-device machine learning",
      "llm mobile app",
      "core ml development",
    ],
    serviceType: "AI mobile app development",
    intro: [
      "Adding AI to a mobile app is easy to demo and harder to ship. A prototype that answers ten hand-picked questions well can still give wrong answers to real users, leak data you did not intend to share, or run up model bills that grow faster than revenue. The work is in the parts around the model.",
      "ClickMasters offers AI mobile app development for teams that want features users rely on: on-device models for vision, text and audio, LLM-powered features through hosted APIs, and retrieval over your own content. We decide with you where each model should run, how its output is checked, and what it costs per user before it reaches production.",
    ],
    overview: {
      heading: "On device, in the cloud, or both",
      paragraphs: [
        "On-device machine learning runs on the phone using Core ML on iOS, ML Kit and LiteRT (formerly TensorFlow Lite) on Android, or cross-platform runtimes. It suits image classification, object detection, text recognition, barcode scanning, pose estimation and small language tasks. It works offline, keeps data on the device and has no per-request cost, but model size, battery use and older hardware set limits.",
        "Cloud models, including large language models from providers such as OpenAI, Anthropic and Google, handle open-ended generation, summarization, reasoning over long documents and conversation. They are more capable but add latency, per-token cost and data handling questions. We route these calls through your backend, never directly from the app with an embedded key, so you control prompts, rate limits, logging and which provider is used.",
        "Many products need both. A field app might run text recognition on the device and send only the extracted text to a model for structured extraction. A support assistant might use retrieval-augmented generation over your help center so answers cite your content rather than the model's general knowledge.",
      ],
    },
    problems: {
      heading: "Where AI features fail in production",
      items: [
        {
          title: "No way to measure quality",
          body: "Without an evaluation set, every prompt change is a guess. Quality drifts and nobody notices until users complain.",
        },
        {
          title: "Unbounded model costs",
          body: "Long prompts, chatty conversations and no per-user limits turn a popular feature into a cost problem. Usage needs budgets and caching from the start.",
        },
        {
          title: "Privacy and data exposure",
          body: "Sending personal or regulated data to a third-party model without review creates legal and trust risks, and app store privacy disclosures must reflect it.",
        },
        {
          title: "Confident wrong answers",
          body: "Language models can produce plausible but incorrect output. Grounding, citations, constrained outputs and clear UI framing reduce the harm.",
        },
        {
          title: "Slow or heavy experiences",
          body: "Large on-device models bloat the app and drain batteries; slow cloud calls without streaming feel broken. Both need engineering attention.",
        },
      ],
    },
    features: {
      heading: "AI capabilities we build into mobile apps",
      items: [
        {
          title: "On-device vision and text",
          body: "Object detection, image classification, text recognition and barcode scanning with Core ML, Vision, ML Kit or LiteRT.",
        },
        {
          title: "LLM features via a secure backend",
          body: "Summarization, drafting, extraction and chat through a server-side gateway that holds API keys and enforces limits.",
        },
        {
          title: "Retrieval-augmented generation",
          body: "Indexing your documents into a vector store and retrieving relevant passages so answers are grounded and can cite sources.",
        },
        {
          title: "Structured outputs and tool use",
          body: "Constraining model output to schemas and letting models call your APIs, so results can drive real app actions safely.",
        },
        {
          title: "Streaming and responsive UI",
          body: "Token streaming, cancellation and graceful fallbacks so AI features feel fast and fail clearly.",
        },
        {
          title: "Evaluation and monitoring",
          body: "Test sets, automated scoring and human review for regressions, plus production logging with privacy controls.",
        },
        {
          title: "Cost controls",
          body: "Per-user quotas, response caching, prompt optimization and routing simpler requests to smaller models.",
        },
      ],
    },
    process: {
      heading: "How we build AI features",
      steps: [
        {
          title: "Define the task and success",
          body: "Agree on exactly what the feature does, what a good answer looks like, and what must never happen.",
        },
        {
          title: "Build an evaluation set",
          body: "Collect realistic inputs and expected outputs before tuning prompts or choosing models, so comparisons are objective.",
        },
        {
          title: "Choose where it runs",
          body: "Compare on-device and cloud options on quality, latency, cost per use and data handling.",
        },
        {
          title: "Prototype and evaluate",
          body: "Iterate on prompts, retrieval and models against the evaluation set until quality is acceptable.",
        },
        {
          title: "Productionize",
          body: "Add the backend gateway, quotas, caching, privacy review, store disclosures and monitoring.",
        },
        {
          title: "Monitor and improve",
          body: "Watch quality, cost and usage after launch, and expand the evaluation set with real failure cases.",
        },
      ],
    },
    technologies: {
      heading: "AI and ML technologies we use",
      groups: [
        {
          label: "On-device ML",
          items: [
            "Core ML",
            "Apple Vision framework",
            "ML Kit",
            "LiteRT (TensorFlow Lite)",
            "ONNX Runtime Mobile",
            "MediaPipe",
          ],
        },
        {
          label: "Cloud models",
          items: [
            "OpenAI API",
            "Anthropic API",
            "Google Gemini API",
            "AWS Bedrock",
            "Azure OpenAI",
          ],
        },
        {
          label: "Retrieval and evaluation",
          items: [
            "pgvector",
            "Pinecone",
            "LangChain or LlamaIndex where useful",
            "Custom evaluation harnesses",
          ],
        },
      ],
    },
    useCases: {
      heading: "AI features by product type",
      items: [
        {
          title: "Healthcare documentation and triage aids",
          body: "Assistive features with strict privacy handling and clinician review, never autonomous diagnosis.",
          href: "/industries/healthcare-app-development",
        },
        {
          title: "Fitness and form feedback",
          body: "On-device pose estimation for exercise feedback that works without uploading video.",
          href: "/industries/fitness-app-development",
        },
        {
          title: "Learning assistants",
          body: "Tutoring and quiz generation grounded in course material.",
          href: "/industries/education-app-development",
        },
        {
          title: "AI inside SaaS products",
          body: "Summaries, search and drafting features in a mobile client for an existing platform.",
          href: "/solutions/saas-app-development",
        },
      ],
    },
    faqs: [
      {
        q: "Should our AI run on the device or in the cloud?",
        a: "It depends on the task. On-device ML suits vision, text recognition and other well-defined tasks where privacy, offline use or zero per-request cost matter. Cloud models suit open-ended generation and reasoning. Many apps combine both, using the device to process raw input and the cloud for heavier language tasks.",
      },
      {
        q: "How do you keep AI costs under control?",
        a: "We route requests through your backend, set per-user and per-feature quotas, cache repeated results, keep prompts lean and send simpler requests to smaller models. We estimate cost per active user during prototyping so pricing decisions are informed.",
      },
      {
        q: "What about user privacy?",
        a: "We classify the data each feature touches, minimize what is sent to third-party models, review provider data retention terms and keep on-device processing where it is practical. App store privacy disclosures are updated to reflect any data shared with model providers.",
      },
      {
        q: "How do you know the AI feature is good enough?",
        a: "We build an evaluation set of realistic inputs before tuning, score outputs automatically where possible and with human review where needed, and rerun the set whenever prompts, models or retrieval change. Launch criteria are agreed in advance.",
      },
      {
        q: "What is retrieval-augmented generation and do we need it?",
        a: "RAG retrieves relevant passages from your own content and gives them to the model along with the question, so answers reflect your material and can cite sources. It is useful for support, documentation and knowledge features. It is unnecessary for tasks that do not depend on your private data.",
      },
      {
        q: "Can you add AI to our existing app?",
        a: "Yes. Most AI features can be added to an existing iOS, Android, Flutter or React Native app with a backend gateway. If the codebase is outdated, we may recommend modernization work first.",
      },
      {
        q: "Which mobile app development companies have expertise in building apps with AI features?",
        a: "AI-capable developers build apps with chatbots, recommendation engines, predictive analytics, image recognition, voice assistants, and automated workflows. Evaluate experience with machine learning, AI APIs, data integration, and secure, scalable implementation.",
      },
      {
        q: "Where can I find mobile engineering teams specializing in artificial intelligence features?",
        a: "Look for teams experienced in machine learning, natural language processing, predictive analytics, computer vision, and AI API integrations. Review previous AI projects and their ability to integrate practical features into secure iOS and Android apps.",
      },
    ],
    cta: {
      heading: "Scope an AI feature that holds up in production",
      body: "Describe the task you want AI to handle, the data involved and who will use it. We will recommend an approach and how to evaluate it.",
    },
    related: [
      "/services/backend-development",
      "/services/api-development",
      "/solutions/saas-app-development",
      "/services/app-modernization",
      "/services/ios-app-development",
      "/services/android-app-development",
    ],
    guides: [
      "/resources/mobile-app-trends",
      "/cost-pricing",
      "/ios-development/swift-app-development",
    ],
  },
];
