import {
  checkLongformLinks,
  type Card,
  type LongformHead,
  type LongformPage,
} from "./longform";

/**
 * Solutions overview (/solutions), the hub for business-focused app types.
 * Built from the Solutions overview SEO package (December 2026). It targets
 * "mobile app development solutions" and only introduces each solution; the
 * child pages own their own keywords and detail.
 *
 * Seven solutions have their own page. E-commerce and app modernization have
 * no solution page, so those cards link to the e-commerce industry page and
 * the modernization service instead of inventing routes.
 */

const img = (src: string, alt: string) => ({
  src,
  alt,
  width: 1376,
  height: 768,
});

const A = "/assets/solutions";

export const solutionsOverviewHead: LongformHead = {
  section: "solutions",
  navLabel: "Solutions",
  eyebrow: "Mobile app development solutions",
  h1: "Mobile App Development Solutions for Modern Businesses",
  intro: [
    "Every business needs something different from a mobile app. A startup testing a new idea needs a lean first release, an enterprise needs an app that fits its existing systems and approvals, and a retailer needs a shopping experience customers come back to. ClickMasters helps you work out which kind of app your business needs, then plans and builds it around your users, workflows and growth plans.",
    "Explore solutions for startup MVPs, on-demand services, multi-vendor marketplaces, enterprise and custom business apps, e-commerce, SaaS products, AI-powered features and legacy app modernization.",
  ],
};

