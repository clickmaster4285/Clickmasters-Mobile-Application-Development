import {
  checkLongformLinks,
  type Card,
  type LongformHead,
  type LongformPage,
} from "./longform";

/**
 * /technologies/cloud-infrastructure: Cloud & Infrastructure pillar, a
 * category pillar under the Technology Stack page (/technologies). Built from
 * the Cloud & Infrastructure pillar SEO brief (December 15, 2026). Targets
 * "cloud infrastructure services".
 *
 * The brief plans six child pages under /technologies/cloud-infrastructure/<x>
 * and says not to build them in this task. Until a page exists (set `live` in
 * CLOUD_PAGES and register the route in paths.ts and in codeLongformPaths in
 * ./index.ts), each card is clickable to the closest existing page and says
 * a dedicated guide is coming soon.
 *
 * Accuracy: AWS, Azure and Google Cloud are cloud platforms; Firebase is an
 * app development platform / backend-as-a-service on Google Cloud; Docker is
 * containerization tooling; Kubernetes is container orchestration. No
 * pricing, market share, benchmarks or "secure/compliant by default" claims.
 *
 * Cannibalization: /technologies/aws-development ("aws app development") and
 * /technologies/firebase-development ("firebase app development") keep the
 * commercial intents; this page is the overview and links to them.
 *
 * Images: public/assets/technologies/cloud-infrastructure (see
 * ../CREDITS.md). Technology tiles are original typographic illustrations,
 * not official logos.
 */

const A = "/assets/technologies/cloud-infrastructure";
const BACKEND = "/services/app-design-engineering/backend-development";
const API = "/services/app-design-engineering/api-development";
const DEV = "/services/mobile-app-development";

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

export const cloudInfrastructureHead: LongformHead = {
  section: "technologies",
  navLabel: "Cloud & Infrastructure",
  eyebrow: "Technology stack · Cloud & infrastructure",
  h1: "Cloud Infrastructure Technologies for Modern Applications",
  intro: [
    "Every mobile app, web application, API, SaaS product and enterprise system runs somewhere. Cloud infrastructure provides the computing, storage, databases, networking and deployment environments that keep it available, secure and able to grow with its users.",
    "This guide covers six technologies we work with: three cloud platforms (Amazon Web Services, Microsoft Azure and Google Cloud), Firebase for managed app backends, Docker for containerization and Kubernetes for container orchestration. They solve different problems, from hosting and scaling to monitoring and security, and most products combine several of them.",
  ],
};

/** Planned child pages. Flip `live` once a page exists (see file comment). */
const CLOUD_PAGES: Record<string, { path: string; live: boolean }> = {
  aws: { path: "/technologies/cloud-infrastructure/aws", live: false },
  "microsoft-azure": {
    path: "/technologies/cloud-infrastructure/microsoft-azure",
    live: false,
  },
  "google-cloud": {
    path: "/technologies/cloud-infrastructure/google-cloud",
    live: false,
  },
  firebase: {
    path: "/technologies/cloud-infrastructure/firebase",
    live: false,
  },
  docker: { path: "/technologies/cloud-infrastructure/docker", live: false },
  kubernetes: {
    path: "/technologies/cloud-infrastructure/kubernetes",
    live: false,
  },
};

