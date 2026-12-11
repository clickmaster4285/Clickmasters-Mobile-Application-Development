import { checkLongformLinks, type LongformPage } from "./longform";

/**
 * /services/app-design-engineering/api-development: API development and integration service page
 * under the mobile app development pillar. The URL is unchanged (Option A
 * in the SEO package). Title, description, OG, H1 and intro live on the
 * LandingPage entry in services-engineering.ts.
 *
 * Images: public/assets/services/api (see CREDITS.md there).
 * Vendor names are platforms we integrate with, not partnerships. PHP, .NET
 * and Swagger are described neutrally. No case studies: the "projects"
 * section describes project types only.
 */
const img = (name: string, alt: string, width = 1200, height = 675) => ({
  src: `/assets/services/api/${name}.webp`,
  alt,
  width,
  height,
});

export const apiLongform: LongformPage = {
  path: "/services/app-design-engineering/api-development",
  breadcrumbName: "API Development & Integration",
  parents: [
    {
      name: "App Design & Engineering",
      path: "/services/app-design-engineering",
    },
  ],
  hero: {
    image: img(
      "api-development-integration-services-hero",
      "Two developers working on code at desktop monitors in a bright office",
    ),
    trust: [
      "NDA before you share details",
      "Reply within 24 hours",
      "Code, docs and infrastructure are yours",
    ],
  },
  sections: [
    {
      id: "what-is-api",
      kicker: "Overview",
      heading: "What Is API Development and Integration?",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "An API (application programming interface) is a defined way for one piece of software to ask another for data or to trigger an action. It sets out what you can request, what you must send, and what you get back, usually as JSON over HTTPS.",
        },
        {
          type: "p",
          text: "A simple example: when a customer checks out in your app, the app calls your API. Your API checks the cart, asks the payment provider's API to charge the card, tells your inventory system to reserve the items, and returns a confirmation. Four systems work together; the customer sees one tap.",
        },
        {
          type: "table",
          caption: "API development compared with API integration",
          columns: ["", "API development", "API integration"],
          rows: [
            [
              "What it means",
              "Designing and building your own API",
              "Connecting your product to someone else's API",
            ],
            [
              "Who uses it",
              "Your mobile and web apps, partners, internal tools",
              "Your backend, talking to Stripe, Salesforce, an ERP, an EHR",
            ],
            [
              "What you control",
              "Everything: endpoints, data, versions",
              "Only how you call it and handle its responses and failures",
            ],
            [
              "Main risks",
              "Poor design, missing versioning, weak security",
              "Vendor changes, rate limits, silent sync failures",
            ],
          ],
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "How mobile apps use APIs",
              body: [
                "A mobile app never connects directly to your database or to vendors with secret keys. It calls your API, which checks who the user is, applies your rules and talks to everything else. This keeps secrets off the phone and lets you change vendors without shipping a new app.",
              ],
            },
            {
              title: "Why businesses connect tools through APIs",
              body: [
                "To stop re-typing data between systems, give customers real-time information (stock, delivery status, appointment times), and add capabilities such as payments or maps without building them from scratch.",
              ],
            },
          ],
        },
      ],
    },
    // Kept from the previous version of the page.
    {
      id: "problems",
      kicker: "Challenges we solve",
      heading: "Integration Problems We See Often",
      tone: "white",
      blocks: [
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "API keys shipped inside the app.",
              text: "A payment or CRM secret embedded in the mobile binary can be pulled out by anyone with a decompiler. It needs to move server-side.",
            },
            {
              label: "Silent sync failures.",
              text: "Records stop flowing to the CRM or ERP and nobody knows until a customer complains. There is no dead-letter queue, alerting or reconciliation job.",
            },
            {
              label: "Webhooks trusted without verification.",
              text: "Incoming events are accepted without checking signatures or handling duplicates, which opens the door to spoofed or double-processed payments.",
            },
            {
              label: "Vendor lock-in through the client.",
              text: "The app talks to a vendor directly, so changing providers requires an app store release and waiting for users to update.",
            },
            {
              label: "Undocumented internal APIs.",
              text: "Your own API grew without a spec. New developers learn it by reading code, and partners cannot integrate without long email threads.",
            },
          ],
        },
      ],
    },
    {
      id: "features",
      kicker: "Services",
      heading: "Our API Development and Integration Services",
      tone: "cream",
      blocks: [
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "Custom API Development",
              body: [
                "APIs designed around your data and business processes, for your own apps, partners or customers.",
              ],
              bullets: [
                {
                  label: "Solves:",
                  text: "products that need a clean, secure way for apps and partners to work with their data.",
                },
                {
                  label: "Use cases:",
                  text: "a mobile app API, a partner API for resellers, an internal API that replaces spreadsheets.",
                },
                {
                  label: "Deliverables:",
                  text: "OpenAPI contract, implemented endpoints, tests, documentation.",
                },
              ],
            },
            {
              title: "REST API Development",
              image: img(
                "api-endpoint-code-on-screen",
                "JavaScript code with a database query and data processing on a dark screen",
              ),
              body: [
                "The most common style for mobile and partner APIs: resources (orders, users, bookings) with predictable URLs and standard HTTP methods.",
              ],
              bullets: [
                {
                  label: "Considerations:",
                  text: 'consistent naming and errors, pagination, filtering, caching, versioning, and idempotency keys so a retried "create order" doesn\'t create two orders.',
                },
                {
                  label: "Deliverables:",
                  text: "REST endpoints, OpenAPI 3 specification, Postman collection.",
                },
              ],
            },
            {
              title: "GraphQL API Development",
              body: [
                "A single endpoint where the app asks for exactly the fields each screen needs. Useful for data-rich screens and when several clients need different views of the same data.",
              ],
              bullets: [
                {
                  label: "Considerations:",
                  text: "query depth and cost limits, field-level authorization, caching strategy.",
                },
                {
                  label: "Deliverables:",
                  text: "schema, resolvers, query limits, documentation.",
                },
              ],
            },
            {
              title: "Third-Party API Integration",
              body: [
                "Connecting your product to external platforms: payments, CRM, ERP, maps, messaging, shipping, healthcare systems.",
              ],
              bullets: [
                {
                  label: "Solves:",
                  text: "manual data entry, out-of-date information, and features you shouldn't build yourself.",
                },
                {
                  label: "Considerations:",
                  text: "sandbox access from day one, data mapping, rate limits, webhooks, failure handling and reconciliation.",
                },
                {
                  label: "Deliverables:",
                  text: "integration adapters, data mapping document, monitoring and alerts.",
                },
              ],
            },
            {
              title: "Mobile Application API Integration",
              body: [
                "Connecting your iOS, Android, Flutter or React Native app to your backend and to vendor SDKs the right way. The app calls your API; your server holds the secrets and talks to vendors. The app uses vendor SDKs directly only for public data or where the SDK is designed for it (for example Apple Pay or maps display).",
              ],
              bullets: [
                {
                  label: "Solves:",
                  text: "API keys shipped inside the app, apps that break when a vendor changes, and features that fail on weak networks.",
                },
              ],
            },
            {
              title: "Backend API Development",
              body: [
                "The server-side services behind your API: business logic, data access, background jobs.",
              ],
              link: "This overlaps with our [mobile backend development](/services/app-design-engineering/backend-development) service, which covers databases, hosting and architecture in depth.",
            },
            {
              title: "API Architecture and Design",
              body: [
                "Deciding the API style, resource model, authentication, versioning and error conventions before code is written. We work contract-first: we agree the OpenAPI contract with your mobile team (and partners), then generate mock servers so frontend work can start immediately.",
              ],
              bullets: [
                {
                  label: "Deliverables:",
                  text: "API design document, OpenAPI contract, versioning and deprecation policy.",
                },
              ],
            },
            {
              title: "API Authentication and Security",
              body: [
                "Making sure every request is from who it claims to be, and can only do what it's allowed to do.",
              ],
              bullets: [
                {
                  label: "Includes:",
                  text: "OAuth 2.0 and OpenID Connect flows, token handling, API keys for server-to-server access, role-based permissions, rate limits, webhook signature verification.",
                },
                {
                  label: "Deliverables:",
                  text: "auth design, permission model, security review.",
                },
              ],
            },
            {
              title: "API Documentation",
              body: [
                "Clear documentation is what makes an API usable by your team, partners and future developers. It solves undocumented internal APIs that only one developer understands.",
              ],
              bullets: [
                {
                  label: "Includes:",
                  text: "OpenAPI reference, getting-started guides, authentication instructions, example requests, error catalog, changelog.",
                },
                {
                  label: "Options:",
                  text: "a developer portal and generated client SDKs for partner APIs.",
                },
              ],
            },
            {
              title: "API Testing and Validation",
              body: [
                "Automated functional tests, contract tests (for example with Pact) that catch breaking changes between the app and the API, tests against vendor sandboxes, security checks and load tests.",
              ],
              bullets: [
                {
                  label: "Deliverables:",
                  text: "test suite in your CI pipeline, test reports.",
                },
              ],
              link: "For QA of the whole app, see [mobile app testing](/services/quality-testing/mobile-app-testing).",
            },
            {
              title: "API Migration and Modernization",
              body: [
                "Moving from older APIs (SOAP, file transfers, unversioned endpoints) to a modern, documented API, or adding an adapter in front of a legacy system that has no API at all: over SOAP, database views, file drops or batch exports, with its limits documented. Old and new APIs run side by side while apps migrate.",
              ],
              link: "See also [app modernization](/services/app-lifecycle/app-modernization).",
            },
            {
              title: "API Maintenance and Support",
              body: [
                "Vendors change their APIs, certificates expire and traffic grows. Contract tests and monitoring catch breaks early, and the fix is usually a backend deployment, not a new app release. Ongoing upkeep can be covered by a maintenance arrangement.",
              ],
              link: "See [app maintenance and support](/services/app-lifecycle/app-maintenance).",
            },
          ],
        },
      ],
    },
    {
      id: "approaches",
      kicker: "Choosing an approach",
      heading: "REST API vs GraphQL vs Other API Approaches",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "No approach is best for everything. Most products combine two or three.",
        },
        {
          type: "image",
          photo: img(
            "rest-vs-graphql-vs-webhooks-comparison",
            "Comparison of REST, GraphQL, webhooks, WebSockets and gRPC showing each approach's strength, trade-off and good fit",
            1600,
            900,
          ),
        },
        {
          type: "table",
          caption: "REST, GraphQL, webhooks, WebSockets and gRPC compared",
          columns: ["", "REST", "GraphQL", "Webhooks", "WebSockets", "gRPC"],
          rows: [
            [
              "Data retrieval",
              "Fixed resources per endpoint",
              "Client chooses fields in one query",
              "Vendor sends you event data",
              "Messages pushed both ways",
              "Typed calls defined in a contract",
            ],
            [
              "Communication pattern",
              "Request → response",
              "Request → response",
              "Event → your server (one way)",
              "Persistent two-way connection",
              "Request → response or streaming",
            ],
            [
              "Flexibility",
              "Moderate",
              "High",
              "Defined by the vendor",
              "High",
              "Moderate (strict contract)",
            ],
            [
              "Real-time",
              "No (polling)",
              "Via subscriptions",
              "Near real-time events",
              "Yes",
              "Yes (streaming)",
            ],
            [
              "Implementation complexity",
              "Low",
              "Medium",
              "Low to medium (must verify and retry)",
              "Medium to high at scale",
              "Medium",
            ],
            [
              "Suitable for",
              "Most mobile and partner APIs",
              "Data-rich screens, many clients",
              "Payments, orders, status changes",
              "Chat, live tracking, dashboards",
              "Service-to-service traffic inside the backend",
            ],
          ],
        },
        {
          type: "list",
          items: [
            {
              label: "SOAP and XML:",
              text: "older enterprise and government systems still use them. We integrate through adapters rather than exposing them to apps.",
            },
            {
              label: "File-based and batch integration:",
              text: "CSV or SFTP exports from systems with no API. Less timely, but sometimes the only option.",
            },
            {
              label: "Polling:",
              text: "checking an API on a schedule when a vendor offers no webhooks.",
            },
          ],
        },
        {
          type: "p",
          text: "A typical mobile setup: a REST (or GraphQL) API for the app, webhooks from payment and shipping providers, and WebSockets only where users need live updates.",
        },
      ],
    },
    {
      id: "third-party",
      kicker: "Integrations",
      heading: "Third-Party API Integration Services",
      tone: "cream",
      blocks: [
        {
          type: "image",
          photo: img(
            "api-integration-architecture-diagram",
            "Diagram of mobile and web apps connecting to one secure API, which connects through an integration layer to payments, CRM and ERP, maps, healthcare and messaging platforms, with verified inbound webhooks",
            1600,
            900,
          ),
        },
        {
          type: "p",
          text: "These are the main integration categories in our custom API integration services and what each typically does. Platform names are examples of systems we integrate with, not partnerships.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Payment gateways",
              text: "(Stripe, Braintree, Adyen, Square, PayPal, Apple Pay, Google Pay): take payments, save cards securely, issue refunds and receive payment-status webhooks. In-app digital purchases follow Apple's StoreKit and Google Play Billing rules.",
            },
            {
              label: "Maps and location",
              text: "(Google Maps Platform, Mapbox, Apple MapKit): show maps, search addresses, calculate distances, delivery fees and ETAs, and track drivers.",
            },
            {
              label: "Authentication providers:",
              text: "Sign in with Apple, Google sign-in and enterprise single sign-on through OAuth 2.0 and OpenID Connect.",
            },
            {
              label: "CRM platforms",
              text: "(Salesforce, HubSpot): create leads from app sign-ups, sync customer profiles and log activity.",
            },
            {
              label: "ERP systems",
              text: "(NetSuite, SAP, Microsoft Dynamics 365): sync products, prices, stock levels, orders and invoices with back-office systems.",
            },
            {
              label: "E-commerce platforms",
              text: "(Shopify): sync catalogs, carts, orders and customer accounts between the store and the app.",
            },
            {
              label: "Shipping and logistics systems:",
              text: "create shipments, print labels, and pull tracking updates into the app.",
            },
            {
              label: "Communication services:",
              text: "email, SMS and push notifications for confirmations, reminders and alerts.",
            },
            {
              label: "Analytics platforms:",
              text: "send key server-side events (purchases, sign-ups) so reports are accurate even when app tracking is blocked.",
            },
            {
              label: "Cloud storage:",
              text: "upload images and documents directly to storage through short-lived signed URLs.",
            },
            {
              label: "Business automation tools:",
              text: "trigger workflows in other tools when something happens in your app, through webhooks or their APIs.",
            },
            {
              label: "Healthcare systems",
              text: "(HL7 FHIR, SMART on FHIR, EHRs such as Epic and Oracle Health): read and write appointments and records, subject to vendor and health-system approval.",
            },
          ],
        },
        {
          type: "image",
          photo: img(
            "payment-gateway-api-integration",
            "Hand holding a contactless card near a payment terminal",
          ),
        },
      ],
    },
    {
      id: "technologies",
      kicker: "Technology",
      heading: "API Development Technology Stack",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "We choose technologies based on your systems and team. These are the main options and what each is for.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "API frameworks and languages",
              body: [],
              bullets: [
                {
                  label: "Node.js:",
                  text: "fast to build JSON APIs and real-time services; shares TypeScript with React Native and web apps.",
                },
                {
                  label: "Python:",
                  text: "clean API frameworks such as FastAPI; strong for data processing and integrations.",
                },
                {
                  label: "Java and Kotlin:",
                  text: "Spring Boot and Ktor for enterprise-grade APIs.",
                },
                {
                  label: "PHP and .NET:",
                  text: "common in existing business systems; we can integrate with APIs built on them.",
                },
              ],
              link: "See [Node.js development](/technologies/nodejs-development), [Python development](/technologies/python-development) and [Kotlin development](/technologies/kotlin-development).",
            },
            {
              title: "API standards and communication",
              body: [],
              bullets: [
                {
                  label: "HTTP:",
                  text: "the transport for almost every API; status codes and methods carry meaning.",
                },
                {
                  label: "JSON:",
                  text: "the standard data format for modern APIs.",
                },
                {
                  label: "XML:",
                  text: "still used by SOAP services and many older enterprise systems.",
                },
                {
                  label: "REST, GraphQL, gRPC:",
                  text: "API styles (compared above).",
                },
                {
                  label: "WebSockets:",
                  text: "persistent connections for real-time features.",
                },
                {
                  label: "Webhooks:",
                  text: "event notifications from one system to another.",
                },
              ],
            },
            {
              title: "Authentication and security",
              body: [],
              bullets: [
                {
                  label: "OAuth 2.0:",
                  text: "the standard for granting limited access without sharing passwords.",
                },
                {
                  label: "OpenID Connect:",
                  text: "sign-in (identity) on top of OAuth 2.0.",
                },
                {
                  label: "JWT:",
                  text: "signed tokens carrying who the user is and what they can do.",
                },
                {
                  label: "API keys:",
                  text: "simple credentials for server-to-server access. They should never be shipped inside a mobile app.",
                },
                {
                  label: "Role-based access control:",
                  text: "permissions by role (customer, staff, admin, partner).",
                },
                {
                  label: "Rate limiting:",
                  text: "caps requests per user or key to stop abuse and protect capacity.",
                },
              ],
            },
            {
              title: "Testing and documentation",
              body: [],
              bullets: [
                {
                  label: "OpenAPI Specification:",
                  text: "a machine-readable description of a REST API, used for docs, mocks, tests and SDK generation.",
                },
                {
                  label: "Swagger tools:",
                  text: "a popular set of tools for viewing and editing OpenAPI documents.",
                },
                {
                  label: "Postman:",
                  text: "for exploring, testing and sharing API requests.",
                },
                {
                  label: "Automated API testing:",
                  text: "functional and contract tests (for example with Pact) that run on every change.",
                },
                {
                  label: "API monitoring:",
                  text: "uptime checks, error rates, latency and alerts in production.",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "security",
      kicker: "Security",
      heading: "API Security and Data Protection",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Security is designed in, tested before release and monitored after launch.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Authentication and authorization:",
              text: "every request is authenticated, and every action is checked against the user's role and ownership of the data.",
            },
            {
              label: "Secure endpoints:",
              text: "HTTPS only, no sensitive data in URLs, and nothing exposed that the app doesn't need.",
            },
            {
              label: "Input validation:",
              text: "all input is validated against the contract on the server, never trusted from the app.",
            },
            {
              label: "Rate limiting:",
              text: "per user, per key and per IP, with clear errors when limits are hit.",
            },
            {
              label: "Encryption in transit:",
              text: "TLS for every connection, including calls to vendors.",
            },
            {
              label: "Access control:",
              text: "least privilege for services, staff and partner keys.",
            },
            {
              label: "Token management:",
              text: "short-lived access tokens, refresh tokens, and revocation when a device is lost or a user signs out.",
            },
            {
              label: "Secrets handling:",
              text: "vendor keys live on the server in a secrets manager, never in the app or in code.",
            },
            {
              label: "Webhook verification:",
              text: "signatures are checked and duplicate events are ignored, so a forged or replayed webhook can't mark an order as paid.",
            },
            {
              label: "Logging and monitoring:",
              text: "requests and failures are logged without storing sensitive data, with alerts on unusual patterns.",
            },
            {
              label: "Error handling:",
              text: "consistent, safe error messages that help the app without leaking internal details.",
            },
            {
              label: "Version management:",
              text: "versioned endpoints and a deprecation policy, so older app versions keep working.",
            },
          ],
        },
        {
          type: "p",
          text: "Regulated data: for US projects involving health or payment data, integrations are built to support your HIPAA or PCI DSS obligations, for example by keeping card data with the payment provider and handling protected health information carefully. Compliance depends on your organization's policies and audits; we don't claim certifications on your behalf.",
        },
      ],
    },
    {
      id: "process",
      kicker: "Process",
      heading: "Our API Development Process",
      tone: "dark",
      blocks: [
        {
          type: "image",
          photo: img(
            "api-development-integration-process",
            "Ten-step API development and integration process from requirements to ongoing maintenance",
            1600,
            900,
          ),
        },
        {
          type: "steps",
          items: [
            {
              title: "Business and integration requirements",
              body: "Inventory the systems, identify which one owns each piece of data, and define goals. Sandbox access is requested on day one.",
              output: "Systems inventory, requirements.",
            },
            {
              title: "API architecture planning",
              body: "Choose API styles, authentication, hosting, and sync vs event-driven flows.",
              output: "Architecture decision record.",
            },
            {
              title: "Endpoint and data model design",
              body: "Map fields between systems, define resources and errors, and write the contract.",
              output: "OpenAPI contract, data mapping.",
            },
            {
              title: "API development",
              body: "Build endpoints against the contract; mock servers let app work start in parallel.",
              output: "Working endpoints.",
            },
            {
              title: "Authentication and security",
              body: "OAuth/OIDC flows, permissions, rate limits, secrets and webhook verification.",
              output: "Security setup, review notes.",
            },
            {
              title: "Third-party integration",
              body: "Build adapters with retries, idempotency keys, circuit breakers and dead-letter queues.",
              output: "Integration adapters.",
            },
            {
              title: "API documentation",
              body: "Reference docs, guides, examples and a changelog.",
              output: "Documentation, Postman collection.",
            },
            {
              title: "Testing and validation",
              body: "Functional, contract, sandbox, security and load tests.",
              output: "Test suite and reports.",
            },
            {
              title: "Deployment and monitoring",
              body: "Staged rollout, dashboards and alerts, and reconciliation jobs that catch silent sync failures.",
              output: "Live API, monitoring.",
            },
            {
              title: "Ongoing maintenance",
              body: "Vendor API changes, version upgrades, and performance and security updates.",
              output: "Maintenance reports.",
            },
          ],
        },
        {
          type: "image",
          photo: img(
            "api-integration-discovery-workshop",
            "Team discussing integration requirements around a whiteboard with laptops",
          ),
        },
      ],
    },
    {
      id: "mobile",
      kicker: "Mobile apps",
      heading: "API Integration for Mobile Applications",
      tone: "white",
      aside: img(
        "maps-location-api-integration",
        "Hand holding a smartphone showing a route on a map on a forest road",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Mobile app API integration works the same way on every platform: one API serves [iOS](/services/mobile-app-development/ios-app-development), [Android](/services/mobile-app-development/android-app-development), [Flutter](/services/mobile-app-development/flutter-app-development) and [React Native](/services/mobile-app-development/react-native-app-development) apps, or a [cross-platform app](/services/mobile-app-development/cross-platform-app-development) that shares code across both.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Authentication:",
              text: "sign-in, token refresh and sign-out across devices.",
            },
            {
              label: "User data synchronization:",
              text: "offline changes are queued and sent with idempotency keys, so poor connections don't create duplicates.",
            },
            {
              label: "Payment processing:",
              text: "the server creates payments and listens for webhooks; the app never sees card data or secret keys.",
            },
            {
              label: "Push notifications:",
              text: "backend events (order shipped, appointment reminder) trigger notifications.",
            },
            {
              label: "Maps and geolocation:",
              text: "addresses, distances, delivery zones and live tracking.",
            },
            {
              label: "Product catalogs:",
              text: "paginated, filterable product data synced from your store or ERP.",
            },
            {
              label: "Booking systems:",
              text: "live availability, holds, confirmations and cancellations.",
            },
            {
              label: "Real-time updates:",
              text: "WebSockets or push for chat, order status and driver location.",
            },
            {
              label: "Backend communication:",
              text: "one versioned API, so older app versions keep working after updates.",
            },
          ],
        },
      ],
    },
    {
      id: "use-cases",
      kicker: "Industries",
      heading: "API Integration for Different Industries",
      tone: "cream",
      aside: img(
        "erp-inventory-api-integration",
        "Woman with a tablet checking stock on warehouse shelves",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "These are typical integration requirements by industry. Specific requirements are confirmed during discovery.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Healthcare:",
              text: "appointment booking against the clinic's scheduling system, patient records through HL7 FHIR and SMART on FHIR, and secure messaging, all subject to EHR vendor and health-system approval. See [healthcare app development](/industries/healthcare-app-development).",
            },
            {
              label: "E-commerce and retail:",
              text: "order and inventory sync with Shopify or an ERP, payments and refunds, shipping labels and tracking. See [e-commerce app development](/industries/ecommerce-app-development).",
            },
            {
              label: "Fintech:",
              text: "payment processing with idempotency so nothing is charged twice, bank and card data through regulated providers, and audit trails. See [fintech app development](/industries/fintech-app-development).",
            },
            {
              label: "Education:",
              text: "course and enrollment sync, video and content delivery, and grade data shared with school systems. See [education app development](/industries/education-app-development).",
            },
            {
              label: "Logistics and transportation:",
              text: "job dispatch, live location, proof of delivery, and order sync with warehouse and ERP systems. See [logistics app development](/industries/logistics-app-development).",
            },
            {
              label: "Real estate:",
              text: "listing data feeds, maps and search, CRM lead capture and scheduling of viewings. See [real estate app development](/industries/real-estate-app-development).",
            },
            {
              label: "Travel and hospitality:",
              text: "availability and booking with property or reservation systems, payments, and itinerary updates. See [travel app development](/industries/travel-app-development).",
            },
            {
              label: "On-demand services:",
              text: "customer-provider matching, live status, payments and payouts. See [on-demand app development](/solutions/on-demand-app-development).",
            },
            {
              label: "Enterprise software:",
              text: "single sign-on, ERP and CRM connections, and partner APIs with strict permissions. See [enterprise app development](/solutions/enterprise-app-development).",
            },
          ],
        },
      ],
    },
    {
      id: "cost",
      kicker: "Cost",
      heading: "API Development and Integration Cost",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "The cost of API development and integration services depends on scope. The main factors are:",
        },
        {
          type: "table",
          caption: "What drives API development and integration cost",
          columns: ["Cost factor", "How it affects the budget"],
          rows: [
            [
              "Number and complexity of endpoints",
              "Simple read endpoints vs complex workflows with many rules",
            ],
            [
              "API architecture",
              "One REST API vs REST plus GraphQL, WebSockets or event-driven flows",
            ],
            [
              "Third-party platform requirements",
              "Each vendor adds setup, data mapping, testing and approval steps",
            ],
            [
              "Authentication and security",
              "Simple sign-in vs OAuth flows, partner keys, detailed permissions and audits",
            ],
            [
              "Data transformation",
              "How different the systems' data models are, and how much mapping is needed",
            ],
            [
              "Legacy system compatibility",
              "SOAP, file drops or systems with no API need adapters",
            ],
            [
              "Documentation",
              "Internal reference vs a public developer portal with SDKs",
            ],
            ["Testing", "Contract, sandbox, security and load testing"],
            ["Deployment", "Environments, gateways, monitoring and rollout"],
            [
              "Maintenance",
              "Vendor changes, version upgrades and support after launch",
            ],
          ],
        },
        {
          type: "p",
          text: "Why scope comes first: connecting an app to Stripe is a very different project from syncing orders, stock and invoices with an ERP that only exports files overnight. We estimate after we've inventoried the systems and checked vendor sandboxes and documentation. See our [mobile app cost guide](/cost-pricing).",
        },
        {
          type: "cta",
          text: "Discuss your API requirements and get a systems and integration review.",
        },
      ],
    },
    {
      id: "why-clickmasters",
      kicker: "Why ClickMasters",
      heading: "Why Choose ClickMasters?",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "What you can expect from us as your API development and integration company:",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Technical discovery first.",
              text: "We inventory your systems and map the data before designing anything, and request sandbox access on day one.",
            },
            {
              label: "Contract-first architecture.",
              text: "An agreed OpenAPI contract and mock servers let app and backend work proceed in parallel.",
            },
            {
              label: "An integration method built for failure.",
              text: "Idempotency keys, retries, circuit breakers, dead-letter queues and reconciliation jobs, because vendors and networks do fail.",
            },
            {
              label: "Security-conscious by default.",
              text: "Keys stay off the phone, webhooks are verified, and every request is authorized.",
            },
            {
              label: "Testing and documentation included.",
              text: "Contract tests catch breaking changes, and documentation means you're never dependent on one developer.",
            },
            {
              label: "Clear communication.",
              text: "A remote-first team working with clients in the United States and worldwide. We sign an NDA before you share details, and reply within 24 hours.",
            },
            {
              label: "You own the work.",
              text: "The code, documentation and infrastructure belong to you.",
            },
            {
              label: "Ongoing support.",
              text: "Monitoring and maintenance for vendor changes after launch.",
            },
          ],
        },
        {
          type: "p",
          text: "Building the app too? See our [mobile app development services](/services/mobile-app-development) and [custom mobile app development](/services/mobile-app-development/custom-app-development).",
        },
      ],
    },
    {
      id: "projects",
      kicker: "What we build",
      heading: "Integration Projects We Can Deliver",
      tone: "white",
      aside: img(
        "api-monitoring-dashboard",
        "Analytics dashboard on a monitor showing performance charts",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Examples of the kinds of API and integration projects we can deliver, each with monitoring in place from launch.",
        },
        {
          type: "list",
          items: [
            {
              label: "Commerce sync:",
              text: "a retail app that syncs products, stock and orders with Shopify or an ERP, with nightly reconciliation that flags mismatches.",
            },
            {
              label: "Payments:",
              text: "card and wallet payments through a payment provider, with verified webhooks, refunds and idempotent order creation.",
            },
            {
              label: "Patient app:",
              text: "appointment booking and records access through FHIR, built for vendor approval.",
            },
            {
              label: "Legacy bridge:",
              text: "a modern REST API in front of a SOAP or file-based system, so new apps don't depend on old interfaces.",
            },
          ],
        },
      ],
    },
  ],
  faqHeading: "API Development and Integration: Frequently Asked Questions",
  faqs: [
    {
      q: "What is API development?",
      a: "It's designing and building an API: the endpoints, data formats, authentication, errors and documentation that let apps, partners or other systems work with your data and features in a controlled way.",
    },
    {
      q: "What is the difference between API development and API integration?",
      a: "API development means building your own API. API integration means connecting your product to someone else's, such as a payment provider, CRM or ERP. Most projects need both: your app calls your API, and your API integrates with vendors.",
    },
    {
      q: "How much do API development services cost?",
      a: "It depends on the number and complexity of endpoints, the third-party systems involved, security requirements, data mapping, legacy compatibility, documentation and testing. We estimate after inventorying your systems and checking vendor sandboxes. See our [cost guide](/cost-pricing).",
    },
    {
      q: "Should my API use REST or GraphQL?",
      a: "REST uses fixed endpoints for each resource and is simple to build, cache and secure, which makes it the default for most mobile and partner APIs. GraphQL uses one endpoint where the client asks for exactly the fields it needs, which suits data-rich screens and multiple clients. Neither is better in every case, and some products use both.",
    },
    {
      q: "What is third-party API integration?",
      a: "It's connecting your app or backend to an external service's API, such as Stripe for payments, Salesforce for CRM, Google Maps Platform for location or an EHR through FHIR, so the two systems can share data and actions automatically.",
    },
    {
      q: "Can APIs connect mobile applications to existing business systems?",
      a: "Yes. Your app calls your API, and your API connects to your CRM, ERP, inventory or scheduling systems. For older systems without a modern API, we build an adapter over SOAP, database views, file drops or batch exports, and document its limits.",
    },
    {
      q: "How is API security implemented?",
      a: "Through authentication (OAuth 2.0, OpenID Connect, tokens), authorization on every request, input validation, rate limiting, TLS encryption, secrets kept on the server, webhook signature verification, logging, monitoring and versioning.",
    },
    {
      q: "What is API documentation?",
      a: "It explains how to use an API: endpoints, parameters, authentication, example requests and responses, errors and changes. We base it on an OpenAPI specification, which can also generate interactive docs, mock servers and client SDKs.",
    },
    {
      q: "How long does API development take?",
      a: "It depends on scope: the number of endpoints and integrations, vendor approval processes (healthcare and banking can take longest), and how ready existing systems are. We give a timeline after discovery, once we've seen the systems and sandboxes.",
    },
    {
      q: "Can an existing API be upgraded or modernized?",
      a: "Yes. We can document an undocumented API, add versioning, security and monitoring, or build a new API alongside the old one and move apps across gradually, so nothing breaks for existing users.",
    },
    {
      q: "What is the difference between API and webhook?",
      a: "With an API, your system asks for data when it needs it. With a webhook, another system notifies your system when something happens, such as a payment succeeding. Webhooks avoid constant polling, but must be verified, deduplicated and retried.",
    },
    {
      q: "Does API integration require ongoing maintenance?",
      a: "Yes. Vendors change and retire API versions, credentials and certificates expire, and data volumes grow. Contract tests and monitoring catch problems early, and fixes are usually a backend deployment rather than a new app release.",
    },
  ],
  finalCta: {
    heading: "Connect Your App to the Systems You Already Run",
    body: "Need a new API, a payment or ERP integration, or a fix for integrations that keep failing silently? Tell us which systems you use and what needs to happen between them. We'll map the data, recommend the right approach and give you a clear plan and estimate.",
    points: [
      "Share your requirements under NDA",
      "Get a systems and integration review",
      "Receive a clear plan, timeline and pricing within 24 hours",
    ],
    secondaryLabel: "Explore Our Development Services",
    secondaryHref: "/services/mobile-app-development",
  },
  schema: {
    name: "API Development and Integration Services",
    serviceType: "API development and third-party API integration",
    description:
      "Custom REST and GraphQL API development, third-party API integration with payment, CRM, ERP, maps and healthcare platforms, API security, documentation, testing and maintenance for mobile and web applications.",
    image:
      "/assets/services/api/api-development-integration-services-hero.webp",
    parent: {
      name: "Mobile App Development Services",
      path: "/services/mobile-app-development",
    },
  },
};

checkLongformLinks(apiLongform);