/** The nine solution cards, in the order the brief lists them. */
const solutionCards: (Card & { path: string })[] = [
  {
    path: "/solutions/mvp-development",
    title: "Startup MVP Development Solutions",
    body: [
      "Many startups struggle not because their app lacked features, but because they spent too long building the wrong ones. A minimum viable product focuses on the one journey that proves your idea, so you can put it in front of real users and learn before investing in a larger build. We help you prioritize core features, define the essential user flows and set the first-release scope, then build on a technical foundation that can grow. Feedback and analytics guide each iteration. An MVP can't guarantee product-market fit, but it shows you what to build next.",
    ],
    bullets: [
      {
        label: "Features:",
        text: "first-release scope, core user journeys, analytics and feedback loops, an architecture ready for the next phase.",
      },
      {
        label: "Suitable for:",
        text: "founders validating a new product, pilots for investors and new ventures inside established companies.",
      },
    ],
    link: "[Explore Startup MVP Development](/solutions/mvp-development) →",
  },
  {
    path: "/solutions/on-demand-app-development",
    title: "On-Demand App Development Solutions",
    body: [
      "On-demand apps connect customers with service providers the moment they need them, whether that's a ride, a delivery, a home repair or an appointment. The hard part is coordination: matching requests with available providers, keeping both sides informed and taking payment without friction. A typical platform includes a customer app, a provider app and an admin dashboard. Customers register, find a service, book and pay; providers manage availability and jobs; operators oversee orders, pricing and disputes. Real-time tracking and in-app payments are added where the business model needs them.",
    ],
    bullets: [
      {
        label: "Features:",
        text: "customer and provider registration, service discovery, booking and scheduling, order management, notifications, payments and tracking where required, admin tools.",
      },
      {
        label: "Suitable for:",
        text: "home services, delivery, transportation, appointments and other service businesses.",
      },
    ],
    link: "[Explore On-Demand App Development](/solutions/on-demand-app-development) →",
  },
  {
    path: "/solutions/marketplace-app-development",
    title: "Marketplace App Development Solutions",
    body: [
      "A marketplace brings buyers and sellers, or customers and providers, together on one platform, and it only works when both sides find it worth using. That means designing two experiences: a simple path for buyers to search, compare and purchase, and practical tools for vendors to register, list products or services and manage orders. Behind them sits the platform itself, with payment workflows that split funds between parties, ratings and reviews where they build trust, messaging and notifications, and administration for approvals, disputes and payouts.",
    ],
    bullets: [
      {
        label: "Features:",
        text: "vendor onboarding, listings, search and filters, orders and payouts, ratings and messaging where appropriate, marketplace administration.",
      },
      {
        label: "Suitable for:",
        text: "multi-vendor retail, rentals, freelance and service marketplaces.",
      },
    ],
    link: "[Explore Marketplace App Development](/solutions/marketplace-app-development) →",
  },
  {
    path: "/solutions/enterprise-app-development",
    title: "Enterprise Mobile App Development Solutions",
    body: [
      "Enterprise mobile applications support the way an organization runs: field crews completing inspections, sales teams checking stock and managers approving requests from anywhere. Their value comes less from the screens than from how well the app connects to existing systems, permissions and processes. We plan role-based access, workflow management and integrations with ERP, CRM or identity platforms, along with data synchronization that holds up offline and dashboards that give managers operational visibility. Because every organization's infrastructure is different, requirements are mapped before the architecture is chosen.",
    ],
    bullets: [
      {
        label: "Features:",
        text: "employee-facing apps, role-based access, workflows and approvals, ERP and CRM integrations, offline sync, reporting and dashboards.",
      },
      {
        label: "Suitable for:",
        text: "operations, field service, sales and HR teams in mid-size and large organizations.",
      },
    ],
    link: "[Explore Enterprise App Development](/solutions/enterprise-app-development) →",
  },
  {
    path: "/industries/ecommerce-app-development",
    title: "E-commerce App Development Solutions",
    body: [
      "A mobile shopping app gives retailers and online brands a direct channel to their customers, with saved preferences, faster checkout and notifications that bring people back. Success depends on the basics working well: clear product information, easy navigation, search that finds the right item and a checkout that doesn't lose people at the last step. We connect the app to your store platform, payment gateway and, where applicable, inventory and fulfillment systems, so stock levels, prices and orders stay accurate across every channel.",
    ],
    bullets: [
      {
        label: "Features:",
        text: "product catalog, search and filters, cart and checkout, payment gateway integration, customer accounts, order tracking, push notifications.",
      },
      {
        label: "Suitable for:",
        text: "retailers, direct-to-consumer brands and online stores.",
      },
    ],
    link: "[Explore E-commerce App Development](/industries/ecommerce-app-development) →",
  },
  {
    path: "/solutions/ai-mobile-app-development",
    title: "AI-Powered Mobile Application Solutions",
    body: [
      "AI makes a mobile app more useful when it solves a real problem: helping users find the right item, answering questions in plain language or reading a document so nobody has to retype it. We help you decide which AI features are worth building based on business value, available data, privacy requirements and technical feasibility. Features are built on established AI models and services, running on the device or in the cloud, and tested against real examples, with a clear fallback when the AI isn't confident.",
    ],
    bullets: [
      {
        label: "Features:",
        text: "AI-assisted search, recommendations, conversational assistants, document and image recognition, personalized and predictive features.",
      },
      {
        label: "Suitable for:",
        text: "products where AI removes a real step for users or staff.",
      },
    ],
    link: "[Explore AI-Powered Mobile Applications](/solutions/ai-mobile-app-development) →",
  },
  {
    path: "/solutions/business-app-development",
    title: "Custom Business Application Development Solutions",
    body: [
      "Off-the-shelf software often covers most of a process and leaves the rest to spreadsheets, paper forms and phone calls. A custom business application is built around how your team actually works, so it fits the process instead of forcing workarounds. Common examples include field team apps, staff and employee apps, inventory workflows, sales tools, data collection forms and operational dashboards. We map the workflow first, define what each role needs to see and do, and connect the app to the business systems you already use.",
    ],
    bullets: [
      {
        label: "Features:",
        text: "internal workflows, field and staff apps, offline forms, inventory and sales tools, dashboards, role-based functionality, system integrations.",
      },
      {
        label: "Suitable for:",
        text: "small and mid-size businesses replacing manual processes.",
      },
    ],
    link: "[Explore Custom Business Applications](/solutions/business-app-development) →",
  },
  {
    path: "/solutions/saas-app-development",
    title: "SaaS App Development Solutions",
    body: [
      "For many SaaS products, the mobile app is how customers check in when they're away from their desks. A good one gives users the parts of the platform they need on the go, rather than squeezing the whole web product onto a small screen. We plan secure sign-in, account and subscription workflows where required, role-based access and data synchronization through your existing APIs, plus mobile dashboards and notifications. Keeping the mobile and web experiences consistent in naming, data and behavior matters as much as the features themselves.",
    ],
    bullets: [
      {
        label: "Features:",
        text: "authentication, account management, subscription workflows where required, role-based access, API integration and data sync, mobile dashboards.",
      },
      {
        label: "Suitable for:",
        text: "B2B and B2C SaaS companies extending an existing or planned platform.",
      },
    ],
    link: "[Explore SaaS App Development](/solutions/saas-app-development) →",
  },
  {
    path: "/solutions/app-modernization",
    title: "Mobile App Modernization Solutions",
    body: [
      "An app that served the business well a few years ago can become slow to change, hard to keep compatible with new OS versions and dated next to competitors. Modernization improves what you already have instead of starting over. It begins with an assessment of the code, architecture, backend and user experience, followed by a plan that may include refactoring, framework migration, UI/UX improvements, API and backend updates, and better platform compatibility. Most projects are delivered in phases while the app stays live; a full rebuild is recommended only when the assessment shows it's needed.",
    ],
    bullets: [
      {
        label: "Features:",
        text: "legacy app assessment, architecture and code improvements, framework migration, UI/UX and backend updates, a phased modernization plan.",
      },
      {
        label: "Suitable for:",
        text: "businesses with an established app that's getting harder to maintain.",
      },
    ],
    link: "[Explore App Modernization Solutions](/solutions/app-modernization) →",
  },
];