type Tech = {
  key: keyof typeof CLOUD_PAGES;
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
    key: "aws",
    name: "Amazon Web Services (AWS)",
    category: "Cloud computing platform",
    alt: "Illustration tile for Amazon Web Services: monogram AWS with the label Cloud platform",
    overview:
      "AWS is Amazon's cloud computing platform, offering on-demand compute, storage, databases, networking, security and hundreds of managed services in regions around the world.",
    howItWorks:
      "Applications run on virtual servers with Amazon EC2, containers with Amazon ECS or Amazon EKS, or serverless functions with AWS Lambda. Files live in Amazon S3, relational data in Amazon RDS, and Amazon CloudFront delivers content close to users. Amazon VPC isolates the network, AWS Identity and Access Management (IAM) controls who can do what, and Amazon CloudWatch collects metrics, logs and alarms.",
    capabilities:
      "compute, object and block storage, managed databases, networking and content delivery, identity and security services, serverless computing, container services, and monitoring and infrastructure automation.",
    useCases:
      "mobile app backends, web application hosting, API infrastructure, SaaS platforms, enterprise software and data-intensive applications.",
    advantages:
      "a very broad catalog of mature services and global infrastructure, so most requirements can be met within one platform.",
    considerations:
      "most applications use only a small set of services; the breadth means architecture, permissions and costs need deliberate design and monitoring.",
    fallback: {
      href: "/technologies/aws-development",
      label: "Explore AWS Development",
    },
    related: `AWS often hosts the APIs we build in our [backend development](${BACKEND}) service.`,
  },
  {
    key: "microsoft-azure",
    name: "Microsoft Azure",
    category: "Cloud computing platform",
    alt: "Illustration tile for Microsoft Azure: monogram Az with the label Cloud platform, Microsoft ecosystem",
    overview:
      "Microsoft Azure is Microsoft's cloud computing platform, with compute, storage, databases, networking and identity services that integrate closely with Microsoft's software and tools.",
    howItWorks:
      "Workloads run on Azure Virtual Machines, as web apps and APIs on Azure App Service, as event-driven code on Azure Functions, or as containers on Azure Kubernetes Service. Data lives in Azure SQL Database and Azure Blob Storage, Microsoft Entra ID manages identities and access, and Azure Monitor tracks health and performance. Hybrid tools extend management to on-premises servers.",
    capabilities:
      "virtual machines, managed app hosting, serverless functions, managed SQL and NoSQL databases, object storage, managed Kubernetes, identity and access management, monitoring and hybrid cloud management.",
    useCases:
      "enterprise application hosting, business software, .NET applications, API infrastructure, hybrid environments and cloud-native applications.",
    advantages:
      "a natural fit for organizations using Microsoft 365, Entra ID, Windows Server and .NET.",
    considerations:
      "service names and options are numerous, and the best fit depends on existing Microsoft investments and team skills.",
    fallback: {
      href: "/solutions/enterprise-app-development",
      label: "Explore Enterprise App Development",
    },
    related:
      "Azure pairs naturally with [.NET backends](/technologies/backend-technologies#dotnet).",
  },
  {
    key: "google-cloud",
    name: "Google Cloud Platform (GCP)",
    category: "Cloud computing platform",
    alt: "Illustration tile for Google Cloud Platform: monogram GCP with the label Cloud platform, data and AI",
    overview:
      "Google Cloud is Google's cloud computing platform, known for container services, data analytics and AI infrastructure alongside core compute, storage and networking.",
    howItWorks:
      "Applications run on Compute Engine virtual machines, on Google Kubernetes Engine, or as containers on Cloud Run, which scales automatically, including down to zero. Event-driven code runs as Cloud Run functions (formerly Cloud Functions). Files live in Cloud Storage, relational data in Cloud SQL, analytics in BigQuery, and Cloud Monitoring and Cloud Logging provide observability.",
    capabilities:
      "virtual machines, managed Kubernetes, serverless containers and functions, object storage, managed databases, data warehousing and analytics, AI and machine learning platforms, and monitoring.",
    useCases:
      "web applications, mobile app backends, data-driven applications, AI-powered products, containerized applications and scalable business platforms.",
    advantages:
      "strong container and serverless options, leading data and AI services, and a direct connection to Firebase, which runs on Google Cloud.",
    considerations:
      "teams new to Google Cloud need time with its project, identity and networking model, and the choice should follow your data and AI needs.",
    fallback: { href: BACKEND, label: "Explore Backend Development" },
    related:
      "Google Cloud's AI services support many [AI-powered mobile applications](/solutions/ai-mobile-app-development).",
  },
  {
    key: "firebase",
    name: "Firebase",
    category: "App development platform and backend-as-a-service",
    alt: "Illustration tile for Firebase: monogram Fb with the label App platform, managed backend",
    overview:
      "Firebase is Google's app development platform. It provides managed backend services that mobile and web apps call directly through SDKs, and every Firebase project is also a Google Cloud project.",
    howItWorks:
      "Firebase Authentication signs users in, Cloud Firestore and the Realtime Database store and sync data in real time, and Cloud Storage for Firebase holds files. Cloud Functions for Firebase run server-side code, Firebase Hosting serves web apps, Firebase Cloud Messaging sends push notifications, and Crashlytics and Analytics report crashes and usage. Security rules control what each user can read and write.",
    capabilities:
      "authentication, real-time databases, file storage, serverless functions, hosting, push notifications, crash reporting, analytics and app monitoring.",
    useCases:
      "mobile app backends, real-time features, authentication, notifications, rapid prototypes, startup MVPs and apps that benefit from managed backend services.",
    advantages:
      "little server management, real-time sync and offline support out of the box, and fast delivery for common app features.",
    considerations:
      "it does not replace every backend: complex relational data, heavy reporting, strict data-residency needs or deep enterprise integrations may call for a custom backend or broader cloud architecture, often alongside Firebase.",
    fallback: {
      href: "/technologies/firebase-development",
      label: "Explore Firebase Development",
    },
    related:
      "Firebase is a common choice for [MVP development](/solutions/mvp-development).",
  },
  {
    key: "docker",
    name: "Docker",
    category: "Containerization technology and tooling",
    alt: "Illustration tile for Docker: monogram Dk with the label Containers, images and Compose",
    overview:
      "Docker provides the tools to package an application and everything it needs (runtime, libraries and configuration) into a container image that runs the same way on any machine. Docker is not a cloud provider; containers run on whatever infrastructure you choose.",
    howItWorks:
      "A Dockerfile describes how to build an image. The image is stored in a container registry and started as one or more containers, isolated processes that share the host's operating system kernel. Docker Compose defines multi-container setups, such as an API, a database and a cache, for local development and simple deployments.",
    capabilities:
      "image builds, containers, Dockerfiles, Docker Compose, registries, consistent development environments, dependency isolation and container-based deployment workflows.",
    useCases:
      "backend packaging, API deployment, microservices, standardized development environments, CI/CD pipelines and cloud deployment.",
    advantages:
      "the same image runs in development, testing and production, which reduces environment-specific bugs and simplifies deployment.",
    considerations:
      "Docker packages and runs containers; running many of them across servers with scaling and recovery is orchestration, handled by tools such as Kubernetes or managed container services.",
    fallback: {
      href: "/technologies/backend-technologies",
      label: "Explore Backend Technologies",
    },
    related: `Containers package the services from our [API development](${API}) work.`,
  },
  {
    key: "kubernetes",
    name: "Kubernetes",
    category: "Open-source container orchestration platform",
    alt: "Illustration tile for Kubernetes: monogram K8s with the label Container orchestration",
    overview:
      "Kubernetes is an open-source platform for running containerized applications across a cluster of machines. It schedules containers, keeps them healthy, scales them and rolls out updates.",
    howItWorks:
      "A cluster has a control plane and worker nodes. Containers, built from Docker or other OCI-compatible images, run inside pods. Deployments keep the desired number of pods running and perform rolling updates, Services provide stable networking and service discovery, ConfigMaps and Secrets supply configuration, and autoscalers adjust capacity. Managed options such as Amazon EKS, Azure Kubernetes Service (AKS) and Google Kubernetes Engine (GKE) run the control plane for you.",
    capabilities:
      "scheduling, self-healing, horizontal scaling, service discovery and load balancing, rolling updates and rollbacks, configuration and secrets, and workload management with monitoring and observability integrations.",
    useCases:
      "containerized enterprise applications, microservices, distributed systems, large deployment environments and cloud-native platforms.",
    advantages:
      "consistent, automated operations for many services across clouds and on-premises environments.",
    considerations:
      "it adds significant operational complexity. Many applications are better served by a single server, a managed app platform or serverless containers.",
    fallback: {
      href: "/services/app-lifecycle/app-modernization",
      label: "Explore App Modernization",
    },
    related:
      "Kubernetes is most common in [enterprise app development](/solutions/enterprise-app-development) with many services and teams.",
  },
];

