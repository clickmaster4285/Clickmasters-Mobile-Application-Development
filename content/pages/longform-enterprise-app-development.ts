import { checkLongformLinks, type LongformPage } from "./longform";

/**
 * /solutions/enterprise-app-development: Enterprise App Development solution
 * page. Content from the Enterprise App Development SEO package (December
 * 11, 2026). Title, description, OG, H1 and intro live on the LandingPage
 * entry in solutions.ts.
 *
 * Images: public/assets/solutions/enterprise (see ../CREDITS.md). Named
 * platforms (identity providers, MDM, SAP, Salesforce, ServiceNow, .NET,
 * Azure) come from the previous version of this page and are given as
 * examples. App categories describe what can be built, not past projects.
 * No compliance claims (HIPAA, GDPR, SOC 2), prices, timelines, client
 * names, statistics or productivity/ROI promises. There is no e-commerce or
 * modernization solution page; those link to the industry and service
 * pages.
 */
const img = (name: string, alt: string, width = 1376, height = 768) => ({
  src: `/assets/solutions/enterprise/${name}.webp`,
  alt,
  width,
  height,
});

const DEV = "/services/mobile-app-development";
const DESIGN = "/services/app-design-engineering/mobile-app-design";
const BACKEND = "/services/app-design-engineering/backend-development";
const API = "/services/app-design-engineering/api-development";
const TESTING = "/services/quality-testing/mobile-app-testing";
const MAINTENANCE = "/services/app-lifecycle/app-maintenance";
const MODERNIZATION = "/services/app-lifecycle/app-modernization";