export const solutionsOverview: LongformPage = {
  path: "/solutions",
  breadcrumbName: "Solutions",
  hero: {
    image: img(
      `${A}/mobile-app-solutions-business-team.webp`,
      "Business team around a conference table with laptops, planning a mobile app project",
    ),
    cta: {
      primaryLabel: "Discuss Your Project",
      secondaryLabel: "Explore Our Solutions",
      secondaryHref: "#solutions",
    },
    trust: [
      "NDA before you share details",
      "Reply within 24 hours",
      "You own the code and infrastructure",
    ],
  },
  sections: [
    {
      id: "business-solutions",
      kicker: "Why solutions",
      heading: "Mobile Application Solutions Designed Around Your Business",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Two apps can use the same technology and still have almost nothing in common. What separates them is the business model behind them: who uses the app, what those people need to do and how the business benefits when they do it.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Customer journeys:",
              text: "a shopper browsing products, a patient booking a visit and a driver accepting a job each follow a different path through the app.",
            },
            {
              label: "Business processes:",
              text: "approvals, fulfillment, scheduling and reporting decide which screens and data the app needs.",
            },
            {
              label: "User roles and permissions:",
              text: "marketplaces, on-demand platforms and enterprise apps often serve several types of users, each with its own access.",
            },
            {
              label: "Payments and transactions:",
              text: "one-time purchases, subscriptions, split payouts and invoicing each call for a different payment design.",
            },
            {
              label: "Operational management:",
              text: "admin dashboards, content tools and support workflows keep the service running behind the app.",
            },
            {
              label: "Third-party integrations:",
              text: "payment gateways, CRMs, ERPs, maps and shipping services shape both cost and timeline.",
            },
            {
              label: "Scalability:",
              text: "the architecture should match realistic growth, from a pilot with a few hundred users to a national rollout.",
            },
            {
              label: "Platforms and technology:",
              text: "device features, offline use and the audience decide between native and cross-platform development.",
            },
          ],
        },
        {
          type: "p",
          text: "That's why choosing a solution starts with the business problem, not the technology. Each solution below describes what a particular type of app needs to succeed: its users, core features, integrations and first-release scope. Our service pages cover the technical side, the disciplines used to build any of them, from design to testing. If you already know which capability you need, [explore our mobile app development services](/services).",
        },
      ],
    },
    {
      id: "solutions",
      kicker: "Solutions",
      heading: "Our Mobile App Development Solutions",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Nine business-focused mobile application solutions, each with its own users, features and first-release priorities. Select one to see how we scope and build that type of product.",
        },
        {
          type: "cards",
          columns: 3,
          items: solutionCards,
        },
      ],
    },
    {
      id: "choose-solution",
      kicker: "Choosing a solution",
      heading: "How to Choose the Right Mobile App Solution for Your Business",
      tone: "cream",
      aside: img(
        `${A}/choosing-mobile-app-solution-whiteboard.webp`,
        "Person sketching a product plan with diagrams on a glass whiteboard",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "The right solution follows from your business model and the problem you're solving. Before comparing features, answer these nine questions.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Business model:",
              text: "how the app creates value, through sales, subscriptions, commissions, bookings or internal efficiency.",
            },
            {
              label: "Target audience:",
              text: "consumers, business customers, staff or partners, and the devices they use.",
            },
            {
              label: "Main business problem:",
              text: "the one outcome the first release must deliver.",
            },
            {
              label: "Required functionality:",
              text: "the features that are essential now, and those that can wait.",
            },
            {
              label: "User roles and permissions:",
              text: "how many types of users there are, and what each can see and do.",
            },
            {
              label: "Integrations:",
              text: "the payment, CRM, ERP, inventory or industry systems the app must connect to.",
            },
            {
              label: "Platforms:",
              text: "iOS, Android or both, plus any web or tablet needs.",
            },
            {
              label: "Budget and scope:",
              text: "what can be built well now, and what belongs in later phases.",
            },
            {
              label: "Long-term maintenance:",
              text: "who will update and support the app after launch.",
            },
          ],
        },
        {
          type: "table",
          caption: "Common starting points for choosing a mobile app solution",
          columns: ["If your business…", "Consider"],
          rows: [
            [
              "Is validating a new idea",
              "[Startup MVP development](/solutions/mvp-development)",
            ],
            [
              "Sells services that customers book on demand",
              "[On-demand app development](/solutions/on-demand-app-development)",
            ],
            [
              "Connects many vendors with many customers",
              "[Marketplace app development](/solutions/marketplace-app-development)",
            ],
            [
              "Runs complex internal operations",
              "[Enterprise app development](/solutions/enterprise-app-development)",
            ],
            [
              "Sells products online or in stores",
              "[E-commerce app development](/industries/ecommerce-app-development)",
            ],
            [
              "Offers a web-based SaaS product",
              "[SaaS app development](/solutions/saas-app-development)",
            ],
            [
              "Runs an app that's getting harder to maintain",
              "[App modernization](/services/app-lifecycle/app-modernization)",
            ],
          ],
        },
        {
          type: "p",
          text: "These aren't fixed categories. A marketplace may need AI-powered search, an enterprise app may start as an MVP pilot, and many on-demand platforms are marketplaces too. We'll help you define the combination that fits your business.",
        },
        {
          type: "cta",
          text: "Not sure which solution fits? Describe your business and goals, and we'll recommend a starting point.",
          primaryLabel: "Discuss Your Application Requirements",
          secondaryLabel: "Explore Our Services",
          secondaryHref: "/services",
        },
      ],
    },
    {
      id: "concept-to-app",
      kicker: "From idea to app",
      heading: "From Business Concept to a Functional Mobile Application",
      tone: "white",
      aside: img(
        `${A}/business-concept-to-mobile-app-planning.webp`,
        "Person sketching app requirements on paper beside two laptops",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "A solution defines what to build. Technical services define how it gets built. Most projects use several services, in a predictable order.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Business discovery and requirements:",
              text: "goals, users and the first-release scope become a written product specification.",
            },
            {
              label: "User experience design:",
              text: "flows, wireframes and prototypes through [mobile app UI/UX design](/services/app-design-engineering/mobile-app-design).",
            },
            {
              label: "Architecture and platform selection:",
              text: "native or cross-platform, chosen as part of [mobile app development](/services/mobile-app-development).",
            },
            {
              label: "Backend and API requirements:",
              text: "data, accounts and business logic through [mobile backend development](/services/app-design-engineering/backend-development) and [API development and integration](/services/app-design-engineering/api-development).",
            },
            {
              label: "Mobile development:",
              text: "the app is built in sprints, with installable builds along the way.",
            },
            {
              label: "Quality assurance:",
              text: "functional, device and regression testing through [mobile app testing and QA](/services/quality-testing/mobile-app-testing).",
            },
            {
              label: "Deployment:",
              text: "store listings, app review and a monitored release.",
            },
            {
              label: "Post-launch maintenance:",
              text: "updates, fixes and improvements through [app maintenance and support](/services/app-lifecycle/app-maintenance).",
            },
          ],
        },
        {
          type: "image",
          photo: {
            src: `${A}/solutions-to-services-diagram.webp`,
            alt: "Diagram showing nine business solutions turning into a plan, then into technical services from discovery to maintenance",
            width: 1600,
            height: 900,
          },
          caption: "A solution sets the goal; the services deliver it.",
        },
        {
          type: "p",
          text: "Choosing a business solution tells you what the app must achieve. Choosing services tells you which skills and stages it takes to get there. We help with both, so the plan and the build stay aligned.",
        },
      ],
    },
    {
      id: "technology",
      kicker: "Technology",
      heading: "Technology Choices Behind Modern Mobile App Solutions",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "No single technology is right for every solution. The choice depends on performance expectations, device features, integrations, budget and schedule, and who will maintain the app after launch.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              title: "Native iOS development",
              body: [
                "Swift and SwiftUI for apps that rely on Apple platform features, polished interactions or top performance on iPhone and iPad.",
              ],
              link: "See [iOS app development](/services/mobile-app-development/ios-app-development).",
            },
            {
              title: "Native Android development",
              body: [
                "Kotlin and Jetpack Compose for apps that need deep Android integration or must work well across a wide range of devices.",
              ],
              link: "See [Android app development](/services/mobile-app-development/android-app-development).",
            },
            {
              title: "Cross-platform development",
              body: [
                "One codebase for iOS and Android when the feature set is shared and time to market matters.",
              ],
              link: "See [cross-platform app development](/services/mobile-app-development/cross-platform-app-development).",
            },
            {
              title: "Flutter",
              body: [
                "Dart-based apps with a consistent, custom interface on both platforms, maintained by one team.",
              ],
              link: "See [Flutter app development](/services/mobile-app-development/flutter-app-development).",
            },
            {
              title: "React Native",
              body: [
                "JavaScript or TypeScript apps that can share skills, and sometimes code, with a React web product.",
              ],
              link: "See [React Native app development](/services/mobile-app-development/react-native-app-development).",
            },
            {
              title: "Backend, APIs and cloud",
              body: [
                "Server-side services, databases and cloud hosting connected to the app through REST or GraphQL APIs.",
              ],
              link: "We work with [Node.js](/technologies/nodejs-development), [Python](/technologies/python-development), PostgreSQL, [Firebase](/technologies/firebase-development) and [AWS](/technologies/aws-development).",
            },
          ],
        },
      ],
    },
    {
      id: "industries",
      kicker: "Industries",
      heading: "Mobile App Solutions Across Different Industries",
      tone: "white",
      aside: img(
        `${A}/small-business-mobile-app-orders.webp`,
        "Small business owner checking an order on her smartphone beside a laptop and shipping boxes",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "The same solution types show up in very different industries, each with its own rules, integrations and user expectations.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Healthcare:",
              text: "appointment and telehealth apps often follow an on-demand model, while care team tools are enterprise apps with strict access controls. See [healthcare app development](/industries/healthcare-app-development).",
            },
            {
              label: "Financial services:",
              text: "fintech products often start as an MVP and grow into platforms with secure sign-in and transaction history. See [fintech app development](/industries/fintech-app-development).",
            },
            {
              label: "Retail and e-commerce:",
              text: "shopping apps, multi-vendor marketplaces and AI-assisted recommendations. See [e-commerce app development](/industries/ecommerce-app-development).",
            },
            {
              label: "Logistics and transportation:",
              text: "driver and dispatch apps combine on-demand matching with enterprise workflows and offline data. See [logistics app development](/industries/logistics-app-development).",
            },
            {
              label: "Real estate:",
              text: "listing marketplaces, tour booking and portals for tenants or owners. See [real estate app development](/industries/real-estate-app-development).",
            },
            {
              label: "Education:",
              text: "learning platforms delivered as SaaS apps, and MVPs for new course formats. See [education app development](/industries/education-app-development).",
            },
            {
              label: "Food and grocery delivery:",
              text: "on-demand ordering with customer, courier and store apps. See [food delivery app development](/industries/food-delivery-app-development).",
            },
            {
              label: "Professional services:",
              text: "custom business apps for scheduling, client portals, site visits and time tracking.",
            },
          ],
        },
        {
          type: "p",
          text: "Looking for a specific sector? [Browse all the industries we build for](/industries).",
        },
      ],
    },
    {
      id: "why-clickmasters",
      kicker: "Why ClickMasters",
      heading:
        "Why Choose ClickMasters for Your Mobile App Development Solution?",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "A good solution is built around business objectives, not long feature lists or technology trends. That principle shapes how we work on every project.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Planning that starts with requirements:",
              text: "we map users, workflows and goals before recommending features or technology.",
            },
            {
              label: "Custom development, not templates:",
              text: "each app is designed around your business model and processes.",
            },
            {
              label: "Platform-specific decisions:",
              text: "we build native and cross-platform apps, so the recommendation follows your product.",
            },
            {
              label: "User-centered design:",
              text: "flows and prototypes are reviewed before development starts.",
            },
            {
              label: "Integration-focused engineering:",
              text: "the backend, APIs and third-party connections are planned with the app, by the same team.",
            },
            {
              label: "Structured testing:",
              text: "releases are tested on real devices against a test plan and a release checklist.",
            },
            {
              label: "Long-term improvement:",
              text: "maintenance plans keep the app current, and new features build on real usage.",
            },
            {
              label: "You stay in control:",
              text: "we can sign an NDA before you share details, and you own the code and infrastructure.",
            },
          ],
        },
      ],
    },
    {
      id: "process",
      kicker: "Our approach",
      heading:
        "Our Approach to Developing Business-Focused Mobile Applications",
      tone: "dark",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Every project moves through the same stages, scaled to its size, complexity and goals. A focused MVP may pass through them in a few short cycles; an enterprise rollout spends longer at each step.",
        },
        {
          type: "steps",
          items: [
            {
              title: "Business discovery",
              body: "We learn your business model, users, constraints and what success looks like.",
              output: "Goals and constraints documented.",
            },
            {
              title: "Solution definition",
              body: "We confirm which solution type, or combination of types, fits the problem.",
              output: "Recommended solution and approach.",
            },
            {
              title: "Product scope and planning",
              body: "Features are prioritized into a first release and later phases, with a timeline.",
              output: "First-release scope and roadmap.",
            },
            {
              title: "UI/UX design",
              body: "User flows, wireframes and a clickable prototype for each user role.",
              output: "Approved prototype.",
            },
            {
              title: "Technical architecture",
              body: "Platform choice, backend, integrations and data model are planned together.",
              output: "Architecture and integration plan.",
            },
            {
              title: "Mobile app development",
              body: "The app and backend are built in sprints, with installable builds along the way.",
              output: "Working builds each sprint.",
            },
            {
              title: "Testing and validation",
              body: "Functional, device, performance and regression testing before each release.",
              output: "Release-ready build.",
            },
            {
              title: "Deployment and continuous improvement",
              body: "Store release, monitoring and improvements based on real usage.",
              output: "Live app and improvement plan.",
            },
          ],
        },
        {
          type: "p",
          text: "For a closer look at each stage, read [our app development process](/resources/app-development-process).",
        },
      ],
    },
  ],
  faqHeading:
    "Frequently Asked Questions About Mobile App Development Solutions",
  faqs: [
    {
      q: "What are mobile app development solutions?",
      a: "They're approaches to building specific types of business apps, such as an MVP, an on-demand platform, a marketplace or an enterprise app. Each solution defines the users, core features, integrations and first-release scope that kind of product usually needs, so planning starts from the business problem rather than from technology.",
    },
    {
      q: "What types of mobile applications can businesses develop?",
      a: "Common types include startup MVPs, on-demand service apps, multi-vendor marketplaces, enterprise and internal business apps, e-commerce apps, SaaS mobile apps and apps with AI-powered features. Existing apps can also be modernized. Many products combine two or more of these models.",
    },
    {
      q: "How do I choose the right mobile app solution for my business?",
      a: "Start with your business model, your users and the main problem the app must solve, then consider user roles, integrations, platforms, budget and long-term maintenance. If more than one model seems to fit, a short discovery phase usually makes the choice clear.",
    },
    {
      q: "What is the difference between a mobile app development service and a mobile app solution?",
      a: "A solution describes what you're building and why, for example an on-demand booking platform. A service is a technical discipline used to build it, such as UI/UX design, backend development or testing. Most solutions use several services; you can see them all on our [services page](/services).",
    },
    {
      q: "What is the difference between MVP and full-scale app development?",
      a: "An MVP includes only the features needed to test your core idea with real users, so it launches sooner and costs less. Full-scale development adds the wider feature set, user roles, integrations and polish a mature product needs. Many products start as an MVP and grow in phases; see [MVP development](/solutions/mvp-development).",
    },
    {
      q: "Can a mobile application support multiple business models?",
      a: "Yes. A marketplace can also offer on-demand booking, a SaaS app can include AI features, and an enterprise app can start as an MVP pilot. The key is to plan the roles, payments and data model for every model the app will support, even if some arrive in later releases.",
    },
    {
      q: "Are custom mobile applications suitable for small businesses?",
      a: "Yes, when the app solves a specific problem, such as replacing paper forms, taking bookings or giving customers a faster way to order. A focused first release keeps the investment proportionate, and features can be added as the business grows.",
    },
    {
      q: "Can an existing mobile application be modernized?",
      a: "Usually, yes. Modernization starts with an assessment of the code, architecture and user experience, then upgrades the parts that hold the app back, often in phases while it stays live. A full rebuild is only recommended when most of the code would have to change anyway. See [app modernization](/services/app-lifecycle/app-modernization).",
    },
    {
      q: "What technologies are used to build business mobile applications?",
      a: "Native apps use Swift for iOS and Kotlin for Android; cross-platform apps use Flutter or React Native. Backends commonly use Node.js or Python with PostgreSQL or Firebase, hosted on cloud platforms such as AWS. The right stack depends on the solution's features, integrations and maintenance plans.",
    },
    {
      q: "How do I start a mobile app development project?",
      a: "Tell us about your business, the problem you want the app to solve and any deadlines through our [contact page](/contact). We can sign an NDA before you share details, we reply within 24 hours, and the first call covers the right solution, scope and next steps.",
    },
  ],
  finalCta: {
    primaryLabel: "Discuss Your Project",
    heading: "Let's Find the Right Mobile App Solution for Your Business",
    body: "The right solution starts with understanding your business challenge, your users and the functionality they need. Tell us what you're planning, and we'll help you shape it into a focused mobile app that can be built and launched with confidence.",
    points: [
      "Share your idea under NDA",
      "Get a recommended solution and first-release scope",
      "Hear back within 24 hours",
    ],
    secondaryLabel: "Explore Our Services",
    secondaryHref: "/services",
  },
  schema: {
    name: "Mobile App Development Solutions",
    serviceType: "Mobile application development",
    description:
      "Mobile app development solutions for businesses: startup MVPs, on-demand and marketplace apps, enterprise and custom business apps, e-commerce, SaaS and AI-powered mobile applications, and app modernization.",
    image: `${A}/mobile-app-solutions-business-team.webp`,
    itemList: solutionCards.map((card) => ({
      name: card.title.replace(/ Solutions$/, ""),
      path: card.path,
    })),
  },
};

checkLongformLinks(solutionsOverview);