const techCards: Card[] = technologies.map((tech) => {
  const page = CLOUD_PAGES[tech.key];
  return {
    id: tech.key,
    title: tech.name,
    image: tile(`cloud-infrastructure-${tech.key}-illustration`, tech.alt),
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

export const cloudInfrastructureLongform: LongformPage = {
  path: "/technologies/cloud-infrastructure",
  breadcrumbName: "Cloud & Infrastructure",
  hero: {
    image: photo(
      "cloud-infrastructure-blue-sky-clouds",
      "Bright cumulus clouds against a pale sky",
    ),
    cta: {
      primaryLabel: "Plan Your Cloud Infrastructure",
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
      heading: "Explore Cloud & Infrastructure Technologies",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Cloud infrastructure services come in layers: cloud platforms that provide the resources, managed platforms that hide servers entirely, and tools that package and run applications on top of any of them.",
        },
        {
          type: "image",
          photo: {
            src: `${A}/cloud-infrastructure-layers-diagram.webp`,
            alt: "Diagram of cloud infrastructure layers: AWS, Microsoft Azure and Google Cloud provide compute, storage, databases, networking and identity; Firebase is a managed app backend platform running on Google Cloud; Docker packages applications into container images; Kubernetes orchestrates containers across clusters, including managed EKS, AKS and GKE",
            width: 1600,
            height: 900,
          },
          caption:
            "Cloud platforms, a managed app platform, containerization and orchestration: four different roles.",
        },
        { type: "cards", columns: 2, items: techCards },
      ],
    },
    {
      id: "what-is-cloud-infrastructure",
      kicker: "Fundamentals",
      heading: "What Is Cloud Infrastructure?",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Cloud infrastructure is computing capacity, storage, databases and networking rented on demand from a provider's data centers and managed through software, instead of bought and run as physical servers.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Computing resources.",
              text: "Processing power for applications, from small instances to large clusters.",
            },
            {
              label: "Virtual machines.",
              text: "Software-defined servers created in minutes.",
            },
            {
              label: "Virtualization.",
              text: "Many isolated machines sharing the same physical hardware.",
            },
            {
              label: "Storage.",
              text: "Object, block and file storage for data, media and backups.",
            },
            {
              label: "Databases.",
              text: "Managed relational and NoSQL databases with automated backups.",
            },
            {
              label: "Networking.",
              text: "Private networks, load balancers, DNS and content delivery.",
            },
            {
              label: "Cloud hosting.",
              text: "Running websites, APIs and backends on cloud resources.",
            },
            {
              label: "Containerization.",
              text: "Packaging applications to run consistently anywhere.",
            },
            {
              label: "Security and monitoring.",
              text: "Identity, encryption, logs, metrics and alerts.",
            },
          ],
        },
        {
          type: "p",
          text: "For development teams, cloud infrastructure means environments can be created, copied and scaled through code and automation, which shortens the path from writing software to running it reliably for users.",
        },
      ],
    },
    {
      id: "cloud-vs-traditional",
      kicker: "Models",
      heading: "Cloud Infrastructure vs Traditional Infrastructure",
      tone: "white",
      blocks: [
        {
          type: "table",
          caption: "Infrastructure models compared",
          columns: [
            "",
            "On-premises",
            "Cloud (IaaS)",
            "Hybrid",
            "Managed cloud services",
          ],
          rows: [
            [
              "Ownership",
              "You own the hardware",
              "Provider owns hardware; you manage servers",
              "Mix of both",
              "Provider runs the platform",
            ],
            [
              "Provisioning",
              "Weeks to buy and install",
              "Minutes through a console or code",
              "Depends on the side",
              "Minutes, fewer settings",
            ],
            [
              "Operations",
              "Everything, including facilities",
              "Operating systems, apps, configuration",
              "Both environments plus connectivity",
              "Application code and configuration",
            ],
            [
              "Scaling",
              "Buy more hardware",
              "Add or resize resources",
              "Burst to cloud where set up",
              "Often automatic",
            ],
            [
              "Maintenance",
              "Hardware, OS and software",
              "OS patches and software",
              "Both",
              "Mostly handled by provider",
            ],
            [
              "Cost model",
              "Upfront capital spending",
              "Pay for what you run",
              "Mixed",
              "Pay per use or per plan",
            ],
            [
              "Security responsibility",
              "All yours",
              "Shared with provider",
              "Shared and split",
              "Shared, more on provider",
            ],
          ],
        },
        {
          type: "p",
          text: "Cloud services reduce some work but do not remove infrastructure management, and they do not automatically cost less. Costs depend on architecture, usage and how actively resources are monitored and right-sized.",
        },
      ],
    },
    {
      id: "aws-vs-azure-vs-google-cloud",
      kicker: "Comparison",
      heading: "AWS vs Microsoft Azure vs Google Cloud",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "All three are mature, global platforms that can host almost any application. The right choice depends on your architecture, technical requirements, existing systems, geographic needs, team skills and budget.",
        },
        {
          type: "table",
          caption: "Equivalent services across AWS, Azure and Google Cloud",
          columns: ["", "AWS", "Microsoft Azure", "Google Cloud"],
          rows: [
            [
              "Ecosystem",
              "Broadest service catalog",
              "Deep Microsoft integration",
              "Strength in data, AI and containers",
            ],
            [
              "Compute",
              "Amazon EC2",
              "Azure Virtual Machines",
              "Compute Engine",
            ],
            [
              "App hosting",
              "AWS Elastic Beanstalk, AWS App Runner",
              "Azure App Service",
              "Cloud Run, App Engine",
            ],
            ["Storage", "Amazon S3", "Azure Blob Storage", "Cloud Storage"],
            [
              "Relational databases",
              "Amazon RDS, Amazon Aurora",
              "Azure SQL Database",
              "Cloud SQL, AlloyDB",
            ],
            [
              "Networking",
              "Amazon VPC, CloudFront",
              "Azure Virtual Network, Azure Front Door",
              "VPC, Cloud CDN",
            ],
            [
              "Serverless",
              "AWS Lambda",
              "Azure Functions",
              "Cloud Run functions",
            ],
            [
              "Containers",
              "Amazon ECS, Amazon EKS",
              "Azure Kubernetes Service, Container Apps",
              "Google Kubernetes Engine, Cloud Run",
            ],
            [
              "Enterprise integration",
              "Wide partner ecosystem",
              "Microsoft 365, Entra ID, Windows Server",
              "Google Workspace, BigQuery",
            ],
            [
              "AI and data",
              "Amazon Bedrock, SageMaker",
              "Azure AI services",
              "Vertex AI, BigQuery",
            ],
            [
              "Management and monitoring",
              "Amazon CloudWatch",
              "Azure Monitor",
              "Cloud Monitoring and Logging",
            ],
          ],
        },
        {
          type: "cta",
          text: "Not sure which cloud fits? Tell us about your application and existing systems and we will recommend a provider and architecture.",
          primaryLabel: "Discuss Your Cloud Architecture",
          secondaryLabel: "Talk to Our Development Team",
          secondaryHref: "/contact",
        },
      ],
    },
    {
      id: "mobile-app-cloud",
      kicker: "Mobile",
      heading: "Cloud Infrastructure for Mobile App Development",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "A mobile app is only the visible part of the product. Cloud infrastructure runs everything the app depends on, for iOS, Android and cross-platform apps alike.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Backend hosting and API endpoints.",
              text: "Servers, containers or functions that answer app requests.",
            },
            {
              label: "User authentication.",
              text: "Managed identity services or a custom auth backend.",
            },
            {
              label: "Database services.",
              text: "Managed databases for user and business data.",
            },
            {
              label: "File and media storage.",
              text: "Object storage with a content delivery network.",
            },
            {
              label: "Push notifications.",
              text: "Through Firebase Cloud Messaging and Apple Push Notification service.",
            },
            {
              label: "Real-time communication.",
              text: "WebSockets or real-time databases for chat and tracking.",
            },
            {
              label: "Analytics.",
              text: "Usage and event data for product decisions.",
            },
            {
              label: "Payment integrations.",
              text: "Server-side payment processing and receipt validation.",
            },
            {
              label: "Background processing.",
              text: "Queues and scheduled jobs.",
            },
            {
              label: "Application monitoring.",
              text: "Crash reports, logs, metrics and alerts.",
            },
          ],
        },
        {
          type: "p",
          text: `We set this up alongside [mobile app development](${DEV}), [mobile backend development](${BACKEND}) and [API development](${API}).`,
        },
        {
          type: "cta",
          text: "Have an app that needs a backend in the cloud? We will design, deploy and monitor it.",
          primaryLabel: "Deploy Your Mobile App Backend",
          secondaryLabel: "Talk to Our Development Team",
          secondaryHref: "/contact",
        },
      ],
    },
    {
      id: "containers-and-orchestration",
      kicker: "Containers",
      heading: "Containerization and Container Orchestration",
      tone: "dark",
      aside: photo(
        "cloud-infrastructure-container-rows-aerial",
        "Aerial view of colorful shipping containers stacked in neat rows",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Docker and Kubernetes solve related but different problems. Docker packages an application into a container; Kubernetes runs and manages many containers across many machines.",
        },
        {
          type: "list",
          columns: 1,
          items: [
            {
              label: "Why containerize.",
              text: "One package with the app and its dependencies, so it behaves the same everywhere.",
            },
            {
              label: "Container images.",
              text: "Versioned, immutable builds stored in a registry.",
            },
            {
              label: "Reproducible environments.",
              text: "Developers, testers and production run the same image.",
            },
            {
              label: "Container deployment.",
              text: "Images run on a server, a managed container service or a cluster.",
            },
            {
              label: "Container orchestration.",
              text: "Scheduling, health checks, restarts and networking across nodes.",
            },
            {
              label: "Scaling and workload management.",
              text: "Adding or removing container instances as demand changes.",
            },
            {
              label: "Managed Kubernetes.",
              text: "Amazon EKS, Azure Kubernetes Service and Google Kubernetes Engine run the control plane for you.",
            },
          ],
        },
        {
          type: "p",
          text: "Many applications need containers but not Kubernetes: serverless container services such as Cloud Run, Azure Container Apps or Amazon ECS on AWS Fargate run images without managing a cluster.",
        },
      ],
    },
    {
      id: "architecture-deployment",
      kicker: "Architecture",
      heading: "Cloud Architecture and Deployment Strategies",
      tone: "cream",
      aside: photo(
        "cloud-infrastructure-engineer-at-keyboard",
        "Engineer's hands typing on a keyboard in front of monitors showing code",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Start with the simplest architecture that meets your requirements, and add complexity only when the product needs it.",
        },
        {
          type: "list",
          columns: 1,
          items: [
            {
              label: "Single-server deployment.",
              text: "One server or managed app instance; right for early products and internal tools.",
            },
            {
              label: "Monolithic deployment.",
              text: "One application deployed as a unit, behind a load balancer as traffic grows.",
            },
            {
              label: "Cloud-native architecture.",
              text: "Managed services, automation and horizontal scaling designed in from the start.",
            },
            {
              label: "Microservices.",
              text: "Independent services for large teams and different workloads, with more operational overhead.",
            },
            {
              label: "Serverless architecture.",
              text: "Functions and managed services billed per use; good for spiky or event-driven work.",
            },
            {
              label: "CI/CD pipelines.",
              text: "Automated build, test and deployment on every change.",
            },
            {
              label: "Infrastructure as Code.",
              text: "Environments defined in code with tools such as Terraform or provider templates.",
            },
            {
              label: "Environment management.",
              text: "Separate development, staging and production with consistent configuration.",
            },
            {
              label: "Deployment automation.",
              text: "Repeatable releases with rollbacks instead of manual steps.",
            },
          ],
        },
        {
          type: "cta",
          text: "Building something that must grow? We will design an environment sized for today with a clear path to scale.",
          primaryLabel: "Build a Scalable Application Environment",
          secondaryLabel: "Talk to Our Development Team",
          secondaryHref: "/contact",
        },
      ],
    },
    {
      id: "security-reliability-cost",
      kicker: "Operations",
      heading: "Cloud Security, Reliability and Cost Management",
      tone: "white",
      aside: photo(
        "cloud-infrastructure-server-hardware",
        "Close-up of server hardware with rows of drive bays and green status lights",
      ),
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Cloud security follows a shared responsibility model: the provider secures the physical data centers and underlying platform, and you secure your configuration, identities, data and code. Choosing a provider does not by itself make an application secure or compliant.",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Identity and access management.",
              text: "Individual identities, multi-factor sign-in and no shared root accounts.",
            },
            {
              label: "Least-privilege permissions.",
              text: "Each person and service gets only the access it needs.",
            },
            {
              label: "Network security.",
              text: "Private networks, firewalls and limited public endpoints.",
            },
            {
              label: "Data encryption.",
              text: "In transit with TLS and at rest with managed keys.",
            },
            {
              label: "Secrets management.",
              text: "Credentials in a secrets manager, never in code or images.",
            },
            {
              label: "Backup and disaster recovery.",
              text: "Automated, tested backups and documented recovery steps.",
            },
            {
              label: "Logging and monitoring.",
              text: "Centralized logs, metrics and alerts.",
            },
            {
              label: "Availability planning.",
              text: "Multiple availability zones where downtime is costly.",
            },
            {
              label: "Resource utilization.",
              text: "Right-sizing servers and databases to real usage.",
            },
            {
              label: "Cost monitoring.",
              text: "Budgets, alerts and tagging so spend is visible.",
            },
            {
              label: "Infrastructure optimization.",
              text: "Regular reviews to remove waste and adopt better services.",
            },
          ],
        },
      ],
    },
    {
      id: "process",
      kicker: "Process",
      heading: "Our Cloud Infrastructure Development Process",
      tone: "cream",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Infrastructure and Business Requirements",
              body: "Users, traffic, data, compliance needs, budget and existing systems.",
              output: "Requirements",
            },
            {
              title: "Cloud Provider Evaluation",
              body: "Compare platforms and managed services against your needs.",
              output: "Recommended provider and services",
            },
            {
              title: "Architecture Planning",
              body: "Choose hosting, data, networking and scaling approaches.",
              output: "Architecture diagram and plan",
            },
            {
              title: "Environment and Network Configuration",
              body: "Accounts, networks and environments defined as code.",
              output: "Development, staging and production environments",
            },
            {
              title: "Application Deployment",
              body: "CI/CD pipelines that build, test and release automatically.",
              output: "Automated deployments",
            },
            {
              title: "Database and Storage Integration",
              body: "Managed databases, storage and caching.",
              output: "Connected data layer",
            },
            {
              title: "Security Configuration",
              body: "Identities, permissions, encryption and secrets.",
              output: "Hardened environment",
            },
            {
              title: "Monitoring and Performance Testing",
              body: "Dashboards, alerts and load tests.",
              output: "Observable, tested system",
            },
            {
              title: "Backup and Recovery Planning",
              body: "Backup schedules and tested recovery steps.",
              output: "Recovery plan",
            },
            {
              title: "Ongoing Optimization and Maintenance",
              body: "Patching, cost reviews and improvements.",
              output: "A current, efficient environment",
            },
          ],
        },
      ],
    },
    {
      id: "why-clickmasters",
      kicker: "Why ClickMasters",
      heading:
        "Why Choose ClickMasters for Cloud & Infrastructure Development?",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "We plan infrastructure together with the apps and backends that run on it, so the whole product is designed to be deployed, monitored and maintained.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              title: "Cloud architecture planning",
              body: ["Provider and services chosen for your product."],
            },
            {
              title: "Application deployment",
              body: ["Automated pipelines and repeatable releases."],
            },
            {
              title: "Backend infrastructure integration",
              body: ["Hosting for the backends we build."],
              link: `See [backend development](${BACKEND}).`,
            },
            {
              title: "Containerization and API hosting",
              body: ["Docker images and managed container hosting."],
              link: `See [API development](${API}).`,
            },
            {
              title: "Monitoring and optimization",
              body: ["Visibility into health, performance and cost."],
            },
            {
              title: "Ongoing maintenance",
              body: ["Patching, upgrades and improvements."],
              link: "See [app maintenance](/services/app-lifecycle/app-maintenance).",
            },
          ],
        },
        {
          type: "p",
          text: "Every project starts with an NDA, a reply within 24 hours, and full ownership of your code. [Explore our technology stack](/technologies), including [backend technologies](/technologies/backend-technologies), [frontend technologies](/technologies/frontend-technologies) and [programming languages](/technologies/programming-languages).",
        },
      ],
    },
  ],
  faqHeading: "Cloud & Infrastructure FAQs",
  faqs: [
    {
      q: "What is cloud infrastructure?",
      a: "It is the computing, storage, databases and networking that applications run on, rented on demand from a cloud provider and managed through software instead of physical servers.",
    },
    {
      q: "What are the main cloud infrastructure technologies?",
      a: "Cloud platforms such as AWS, Microsoft Azure and Google Cloud; managed platforms such as Firebase; containerization with Docker; and orchestration with Kubernetes, plus tools for networking, monitoring and automation.",
    },
    {
      q: "What is the difference between AWS, Azure and Google Cloud?",
      a: "All three offer comparable core services. AWS has the broadest catalog, Azure integrates deeply with Microsoft technologies, and Google Cloud is strong in data, AI and containers. The best fit depends on your requirements and existing systems.",
    },
    {
      q: "What is Firebase used for?",
      a: "Firebase provides managed backend services for mobile and web apps, including authentication, real-time databases, file storage, functions, hosting, push notifications, crash reporting and analytics.",
    },
    {
      q: "Is Firebase a cloud platform?",
      a: "Firebase is an app development platform and backend-as-a-service that runs on Google Cloud. Every Firebase project is a Google Cloud project, so apps can use both.",
    },
    {
      q: "What is Docker used for?",
      a: "Docker packages an application and its dependencies into a container image so it runs consistently in development, testing and production.",
    },
    {
      q: "What is Kubernetes used for?",
      a: "Kubernetes runs containerized applications across a cluster, handling scheduling, scaling, self-healing, networking and rolling updates.",
    },
    {
      q: "What is the difference between Docker and Kubernetes?",
      a: "Docker builds and runs containers. Kubernetes orchestrates many containers across many machines. They are often used together but solve different problems.",
    },
    {
      q: "Can AWS, Azure and Google Cloud host mobile app backends?",
      a: "Yes. All three host APIs, databases, file storage and background jobs for iOS, Android and cross-platform apps.",
    },
    {
      q: "What is the difference between cloud hosting and traditional hosting?",
      a: "Traditional hosting runs on fixed physical or rented servers. Cloud hosting uses on-demand resources that can be created, resized and automated through software, billed by usage.",
    },
    {
      q: "Is Kubernetes necessary for every application?",
      a: "No. Kubernetes adds operational complexity. Many applications run well on a managed app platform, serverless containers or a few servers.",
    },
    {
      q: "How do businesses choose a cloud provider?",
      a: "By comparing services against their architecture, existing systems, data and AI needs, regions, team skills, support and budget, ideally with a small proof of concept.",
    },
    {
      q: "How can cloud infrastructure support application scalability?",
      a: "Through load balancers, autoscaling, managed databases, caching, content delivery networks and serverless services that add capacity as demand grows.",
    },
    {
      q: "How do you secure a cloud-based application?",
      a: "Use least-privilege identities, multi-factor sign-in, private networks, encryption, a secrets manager, patching, monitoring and tested backups, under the shared responsibility model. [Contact us](/contact) to review your setup.",
    },
  ],
  finalCta: {
    primaryLabel: "Get a Custom Development Quote",
    heading: "Plan Cloud Infrastructure That Grows With Your App",
    body: "Tell us about your application, users, data and existing systems. We will recommend a cloud provider and architecture, explain the trade-offs and outline a practical plan for deployment, security and monitoring.",
    points: [
      "Share your project under NDA",
      "Get an architecture recommendation with trade-offs",
      "Hear back within 24 hours",
    ],
    secondaryLabel: "Talk to Our Development Team",
    secondaryHref: "/contact",
  },
  schema: {
    name: "Cloud Infrastructure Technologies for Modern Applications",
    serviceType: "Cloud infrastructure services",
    description:
      "An overview of cloud infrastructure technologies (AWS, Microsoft Azure, Google Cloud, Firebase, Docker and Kubernetes), their roles, and how ClickMasters plans, deploys and maintains cloud infrastructure for mobile and web applications.",
    image: `${A}/cloud-infrastructure-blue-sky-clouds.webp`,
    parent: { name: "Technology Stack", path: "/technologies" },
  },
};

checkLongformLinks(cloudInfrastructureLongform);