export const enterpriseLongform: LongformPage = {
  path: "/solutions/enterprise-app-development",
  breadcrumbName: "Enterprise App Development",
  hero: {
    image: img(
      "enterprise-office-team-workstations",
      "Employees working at rows of computer workstations in a large open-plan corporate office",
    ),
    cta: {
      primaryLabel: "Discuss Your Enterprise Project",
      secondaryLabel: "Explore Our Development Process",
      secondaryHref: "#process",
    },
    trust: [
      "NDA before you share details",
      "Reply within 24 hours",
      "You own the code and infrastructure",
    ],
  },
  sections: [
    {
      id: "what-is-enterprise",
      kicker: "Overview",
      heading: "What Is Enterprise App Development?",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Enterprise app development is the design and engineering of applications that an organization uses to run its own operations: the tools employees, managers and field teams rely on to complete work, follow processes and access business data. Enterprise mobile app development puts those tools on the phones and tablets people already carry.",
        },
        {
          type: "p",
          text: "Instead of waiting to get back to a desk, a technician can close a work order on site, a manager can approve a request between meetings and a sales representative can update an account after a visit. Each action flows into the systems the organization already depends on, so information stays current for everyone who needs it.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "Consumer-facing applications",
              body: [
                "Built for the public. Anyone can download them, sign up and use them, and success is measured by downloads, engagement and sales. They are designed to attract new users and are distributed through public app stores.",
              ],
            },
            {
              title: "Enterprise applications",
              body: [
                "Built for an organization's own people. Users sign in with company credentials, see only what their role allows and work with data from internal systems. Success is measured by how well work gets done, and IT and security teams must be able to approve, distribute and manage the app.",
              ],
            },
          ],
        },
        {
          type: "p",
          text: "Off-the-shelf enterprise software solutions cover common processes, but every organization has its own approvals, roles, data and exceptions. Custom enterprise applications are built around those organization-specific workflows and connected to the systems where the data already lives, such as ERP, CRM or HR platforms, so employees do not have to re-enter information or switch between tools.",
        },
        {
          type: "p",
          text: "This page focuses on applications for an organization's internal operations. If you need a smaller app for a single team or process, our [custom business app development](/solutions/business-app-development) solution may be a better fit.",
        },
      ],
    },
    {
      id: "enterprise-solutions",
      kicker: "Solutions",
      heading: "Enterprise App Development Solutions",
      tone: "white",
      aside: img(
        "enterprise-field-technician-on-site",
        "Field technician in a hard hat and work gloves servicing electrical equipment on site",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Our enterprise application development services cover the categories below. Many organizations start with one and connect others over time.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "Enterprise Workflow Management Applications",
              body: [
                "Replace email chains and paper forms with structured digital processes. Requests are submitted, routed to the right approvers and tracked to completion, so everyone can see where things stand.",
              ],
              bullets: [
                {
                  label: "Main users:",
                  text: "employees, approvers, department heads and operations teams",
                },
                {
                  label: "Functionality:",
                  text: "request forms, multi-step approvals, task assignment, escalation rules, status tracking and notifications",
                },
              ],
            },
            {
              title: "Employee Management Applications",
              body: [
                "Give employees self-service access to everyday HR tasks and give managers a clearer view of their teams, without logging into a desktop system.",
              ],
              bullets: [
                {
                  label: "Main users:",
                  text: "employees, team leads, managers and HR staff",
                },
                {
                  label: "Functionality:",
                  text: "employee profiles, attendance and time tracking, leave requests, internal announcements, task assignments and self-service features",
                },
              ],
            },
            {
              title: "ERP Mobile Applications",
              body: [
                "Full ERP systems are rarely practical on a phone. A focused mobile interface gives specific roles access to selected ERP workflows and records through a suitable integration.",
              ],
              bullets: [
                {
                  label: "Main users:",
                  text: "operations, procurement, warehouse and finance staff",
                },
                {
                  label: "Functionality:",
                  text: "operational records, inventory lookups, purchase approvals, goods receipt and selected business processes",
                },
              ],
            },
            {
              title: "CRM Applications",
              body: [
                "Help sales and account teams keep customer information current while they are with customers, instead of updating records at the end of the day.",
              ],
              bullets: [
                {
                  label: "Main users:",
                  text: "sales representatives, account managers and sales leaders",
                },
                {
                  label: "Functionality:",
                  text: "customer records, sales activities, lead tracking, follow-up reminders, visit notes and account information",
                },
              ],
            },
            {
              title: "Field Service Management Applications",
              body: [
                "Coordinate technicians and inspectors who work away from the office, often in places with poor connectivity.",
              ],
              bullets: [
                {
                  label: "Main users:",
                  text: "field technicians, dispatchers and service managers",
                },
                {
                  label: "Functionality:",
                  text: "technician scheduling, work orders, checklists, photos and signatures, service records, job status updates and offline data capture",
                },
              ],
            },
            {
              title: "Inventory and Supply Chain Applications",
              body: [
                "Give warehouse and supply chain teams up-to-date stock information and let them record movements where the work happens.",
              ],
              bullets: [
                {
                  label: "Main users:",
                  text: "warehouse staff, inventory controllers, buyers and logistics coordinators",
                },
                {
                  label: "Functionality:",
                  text: "inventory visibility, barcode scanning, stock updates, warehouse tasks, purchase requests and shipment tracking",
                },
              ],
              link: "See also [logistics app development](/industries/logistics-app-development).",
            },
            {
              title: "Enterprise Collaboration Applications",
              body: [
                "Support teamwork around the organization's own processes and data, within the access rules your IT team sets.",
              ],
              bullets: [
                {
                  label: "Main users:",
                  text: "project teams, departments and distributed or frontline workers",
                },
                {
                  label: "Functionality:",
                  text: "internal messaging, document sharing, team updates, project coordination and comment threads on tasks or records",
                },
              ],
            },
            {
              title: "Business Intelligence and Reporting Applications",
              body: [
                "Put the metrics decision-makers rely on into a mobile format, drawn from the organization's data sources and limited to what each role should see.",
              ],
              bullets: [
                {
                  label: "Main users:",
                  text: "executives, managers and analysts",
                },
                {
                  label: "Functionality:",
                  text: "dashboards, key business metrics, operational reports, data visualization, alerts and drill-down views",
                },
              ],
            },
          ],
        },
        {
          type: "p",
          text: "In every category, a custom mobile application supports the workflow your organization actually follows, with the roles, rules and integrations it requires.",
        },
      ],
    },
    {
      id: "features",
      kicker: "Features",
      heading: "Core Features of Enterprise Mobile Applications",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Enterprise apps share a common set of capabilities. Which ones you need, and how deep they go, depends on your workflows and user roles.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              title: "Employee and User Management",
              body: ["Who can sign in, and what they can see and do."],
              bullets: [
                { text: "Employee accounts" },
                { text: "User profiles" },
                { text: "Role-based access" },
                { text: "Department-based permissions" },
                { text: "Authentication workflows" },
                { text: "Account management" },
              ],
            },
            {
              title: "Workflow and Process Management",
              body: ["How work moves from request to completion."],
              bullets: [
                { text: "Task assignments" },
                { text: "Approval workflows" },
                { text: "Request management" },
                { text: "Workflow status tracking" },
                { text: "Automated notifications" },
                { text: "Activity history" },
              ],
            },
            {
              title: "Enterprise Data Management",
              body: ["Reliable access to the information people need."],
              bullets: [
                { text: "Centralized data access" },
                { text: "Data synchronization" },
                { text: "Document management" },
                { text: "Search and filtering" },
                { text: "Data validation" },
                { text: "Reporting interfaces" },
              ],
            },
            {
              title: "Collaboration and Communication",
              body: ["Keeping teams informed around shared work."],
              bullets: [
                { text: "Internal messaging" },
                { text: "Team notifications" },
                { text: "Task comments" },
                { text: "Document sharing" },
                { text: "Team activity updates" },
              ],
            },
            {
              title: "Reporting and Analytics",
              body: ["Turning operational data into information."],
              bullets: [
                { text: "Business dashboards" },
                { text: "Operational reports" },
                { text: "Performance indicators" },
                { text: "Data visualization" },
                { text: "Export, where required" },
              ],
            },
            {
              title: "Administration and Control",
              body: ["Tools for the teams that manage the app."],
              bullets: [
                { text: "Admin dashboards" },
                { text: "User permission management" },
                { text: "Configuration settings" },
                { text: "Audit-friendly activity records" },
                { text: "System monitoring interfaces" },
              ],
            },
          ],
        },
        {
          type: "p",
          text: "We select functionality according to your organizational workflows, user roles and operational requirements, rather than adding every feature by default. A smaller, well-adopted first release is usually more valuable than a large one employees avoid.",
        },
      ],
    },
    {
      id: "integration",
      kicker: "Integration",
      heading: "Enterprise System Integration",
      tone: "white",
      aside: img(
        "enterprise-warehouse-inventory-operations",
        "Warehouse aisle with stocked pallet racking and a worker beside an electric pallet truck",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "An enterprise mobile app is only as useful as the data behind it. Most of the work is connecting the app to the systems your organization already runs, usually through a backend layer that shapes data for mobile, enforces permissions and protects the systems behind it.",
        },
        {
          type: "image",
          photo: img(
            "enterprise-system-integration-diagram",
            "Diagram showing field teams, employees and managers using an enterprise app connected through a secure backend and integration layer to ERP, CRM, HR, finance, inventory and other systems",
            1600,
            900,
          ),
          caption:
            "Mobile users reach existing business systems through one secure integration layer, which handles sign-in, access rules, sync and audit logging.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              title: "ERP Integration",
              body: [
                "Selected ERP workflows and records, such as purchase approvals, inventory levels or production status, made available to the roles that need them on mobile.",
              ],
            },
            {
              title: "CRM Integration",
              body: [
                "Customer records, sales information, leads and activities read from and written back to your CRM, so the field and the office see the same data.",
              ],
            },
            {
              title: "HR and Workforce Systems",
              body: [
                "Employee records, attendance, schedules and leave requests connected to your HR platform, with personal data limited to the people entitled to see it.",
              ],
            },
            {
              title: "Accounting and Finance Systems",
              body: [
                "Appropriate access to invoices, expense submissions, payment status and approval workflows, with access controlled and changes logged.",
              ],
            },
            {
              title: "Inventory and Warehouse Systems",
              body: [
                "Inventory synchronization, stock visibility, scanning and warehouse tasks connected to your inventory or warehouse management system.",
              ],
            },
            {
              title: "Third-Party API Integration",
              body: [
                "REST and SOAP APIs, middleware, webhooks and file-based data exchange, planned around each system's limits, authentication and data formats.",
              ],
              link: `Learn more about our [API development and integration services](${API}).`,
            },
          ],
        },
        {
          type: "p",
          text: "Integration feasibility depends on your existing systems, the APIs or data access they offer, the permissions available and your technical requirements. Common examples of systems of record include SAP, Salesforce, ServiceNow and Microsoft 365. We assess each system during discovery and test access early, because API limits, network rules and permissions are common sources of delay.",
        },
      ],
    },
    {
      id: "security",
      kicker: "Security",
      heading: "Enterprise App Security and Access Management",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Enterprise apps handle business data on devices that can be lost, shared or used on public networks. Security has to be planned into the architecture from the start, then tested and maintained for as long as the app is in use.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Secure authentication.",
              text: "Sign-in through your identity provider with single sign-on where supported, so existing password and multi-factor policies apply.",
            },
            {
              label: "Role-based access control.",
              text: "Permissions mapped from your organization's roles or groups and enforced on the server, not only hidden in the interface.",
            },
            {
              label: "Permission management.",
              text: "Administrators can grant, change and revoke access as people join, move or leave.",
            },
            {
              label: "Data encryption.",
              text: "Encrypted connections in transit and encrypted on-device storage for sensitive data, where implemented for your app.",
            },
            {
              label: "Secure API communication.",
              text: "Authenticated, authorized API calls with tokens stored in the platform's secure storage.",
            },
            {
              label: "Session management.",
              text: "Session timeouts, secure token refresh and the ability to end sessions remotely.",
            },
            {
              label: "User activity logging.",
              text: "Records of sensitive actions that support internal audits and investigations.",
            },
            {
              label: "Data backup and recovery planning.",
              text: "Backups and a tested recovery process for the data the app creates.",
            },
            {
              label: "Access based on organizational roles.",
              text: "Users see only the departments, records and functions their role requires.",
            },
            {
              label: "Security testing and ongoing maintenance.",
              text: `Security checks before release and regular updates afterward through [app maintenance and support](${MAINTENANCE}).`,
            },
          ],
        },
        {
          type: "p",
          text: "We can also support managed deployment through your mobile device management (MDM) platform and private distribution through Apple Business Manager and managed Google Play. No application can be guaranteed secure, and compliance with standards such as HIPAA, GDPR or SOC 2 depends on your organization's wider policies, processes and audits. We build with established security practices and provide documentation to support your security review.",
        },
      ],
    },
    {
      id: "process",
      kicker: "Process",
      heading: "Custom Enterprise App Development Process",
      tone: "dark",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Enterprise projects need careful coordination between business stakeholders, IT, security and the people who will use the app. These are the stages we follow, adapted to each organization.",
        },
        {
          type: "steps",
          items: [
            {
              title: "Enterprise Discovery and Business Requirements Analysis",
              body: "We meet business owners and end users to understand the goals, the processes involved and what success looks like.",
              output: "Business requirements and success criteria",
            },
            {
              title: "Existing Workflow and System Assessment",
              body: "We document how the work happens today and review the systems, data and integration options involved.",
              output: "Current-state workflows and system inventory",
            },
            {
              title: "User Roles and Application Architecture Planning",
              body: "We define roles and permissions, the identity approach and an architecture that fits your infrastructure and security requirements.",
              output: "Role model and architecture document",
            },
            {
              title: "UI/UX Design and Enterprise User Journey Mapping",
              body: "We design journeys for each role, focused on completing tasks quickly in real working conditions.",
              output: "User journeys, designs and prototypes",
            },
            {
              title: "Backend Architecture and Database Development",
              body: "We build the backend layer that stores app data, applies business rules and enforces access control.",
              output: "Backend services and data model",
            },
            {
              title: "Mobile Application Development",
              body: "We build the iOS, Android or cross-platform app in iterations, with builds reviewed by a pilot group.",
              output: "Working app builds",
            },
            {
              title: "Enterprise API and System Integrations",
              body: "We connect the app to your systems of record and test each integration with realistic data and permissions.",
              output: "Tested integrations",
            },
            {
              title: "Quality Assurance and Security Testing",
              body: "We test functionality, roles and permissions, offline behavior and common security issues, and support your own security review.",
              output: "Test results and a release candidate",
            },
            {
              title: "Deployment and Implementation Support",
              body: "We support rollout through your chosen distribution method, phased by group where needed, with guidance for users and support staff.",
              output: "Deployed app and support documentation",
            },
            {
              title: "Maintenance, Monitoring, and Continuous Improvements",
              body: "We monitor performance and errors, keep up with OS and system changes and add improvements based on user feedback.",
              output: "An ongoing maintenance plan",
            },
          ],
        },
        {
          type: "p",
          text: "Enterprise timelines depend on scope, integrations and internal approvals, so we agree on milestones with you rather than promising fixed dates. Read more in our [app development process guide](/resources/app-development-process).",
        },
      ],
    },
    {
      id: "technology",
      kicker: "Technology",
      heading: "Enterprise Mobile App Technology Stack",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Technology choices depend on your existing infrastructure, security requirements, integration complexity, expected user volume and long-term maintenance needs. These are the options we typically consider.",
        },
        {
          type: "table",
          caption: "Technology options for enterprise mobile applications",
          columns: ["Layer", "Options we work with", "What drives the choice"],
          rows: [
            [
              `[Native iOS](${DEV}/ios-app-development)`,
              "Swift, SwiftUI",
              "iPhone and iPad fleets and deep platform or device management features",
            ],
            [
              `[Native Android](${DEV}/android-app-development)`,
              "Kotlin, Jetpack Compose, Android Enterprise",
              "Android fleets, including rugged devices with scanners",
            ],
            [
              `[Flutter](${DEV}/flutter-app-development)`,
              "Dart, one codebase for iOS and Android",
              "Mixed device fleets with a consistent interface",
            ],
            [
              `[React Native](${DEV}/react-native-app-development)`,
              "JavaScript or TypeScript, one codebase",
              "Organizations with existing React and web skills",
            ],
            [
              `[Backend](${BACKEND})`,
              "[Node.js](/technologies/nodejs-development), .NET",
              "Business rules, integration logic and your team's existing skills",
            ],
            [
              "Database architecture",
              "Relational databases, encrypted on-device storage",
              "Data structure, reporting needs and offline use",
            ],
            [
              `[APIs and integration](${API})`,
              "REST and SOAP services, Microsoft Graph API",
              "The interfaces your existing systems expose",
            ],
            [
              "Cloud infrastructure",
              "Azure, [AWS](/technologies/aws-development)",
              "Your organization's existing cloud environment and policies",
            ],
            [
              "Authentication",
              "OpenID Connect, SAML; identity providers such as Microsoft Entra ID, Okta or Ping Identity",
              "Your identity provider and sign-in policies",
            ],
            [
              "Device management and distribution",
              "Microsoft Intune, Jamf, VMware Workspace ONE, Apple Business Manager, managed Google Play",
              "How IT deploys and controls apps on company devices",
            ],
            [
              "Data synchronization",
              "Offline-first storage, queued writes and conflict handling",
              "Users working with poor or no connectivity",
            ],
            [
              "Monitoring and analytics",
              "Crash reporting, performance monitoring and usage analytics",
              "Support, adoption tracking and retention policies",
            ],
          ],
        },
        {
          type: "p",
          text: `Need one codebase for a mixed iOS and Android fleet? See our [cross-platform app development services](${DEV}/cross-platform-app-development).`,
        },
      ],
    },
    {
      id: "benefits",
      kicker: "Benefits",
      heading: "Benefits of Custom Enterprise Mobile Applications",
      tone: "cream",
      aside: img(
        "enterprise-reporting-dashboard-laptop",
        "Business professional reviewing charts and performance dashboards on a laptop",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Results depend on how well an app fits the work and how widely it is adopted. When it is planned well, a custom enterprise app can offer these benefits.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "Improved Operational Visibility",
              body: [
                "Centralized mobile access lets teams and managers see relevant operational information, such as request status, stock levels or open work orders, without asking someone to look it up.",
              ],
            },
            {
              title: "More Efficient Workflows",
              body: [
                "Digital workflows can remove unnecessary manual steps such as re-keying paper forms, chasing approvals by email or reconciling spreadsheets, and make handoffs between teams clearer.",
              ],
            },
            {
              title: "Better Employee Accessibility",
              body: [
                "Mobile apps make business tools available to employees who do not sit at a desk, including field technicians, warehouse staff, retail teams and managers on the move.",
              ],
            },
            {
              title: "Connected Business Systems",
              body: [
                "Integrating selected systems reduces disconnected workflows and duplicate data entry, so information captured in the app reaches the systems that rely on it.",
              ],
            },
            {
              title: "Improved Team Coordination",
              body: [
                "Task assignments, notifications and shared updates help teams know what needs doing, who is responsible and what has changed.",
              ],
            },
            {
              title: "Flexible Business Growth",
              body: [
                "A custom architecture that is properly planned and maintained can accommodate new departments, workflows and integrations as requirements evolve.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "why-clickmasters",
      kicker: "Why ClickMasters",
      heading: "Why Choose ClickMasters for Enterprise App Development?",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Enterprise apps have to satisfy the people using them and the teams responsible for security and IT. This is how we work toward both.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Business requirement analysis.",
              text: "We work with both business stakeholders and IT to document workflows, roles, systems and security requirements.",
            },
            {
              label: "Custom enterprise application planning.",
              text: `Each app is planned around your processes through [custom mobile app development](${DEV}/custom-app-development), not adapted from a generic template.`,
            },
            {
              label: "Workflow-oriented functionality.",
              text: "Screens are designed around the tasks people need to complete, including in difficult working conditions.",
            },
            {
              label: "Mobile and backend development.",
              text: "We build the app and the backend layer that serves it, so data, rules and permissions are handled consistently.",
            },
            {
              label: "Enterprise API integrations.",
              text: "We connect to your systems of record and test access early to reduce integration risk.",
            },
            {
              label: "Role-based application experiences.",
              text: "Each role sees the functions and data it needs, enforced on the server.",
            },
            {
              label: "Quality assurance.",
              text: `Roles, integrations and offline behavior are tested on real devices. See our [mobile app testing services](${TESTING}).`,
            },
            {
              label: "Long-term maintenance considerations.",
              text: "We plan for OS updates, system changes and future features, and you own the code and infrastructure.",
            },
          ],
        },
      ],
    },
    {
      id: "related-services",
      kicker: "Related services",
      heading: "Related Mobile App Development Services",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: `Enterprise projects draw on several of our [mobile app development services](${DEV}). These are the most relevant.`,
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              title: "Native platform development",
              body: [
                "Native apps suit organizations standardized on one platform or needing deep device management and hardware features.",
              ],
              link: `Explore [iOS](${DEV}/ios-app-development) and [Android app development](${DEV}/android-app-development).`,
            },
            {
              title: "Cross-platform development",
              body: [
                "One codebase can serve a mixed device fleet, reducing the effort of maintaining two apps.",
              ],
              link: `Explore [Flutter](${DEV}/flutter-app-development) and [React Native app development](${DEV}/react-native-app-development).`,
            },
            {
              title: "UI/UX design",
              body: [
                "Enterprise users have little patience for complex screens. Design focuses on fast, clear task completion.",
              ],
              link: `Explore [mobile app UI/UX design](${DESIGN}).`,
            },
            {
              title: "Backend and APIs",
              body: [
                "The backend layer handles integration, business rules and access control between the app and your systems.",
              ],
              link: `Explore [mobile backend development](${BACKEND}) and [API development](${API}).`,
            },
            {
              title: "Testing and QA",
              body: [
                "Role permissions, integrations, offline sync and device policies all need testing before rollout.",
              ],
              link: `Explore [mobile app testing and QA](${TESTING}).`,
            },
            {
              title: "Maintenance and modernization",
              body: [
                "Keep enterprise apps current with OS and system changes, or move aging internal apps to a maintainable stack.",
              ],
              link: `Explore [app maintenance](${MAINTENANCE}) and [app modernization](${MODERNIZATION}).`,
            },
          ],
        },
      ],
    },
    {
      id: "related-solutions",
      kicker: "Related solutions",
      heading: "Related Business App Solutions",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Enterprise apps serve an organization's internal operations. Here is how they differ from related solutions:",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Custom business applications.",
              text: "Smaller, focused apps for a single team or process, often for growing companies, are covered by [custom business app development](/solutions/business-app-development).",
            },
            {
              label: "Startup MVP.",
              text: "Enterprises testing a new digital product can start with a focused first release through [MVP development](/solutions/mvp-development).",
            },
            {
              label: "On-demand apps.",
              text: "Customer-facing service request and fulfillment platforms are covered by [on-demand app development](/solutions/on-demand-app-development).",
            },
            {
              label: "Marketplaces.",
              text: "Platforms connecting many external buyers and sellers are covered by [marketplace app development](/solutions/marketplace-app-development), including private B2B marketplaces.",
            },
            {
              label: "E-commerce.",
              text: "Customer-facing shopping apps are covered by [e-commerce app development](/industries/ecommerce-app-development).",
            },
            {
              label: "AI features.",
              text: "Document processing, search assistants or forecasting inside internal tools can be added with [AI-powered mobile apps](/solutions/ai-mobile-app-development).",
            },
            {
              label: "SaaS.",
              text: "Software you plan to sell to other organizations, rather than use internally, is covered by [SaaS app development](/solutions/saas-app-development).",
            },
            {
              label: "Modernization.",
              text: `Existing internal apps built on aging technology can be upgraded through [app modernization](${MODERNIZATION}).`,
            },
          ],
        },
        {
          type: "p",
          text: "Or browse all our [mobile app development solutions](/solutions).",
        },
      ],
    },
  ],
  faqHeading: "Enterprise App Development FAQs",
  faqs: [
    {
      q: "What is enterprise app development?",
      a: "Enterprise app development is building applications that an organization uses for its own operations, such as workflow, field service, inventory, CRM or reporting tools. These apps connect to existing business systems, use company sign-in and give each role access to the functions and data it needs.",
    },
    {
      q: "What is the difference between enterprise apps and regular mobile apps?",
      a: "Regular consumer apps are built for the public and focus on attracting and retaining users. Enterprise apps are built for employees and focus on completing work. They typically require single sign-on, role-based permissions, integration with internal systems, managed distribution and approval from IT and security teams.",
    },
    {
      q: "What types of businesses need enterprise mobile applications?",
      a: "Organizations with complex operations, multiple departments or employees who work away from a desk, such as companies in manufacturing, logistics, healthcare, financial services, field services, retail and construction. The need usually comes from a process that is slow, manual or disconnected from the systems behind it.",
    },
    {
      q: "Can an enterprise mobile app integrate with an existing ERP system?",
      a: "Usually, yes, if the ERP provides APIs or another supported way to access its data. A backend layer typically sits between the app and the ERP to expose only the needed workflows, apply permissions and handle offline use. We confirm feasibility during the system assessment.",
    },
    {
      q: "Can enterprise apps support multiple departments and user roles?",
      a: "Yes. Roles and permissions can be defined by department, job function or location, so each user sees the screens, records and actions relevant to them within one app.",
    },
    {
      q: "How do enterprise mobile applications manage employee access?",
      a: "Employees typically sign in through the organization's identity provider using single sign-on, and their roles or groups determine what they can access. When someone changes role or leaves, updating their account in the identity system updates their app access too.",
    },
    {
      q: "Can an enterprise application work with existing CRM software?",
      a: "Yes, when the CRM offers APIs, which most modern CRMs do. The app can read and update customer records, activities and leads, so information captured on mobile appears in the CRM for the rest of the team.",
    },
    {
      q: "Should enterprises choose native or cross-platform development?",
      a: `It depends on your device fleet and requirements. Native development suits organizations standardized on one platform or needing deep device management and hardware integration. Cross-platform development with Flutter or React Native suits mixed fleets that want one codebase. Our [cross-platform app development](${DEV}/cross-platform-app-development) page explains the tradeoffs.`,
    },
    {
      q: "How can enterprise applications support remote and field employees?",
      a: "With offline-first data storage that keeps the app working without a connection, sync that uploads changes when the signal returns, and tools such as work orders, checklists, photo capture, scanning and location-based job information.",
    },
    {
      q: "What security considerations are important for enterprise mobile apps?",
      a: "Key considerations include secure sign-in, server-enforced role-based access, encrypted data in transit and on the device, secure token storage, session controls, activity logging, protection for lost devices through device management, and regular security testing and updates.",
    },
    {
      q: "Can an enterprise mobile application be expanded as business requirements change?",
      a: "Yes. A modular app and a well-designed backend make it practical to add departments, workflows, integrations and features over time. Planning for expansion from the start keeps later changes manageable.",
    },
    {
      q: "How do I start an enterprise app development project?",
      a: "Start by identifying the workflow you want to improve, the people who will use the app and the systems it needs to connect to. Share that with us, along with any security or IT requirements, and we will propose a discovery and planning approach. [Contact us](/contact) to begin.",
    },
  ],
  finalCta: {
    primaryLabel: "Discuss Your Enterprise App Project",
    heading:
      "Build an Enterprise Mobile Application Around Your Business Operations",
    body: "Tell us about your existing systems, operational workflows, employee requirements, integration needs and goals for the application. We will help you plan an enterprise app that fits how your organization works and that your IT and security teams can support.",
    points: [
      "Share your requirements under NDA",
      "Get a reply within 24 hours",
      "Talk through workflows, systems and security",
    ],
    secondaryLabel: "Explore All Solutions",
    secondaryHref: "/solutions",
  },
  schema: {
    name: "Enterprise App Development Services",
    serviceType: "Enterprise app development",
    description:
      "Custom enterprise mobile app development: workflow management, employee, ERP, CRM, field service, inventory, collaboration and reporting apps with single sign-on, role-based access control, enterprise system integration, offline data and managed deployment.",
    image:
      "/assets/solutions/enterprise/enterprise-office-team-workstations.webp",
    parent: { name: "Mobile App Development Solutions", path: "/solutions" },
  },
};

checkLongformLinks(enterpriseLongform);
