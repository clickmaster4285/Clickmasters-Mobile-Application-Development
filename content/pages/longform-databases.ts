import {
  checkLongformLinks,
  type Block,
  type Card,
  type LongformHead,
  type LongformPage,
} from "./longform";

/**
 * /technologies/databases: Databases pillar, a category pillar under the
 * Technology Stack page (/technologies). Built from the Databases pillar SEO
 * brief (December 15, 2026). Targets "database technologies for mobile app
 * development".
 *
 * The brief plans six child pages under /technologies/databases/<x> and says
 * not to build them in this task. Until a page exists (set `live` in
 * DATABASE_PAGES and register the route in paths.ts and in codeLongformPaths
 * in ./index.ts), each card and section links to the closest existing page
 * and says a dedicated guide is coming soon.
 *
 * Accuracy: Redis is an in-memory data store used alongside a primary
 * database, not a default replacement for one; Firestore is a cloud-hosted
 * NoSQL document database reached through Firebase SDKs and protected by
 * security rules. No database is described as making an app compliant.
 *
 * Images: public/assets/technologies/databases (see ../CREDITS.md). Database
 * tiles are original typographic illustrations, not official logos.
 */

const A = "/assets/technologies/databases";
const BACKEND = "/services/app-design-engineering/backend-development";
const API = "/services/app-design-engineering/api-development";
const DEV = "/services/mobile-app-development";

const photo = (name: string, alt: string) => ({
  src: `${A}/${name}.webp`,
  alt,
  width: 1376,
  height: 768,
});

export const databasesHead: LongformHead = {
  section: "technologies",
  navLabel: "Databases",
  eyebrow: "Technology stack · Databases",
  h1: "Database Technologies for Mobile App Development",
  intro: [
    "The database decides how fast your app loads a feed, whether an order and its payment are saved together, and whether users can keep working offline. Choosing the right database technologies for mobile app development is one of the earliest architecture decisions, and one of the hardest to change later.",
    "We work with relational databases such as PostgreSQL, MySQL and Microsoft SQL Server, document databases such as MongoDB and Firebase Firestore, and Redis for caching and fast access, and we choose and combine them based on your data, your users and your growth plans.",
  ],
};

/** Planned child pages. Flip `live` once a page exists (see file comment). */
const DATABASE_PAGES: Record<string, { path: string; live: boolean }> = {
  postgresql: { path: "/technologies/databases/postgresql", live: false },
  mysql: { path: "/technologies/databases/mysql", live: false },
  mongodb: { path: "/technologies/databases/mongodb", live: false },
  "firebase-firestore": {
    path: "/technologies/databases/firebase-firestore",
    live: false,
  },
  redis: { path: "/technologies/databases/redis", live: false },
  "microsoft-sql-server": {
    path: "/technologies/databases/microsoft-sql-server",
    live: false,
  },
};

type Db = {
  key: keyof typeof DATABASE_PAGES;
  name: string;
  heading: string;
  kicker: string;
  summary: string;
  alt: string;
  fallback: { href: string; label: string; text: string };
  body: string[];
  capabilities: { label: string; text: string }[];
  useCases: string;
  transition?: string;
};

const databases: Db[] = [
  {
    key: "postgresql",
    name: "PostgreSQL",
    heading: "PostgreSQL for Complex Relational Data",
    kicker: "Relational database",
    summary:
      "Open-source relational database for complex queries, strict data integrity and transactional business data.",
    alt: "Illustration tile for PostgreSQL: monogram Pg with the label Relational database, open source",
    fallback: {
      href: BACKEND,
      label: "Explore Backend Development",
      text: `our [mobile backend development](${BACKEND}) service, where PostgreSQL is a frequent choice`,
    },
    body: [
      "PostgreSQL is an open-source relational database known for standards compliance, reliability and extensibility. Data lives in tables linked by keys, and constraints keep records valid: an order cannot reference a customer that does not exist, and a balance cannot be saved in the wrong format.",
      "It handles complex queries with joins, subqueries, window functions and common table expressions, and its ACID transactions keep related changes together. Its JSONB type stores and indexes semi-structured data, so a product can keep flexible attributes without a separate document database, and extensions such as PostGIS add geospatial queries.",
    ],
    capabilities: [
      {
        label: "Transactions.",
        text: "ACID guarantees for orders, payments and bookings.",
      },
      {
        label: "Advanced SQL.",
        text: "Joins, window functions, CTEs and full-text search.",
      },
      {
        label: "JSON support.",
        text: "JSONB columns with indexes for flexible fields.",
      },
      {
        label: "Extensibility.",
        text: "Extensions such as PostGIS, custom types and functions.",
      },
      {
        label: "Indexing.",
        text: "B-tree, GIN, GiST and partial indexes for varied queries.",
      },
      {
        label: "Managed hosting.",
        text: "Available as a managed service on AWS, Azure and Google Cloud.",
      },
    ],
    useCases:
      "business applications with related records, e-commerce and marketplaces, financial and booking systems, SaaS platforms, analytics-heavy backends and location-aware apps.",
    transition:
      "If your team or hosting already centers on a simpler, widely supported relational database, MySQL is the next option to consider.",
  },
  {
    key: "mysql",
    name: "MySQL",
    heading: "MySQL for Web and Mobile Backends",
    kicker: "Relational database",
    summary:
      "Widely used open-source relational database for structured records in web and mobile backends.",
    alt: "Illustration tile for MySQL: monogram My with the label Relational database, web and mobile backends",
    fallback: {
      href: "/technologies/backend-technologies",
      label: "Explore Backend Technologies",
      text: "our [backend technologies](/technologies/backend-technologies) guide, including Laravel, which commonly pairs with MySQL",
    },
    body: [
      "MySQL is one of the most widely deployed open-source relational databases. Like PostgreSQL it stores structured records in tables with relationships, and with the InnoDB storage engine it supports transactions, foreign keys and row-level locking.",
      "Its strengths are familiarity and ecosystem: nearly every backend framework, hosting provider and managed cloud service supports it, and read replicas make it straightforward to spread read-heavy traffic. MySQL is a practical default for many structured web and mobile backends that do not need PostgreSQL's more advanced features.",
    ],
    capabilities: [
      {
        label: "Relational records.",
        text: "Tables, keys and constraints for structured data.",
      },
      {
        label: "Transactions.",
        text: "ACID transactions with the InnoDB engine.",
      },
      {
        label: "Replication.",
        text: "Read replicas for read-heavy workloads and failover.",
      },
      {
        label: "JSON columns.",
        text: "A JSON type for limited flexible data.",
      },
      {
        label: "Broad support.",
        text: "Drivers and ORMs in every major backend language.",
      },
      {
        label: "Managed hosting.",
        text: "Offered by all major cloud providers.",
      },
    ],
    useCases:
      "content-driven apps, user accounts and profiles, e-commerce catalogs and orders, booking systems, CMS-backed apps and business portals.",
    transition:
      "When records do not share a fixed shape, or each item is naturally read as one nested object, a document database such as MongoDB can be a better fit.",
  },
  {
    key: "mongodb",
    name: "MongoDB",
    heading: "MongoDB for Flexible Document Data",
    kicker: "Document database",
    summary:
      "Document database that stores JSON-like records with flexible structures that map to application objects.",
    alt: "Illustration tile for MongoDB: monogram Mg with the label Document database, flexible schema",
    fallback: {
      href: "/technologies/nodejs-development",
      label: "Explore Node.js Development",
      text: "our [Node.js development](/technologies/nodejs-development) service, where MongoDB is a common pairing",
    },
    body: [
      "MongoDB is a document-oriented NoSQL database. Instead of rows spread across tables, each record is a BSON document (similar to JSON) that can contain nested objects and arrays, so a user profile with its preferences and addresses can be read in a single operation.",
      "Documents in the same collection do not have to share an identical structure, which helps when data varies or evolves quickly. MongoDB supports secondary indexes, an aggregation pipeline, multi-document transactions and horizontal scaling through sharding. Data with many cross-cutting relationships and complex joins is often easier to model in a relational database.",
    ],
    capabilities: [
      {
        label: "Document model.",
        text: "Nested objects and arrays in one record.",
      },
      {
        label: "Flexible schema.",
        text: "Fields can vary between documents, with optional validation.",
      },
      {
        label: "Aggregation.",
        text: "Pipelines for filtering, grouping and transforming data.",
      },
      {
        label: "Indexes.",
        text: "Secondary, compound, text and geospatial indexes.",
      },
      {
        label: "Scaling.",
        text: "Replica sets for availability and sharding for scale-out.",
      },
      {
        label: "Transactions.",
        text: "Multi-document ACID transactions when needed.",
      },
    ],
    useCases:
      "content and catalog data with varying attributes, user-generated content, activity feeds, IoT and event data, and prototypes whose data model is still changing.",
    transition:
      "If you want a document database that mobile apps can read and sync in real time without running your own servers, Firebase Firestore is the next option.",
  },
  {
    key: "firebase-firestore",
    name: "Firebase Firestore",
    heading: "Firebase Firestore for Real-Time Mobile Apps",
    kicker: "Cloud-hosted document database",
    summary:
      "Google's cloud-hosted NoSQL document database with real-time sync, offline persistence and mobile SDKs.",
    alt: "Illustration tile for Firebase Firestore: monogram Fs with the label Cloud document database, real-time sync",
    fallback: {
      href: "/technologies/firebase-development",
      label: "Explore Firebase Development",
      text: "our [Firebase development](/technologies/firebase-development) service",
    },
    body: [
      "Cloud Firestore is a fully managed NoSQL document database from Firebase and Google Cloud. Data is organized into collections of documents, and iOS, Android, Flutter and web apps read and write it directly through Firebase SDKs.",
      "Its standout features for mobile are real-time listeners, which push changes to every connected device, and offline persistence, which lets apps keep reading and writing without a connection and sync when they reconnect. Because clients talk to the database directly, Firebase Security Rules, together with Firebase Authentication, decide who can read or write each document, and they must be written and tested carefully. Queries are more limited than SQL, and data is often duplicated to fit read patterns.",
    ],
    capabilities: [
      {
        label: "Real-time sync.",
        text: "Listeners update every connected client instantly.",
      },
      {
        label: "Offline persistence.",
        text: "Local cache with automatic sync on reconnect.",
      },
      {
        label: "Mobile SDKs.",
        text: "Native iOS, Android, Flutter and web libraries.",
      },
      {
        label: "Security rules.",
        text: "Per-document access control tied to authentication.",
      },
      { label: "Managed scaling.", text: "No servers or capacity to manage." },
      {
        label: "Cloud Functions.",
        text: "Server-side triggers for validation and side effects.",
      },
    ],
    useCases:
      "chat and collaboration features, live status and tracking, MVPs and prototypes, apps that must work offline, and products without a dedicated backend team.",
    transition:
      "Real-time apps also need speed on the server side. That is where Redis comes in: not as the main database, but as a fast layer in front of it.",
  },
  {
    key: "redis",
    name: "Redis",
    heading: "Redis for Caching and Low-Latency Data",
    kicker: "In-memory data store",
    summary:
      "In-memory data store for caching, sessions, queues and rate limiting alongside a primary database.",
    alt: "Illustration tile for Redis: monogram Rd with the label In-memory data store, caching",
    fallback: {
      href: "/technologies/cloud-infrastructure",
      label: "Explore Cloud & Infrastructure",
      text: "our [cloud infrastructure](/technologies/cloud-infrastructure) guide, where Redis runs as a managed cache",
    },
    body: [
      "Redis is an in-memory key-value data store. Because data lives in memory, reads and writes typically take well under a millisecond, which makes Redis ideal for data that is read often or changes quickly.",
      "It offers data structures such as strings, hashes, lists, sets, sorted sets and streams, plus key expiration. Redis can persist data to disk, but most applications use it alongside a primary database such as PostgreSQL or MySQL, not as a replacement for one: the primary database remains the source of truth, and Redis holds copies, temporary data and counters.",
    ],
    capabilities: [
      {
        label: "Caching.",
        text: "Keep frequent query results in memory to reduce database load.",
      },
      {
        label: "Sessions.",
        text: "Store login sessions and tokens with automatic expiry.",
      },
      { label: "Queues and streams.", text: "Hand work to background jobs." },
      {
        label: "Rate limiting.",
        text: "Counters that protect APIs from abuse.",
      },
      {
        label: "Leaderboards and counters.",
        text: "Sorted sets and atomic increments.",
      },
      {
        label: "Pub/sub.",
        text: "Lightweight real-time messaging between services.",
      },
    ],
    useCases:
      "API response caching, session storage, background job queues, rate limiting, real-time leaderboards and short-lived data such as one-time codes.",
    transition:
      "Finally, organizations built around Microsoft technologies often need a relational database that fits that ecosystem: Microsoft SQL Server.",
  },
  {
    key: "microsoft-sql-server",
    name: "Microsoft SQL Server",
    heading: "Microsoft SQL Server for Enterprise and .NET Applications",
    kicker: "Relational database",
    summary:
      "Microsoft's relational database for enterprise data, reporting and .NET applications, also offered as Azure SQL.",
    alt: "Illustration tile for Microsoft SQL Server: monogram SQL with the label Relational database, Microsoft ecosystem",
    fallback: {
      href: "/technologies/backend-technologies#dotnet",
      label: "Explore .NET Backends",
      text: "the [.NET section](/technologies/backend-technologies#dotnet) of our backend technologies guide",
    },
    body: [
      "Microsoft SQL Server is a relational database management system that uses T-SQL, Microsoft's extension of SQL. It provides transactions, stored procedures, fine-grained security and high-availability features, and it runs on Windows, Linux and containers. In the cloud, Azure SQL Database offers a managed version.",
      "SQL Server fits naturally with .NET backends through Entity Framework Core, with Microsoft Entra ID for identity, and with Microsoft's reporting and business intelligence tools. Mobile apps that extend an existing SQL Server-based business system usually reach it through a secure API rather than replacing it.",
    ],
    capabilities: [
      {
        label: "Transactions.",
        text: "Reliable ACID transactions for business records.",
      },
      { label: "T-SQL.", text: "Stored procedures, functions and views." },
      {
        label: "Reporting.",
        text: "Integration with Microsoft reporting and BI tools.",
      },
      {
        label: "Security.",
        text: "Role-based permissions, auditing and encryption options.",
      },
      {
        label: "High availability.",
        text: "Replication and availability groups.",
      },
      {
        label: ".NET integration.",
        text: "First-class support in Entity Framework Core.",
      },
    ],
    useCases:
      "enterprise and line-of-business apps, mobile apps extending ERP or CRM systems, reporting-heavy applications, and organizations standardized on Microsoft and Azure.",
  },
];

const dbCards: Card[] = databases.map((db) => {
  const page = DATABASE_PAGES[db.key];
  return {
    title: db.name,
    image: {
      src: `${A}/databases-${db.key}-illustration.webp`,
      alt: db.alt,
      width: 960,
      height: 540,
    },
    body: [db.summary],
    bullets: [{ label: "Type:", text: db.kicker }],
    href: page.live ? page.path : db.fallback.href,
    hrefLabel: page.live ? `Explore ${db.name}` : db.fallback.label,
  };
});

const dbSections = databases.map((db, index) => {
  const page = DATABASE_PAGES[db.key];
  const blocks: Block[] = [
    ...db.body.map((text, i) => ({ type: "p" as const, text, lead: i === 0 })),
    { type: "list", columns: 2, items: db.capabilities },
    {
      type: "p",
      text: `Suitable use cases include ${db.useCases}`,
    },
    {
      type: "p",
      text: page.live
        ? `Read our [${db.name} guide](${page.path}).`
        : `A dedicated ${db.name} guide is coming soon. Until then, see ${db.fallback.text}.`,
    },
  ];
  if (db.transition) blocks.push({ type: "p", text: db.transition });
  return {
    id: db.key,
    kicker: db.kicker,
    heading: db.heading,
    tone: (index % 2 === 0 ? "white" : "cream") as "white" | "cream",
    blocks,
  };
});

export const databasesLongform: LongformPage = {
  path: "/technologies/databases",
  breadcrumbName: "Databases",
  hero: {
    image: photo(
      "databases-server-room-aisle",
      "Long aisle of metal equipment racks in a server room",
    ),
    cta: {
      primaryLabel: "Discuss Your App Project",
      secondaryLabel: "Explore Database Technologies",
      secondaryHref: "#database-technologies",
    },
    trust: [
      "NDA before you share details",
      "Reply within 24 hours",
      "You own the code",
    ],
  },
  sections: [
    {
      id: "role-of-databases",
      kicker: "Why it matters",
      heading: "The Role of Databases in Mobile App Development",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "A database stores, organizes and retrieves the data an app depends on: accounts, orders, messages, bookings, health records, inventory. The phone shows the data, but the database is where it lives, stays consistent and is shared between users and devices.",
        },
        {
          type: "p",
          text: "Most mobile apps never connect to the main database directly. The app calls a backend API over HTTPS; the backend checks who the user is, applies business rules and then reads or writes the database. Managed platforms such as Firestore are the exception, and they rely on security rules instead of a custom API layer.",
        },
        {
          type: "p",
          text: "The database you choose shapes:",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Performance.",
              text: "How quickly screens load and searches return.",
            },
            {
              label: "Data relationships.",
              text: "How users, orders, products and payments connect.",
            },
            {
              label: "Scalability.",
              text: "How the system handles more users and data.",
            },
            {
              label: "Security and access control.",
              text: "Who can read or change each record.",
            },
            {
              label: "Real-time features.",
              text: "Whether updates reach other users instantly.",
            },
            {
              label: "Offline access.",
              text: "Whether the app keeps working without a connection.",
            },
            {
              label: "Reliability and backups.",
              text: "How data is protected and restored.",
            },
            {
              label: "Backend architecture.",
              text: "Which frameworks, APIs and hosting fit.",
            },
            {
              label: "Long-term maintenance.",
              text: "How easily the data model can evolve.",
            },
          ],
        },
        {
          type: "p",
          text: "Because data models are expensive to migrate once an app has users, we plan the database alongside the first version of the product, not after it.",
        },
      ],
    },
    {
      id: "sql-vs-nosql",
      kicker: "SQL and NoSQL",
      heading: "Understanding SQL and NoSQL Databases",
      tone: "cream",
      blocks: [
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "Relational (SQL) databases",
              body: [
                "Data is organized in structured tables with defined columns. Relationships between tables are enforced with keys and constraints, data is queried with SQL, and transactions keep multi-step changes all-or-nothing.",
              ],
              bullets: [
                {
                  label: "Structure:",
                  text: "tables, rows and a defined schema",
                },
                {
                  label: "Strengths:",
                  text: "relationships, constraints, transactions, complex queries",
                },
                {
                  label: "Best for:",
                  text: "structured business data such as orders, payments, bookings and accounts",
                },
                {
                  label: "Examples:",
                  text: "PostgreSQL, MySQL, Microsoft SQL Server",
                },
              ],
            },
            {
              title: "NoSQL databases",
              body: [
                "A family of databases with non-tabular models: document stores keep JSON-like records, key-value stores map keys to values, and others use wide-column or graph models. Structures can be flexible, and they often scale horizontally with different access patterns.",
              ],
              bullets: [
                {
                  label: "Structure:",
                  text: "documents, key-value pairs, wide columns or graphs",
                },
                {
                  label: "Strengths:",
                  text: "flexible fields, nested data, specific access patterns, scale-out",
                },
                {
                  label: "Best for:",
                  text: "content, feeds, real-time sync, caching and fast-changing data",
                },
                {
                  label: "Examples:",
                  text: "MongoDB, Firebase Firestore, Redis",
                },
              ],
            },
          ],
        },
        {
          type: "table",
          caption: "SQL and NoSQL at a glance",
          columns: ["", "Relational (SQL)", "NoSQL"],
          rows: [
            [
              "Data model",
              "Tables with fixed columns",
              "Documents, key-value, wide-column or graph",
            ],
            [
              "Schema",
              "Defined up front, changed through migrations",
              "Flexible, often enforced in application code",
            ],
            [
              "Relationships",
              "Joins and foreign keys",
              "Embedding, references or duplication",
            ],
            [
              "Transactions",
              "Core feature",
              "Varies by database; many now support them",
            ],
            [
              "Query language",
              "SQL",
              "Database-specific APIs and query languages",
            ],
            [
              "Scaling pattern",
              "Usually vertical plus read replicas",
              "Often designed for horizontal scaling",
            ],
          ],
        },
        {
          type: "p",
          text: "SQL and NoSQL are not rivals in every project. Many production apps use both: a relational database for orders and accounts, a document store or Firestore for real-time features, and Redis for caching. The right choice follows the data, not the trend.",
        },
      ],
    },
    {
      id: "database-technologies",
      kicker: "Six technologies",
      heading: "Database Technologies We Work With",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "Each of these database solutions for mobile applications has a clear role. The sections below explain what each one does well, where it fits and where another option may be better.",
        },
        { type: "cards", columns: 3, items: dbCards },
      ],
    },
    ...dbSections,
    {
      id: "choosing-a-database",
      kicker: "Decision guide",
      heading: "Choosing the Right Database for a Mobile Application",
      tone: "white",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "There is no single best mobile app database. We weigh these factors before recommending one, or a combination:",
        },
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Data structure and relationships.",
              text: "Highly connected records favor relational models.",
            },
            {
              label: "Transaction requirements.",
              text: "Money, stock and bookings need reliable transactions.",
            },
            {
              label: "Query patterns.",
              text: "Ad-hoc reporting versus a few predictable reads.",
            },
            {
              label: "Expected traffic and growth.",
              text: "Read-heavy, write-heavy or spiky workloads.",
            },
            {
              label: "Real-time synchronization.",
              text: "Live updates across users and devices.",
            },
            {
              label: "Offline functionality.",
              text: "Local storage and conflict handling on the device.",
            },
            {
              label: "Hosting and infrastructure.",
              text: "Managed services on your chosen cloud.",
            },
            {
              label: "Security and compliance.",
              text: "Access control, audit and data-residency needs.",
            },
            {
              label: "Team expertise.",
              text: "What your developers can operate confidently.",
            },
            {
              label: "Long-term operational costs.",
              text: "Hosting, licensing, scaling and maintenance.",
            },
          ],
        },
        {
          type: "table",
          caption:
            "Common starting points by app type (requirements decide the final choice)",
          columns: [
            "App type",
            "Typical data needs",
            "Common database approach",
          ],
          rows: [
            [
              "E-commerce",
              "Catalog, carts, orders, payments, inventory",
              "PostgreSQL or MySQL, with Redis for caching and sessions",
            ],
            [
              "Healthcare",
              "Patient records, appointments, access logs",
              "A relational database with strict access control and auditing",
            ],
            [
              "Banking and finance",
              "Accounts, transactions, ledgers",
              "A relational database with strong transactions, often PostgreSQL or SQL Server",
            ],
            [
              "Booking and appointments",
              "Availability, reservations, no double booking",
              "A relational database with transactions; Redis for short holds",
            ],
            [
              "Social networking",
              "Profiles, posts, feeds, messages",
              "A document database or Firestore for feeds and chat, plus a relational store for core data",
            ],
            [
              "On-demand delivery",
              "Orders, live location, driver status",
              "A relational database for orders and a real-time store such as Firestore or Redis for tracking",
            ],
            [
              "Enterprise business apps",
              "Existing ERP, CRM and reporting systems",
              "Often SQL Server or the existing system, reached through secure APIs",
            ],
          ],
        },
        {
          type: "p",
          text: "See how these choices play out in [healthcare app development](/industries/healthcare-app-development), [fintech app development](/industries/fintech-app-development), [banking app development](/industries/banking-app-development), [e-commerce app development](/industries/ecommerce-app-development) and [logistics app development](/industries/logistics-app-development).",
        },
        {
          type: "cta",
          text: "Not sure which database fits your app? Share your requirements and we will recommend an approach with its trade-offs.",
          primaryLabel: "Discuss Your App Project",
          secondaryLabel: "Explore Our Mobile App Development Services",
          secondaryHref: DEV,
        },
      ],
    },
    {
      id: "database-architecture",
      kicker: "Architecture",
      heading: "Database Architecture for Mobile Applications",
      tone: "dark",
      aside: photo(
        "databases-phone-in-hands",
        "Person typing on a smartphone held in both hands",
      ),
      blocks: [
        {
          type: "image",
          photo: {
            src: `${A}/databases-architecture-diagram.webp`,
            alt: "Diagram of mobile app database architecture: the mobile app calls a backend API over HTTPS; the API handles authentication and authorization and connects to a Redis cache, a primary SQL or NoSQL database and file storage, all running on cloud infrastructure; Firestore is shown as a direct SDK path protected by security rules",
            width: 1600,
            height: 900,
          },
          caption:
            "A typical setup: the app talks to an API, and only the backend talks to the database.",
        },
        {
          type: "list",
          columns: 1,
          items: [
            {
              label: "Mobile frontend.",
              text: "Displays data, caches some of it locally and sends requests.",
            },
            {
              label: "Backend or API layer.",
              text: "Validates input, applies business rules and queries the database.",
            },
            {
              label: "Authentication and authorization.",
              text: "Confirms who the user is and what they may access.",
            },
            {
              label: "Database server.",
              text: "The source of truth, reachable only from trusted services.",
            },
            {
              label: "Caching layer.",
              text: "Redis or similar to serve frequent reads quickly.",
            },
            {
              label: "File and media storage.",
              text: "Images and documents in object storage, with references in the database.",
            },
            {
              label: "Cloud infrastructure.",
              text: "Managed hosting, networking, backups and monitoring.",
            },
          ],
        },
        {
          type: "p",
          text: `Database credentials should never ship inside a mobile app: anything in an app binary can be extracted. Production apps should reach data through an authenticated API or, with Firestore, through carefully tested security rules. We build this layer through [API development](${API}) and [mobile backend development](${BACKEND}), and host it on [cloud infrastructure](/technologies/cloud-infrastructure).`,
        },
      ],
    },
    {
      id: "security-reliability-performance",
      kicker: "Operations",
      heading: "Database Security, Reliability and Performance",
      tone: "cream",
      aside: photo(
        "databases-code-on-screen",
        "Close-up of a screen showing lines of application code",
      ),
      blocks: [
        {
          type: "list",
          columns: 2,
          items: [
            {
              label: "Authentication and authorization.",
              text: "Every request tied to a verified user and permission.",
            },
            {
              label: "Role-based access control.",
              text: "Separate database roles for apps, admins and reporting.",
            },
            {
              label: "Encryption.",
              text: "TLS in transit and encryption at rest where supported.",
            },
            {
              label: "Secure API communication.",
              text: "HTTPS, input validation and parameterized queries.",
            },
            {
              label: "Indexing.",
              text: "Indexes that match real query patterns.",
            },
            {
              label: "Query optimization.",
              text: "Execution plans reviewed and slow queries fixed.",
            },
            {
              label: "Connection pooling.",
              text: "Reused connections so traffic spikes do not exhaust the database.",
            },
            {
              label: "Backup and recovery.",
              text: "Automated backups, point-in-time recovery and tested restores.",
            },
            {
              label: "Monitoring.",
              text: "Alerts on slow queries, storage, errors and replication.",
            },
            {
              label: "Database migrations.",
              text: "Versioned, reversible schema changes in the release pipeline.",
            },
            {
              label: "Data retention and privacy.",
              text: "Keep only what you need and delete it on schedule.",
            },
          ],
        },
        {
          type: "p",
          text: "No database makes an app compliant with HIPAA, PCI DSS or any other regulation on its own. Compliance depends on how the whole system is designed, configured, documented and operated, and it should be reviewed with your compliance and legal advisors.",
        },
      ],
    },
    {
      id: "process",
      kicker: "Process",
      heading: "Our Database Integration and Development Process",
      tone: "white",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Understand application requirements",
              body: "Features, users, data types and growth expectations.",
              output: "Data requirements",
            },
            {
              title: "Analyze relationships and access patterns",
              body: "How records connect and how the app reads and writes them.",
              output: "Access-pattern map",
            },
            {
              title: "Select an appropriate database",
              body: "Compare options against requirements, team skills and costs.",
              output: "Database recommendation",
            },
            {
              title: "Design the schema or document structure",
              body: "Tables, keys and constraints, or collections and documents.",
              output: "Data model",
            },
            {
              title: "Implement secure backend integration",
              body: "APIs, authentication, access rules and validation.",
              output: "Working data layer",
            },
            {
              title: "Optimize queries and indexes",
              body: "Indexes and queries tuned to real usage.",
              output: "Efficient queries",
            },
            {
              title: "Test performance and reliability",
              body: "Load tests, failure scenarios and data integrity checks.",
              output: "Test results",
            },
            {
              title: "Configure backups and monitoring",
              body: "Automated backups, restore tests and alerts.",
              output: "Recovery and monitoring setup",
            },
            {
              title: "Support scaling and maintenance",
              body: "Migrations, upgrades and capacity planning as the app grows.",
              output: "Maintained database",
            },
          ],
        },
      ],
    },
    {
      id: "why-clickmasters",
      kicker: "Why ClickMasters",
      heading: "Why Choose ClickMasters Mobile Development Company?",
      tone: "cream",
      blocks: [
        {
          type: "p",
          lead: true,
          text: "A well-designed data layer keeps an app fast, secure and easy to change. We design the database together with the app and backend, so the whole system fits your business requirements.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              title: "Requirements first",
              body: [
                "The database is chosen from your data and users, not from habit.",
              ],
            },
            {
              title: "Security-conscious architecture",
              body: [
                "Credentials stay on the server, and access is limited by role.",
              ],
            },
            {
              title: "Maintainable data models",
              body: [
                "Clear schemas and versioned migrations that later teams can follow.",
              ],
            },
            {
              title: "Performance by design",
              body: [
                "Indexes, caching and query reviews built in from the start.",
              ],
            },
            {
              title: "Full-stack delivery",
              body: ["App, API, database and cloud built by one team."],
              link: `See [mobile app development](${DEV}).`,
            },
            {
              title: "Ongoing support",
              body: ["Monitoring, upgrades and scaling after launch."],
              link: "See [app maintenance](/services/app-lifecycle/app-maintenance).",
            },
          ],
        },
        {
          type: "p",
          text: "Every project starts with an NDA, a reply within 24 hours, and full ownership of your code. [Explore our technology stack](/technologies), including [backend technologies](/technologies/backend-technologies), [programming languages](/technologies/programming-languages), [mobile frameworks](/technologies/mobile-frameworks) and [frontend technologies](/technologies/frontend-technologies).",
        },
      ],
    },
  ],
  faqHeading: "Database Technology FAQs",
  faqs: [
    {
      q: "What is the best database for mobile app development?",
      a: "There is no single best database. PostgreSQL or MySQL suit structured, transactional data; Firestore suits real-time and offline-first apps; MongoDB suits flexible document data; and Redis adds fast caching. The right answer depends on your data, features and team.",
    },
    {
      q: "What is the difference between SQL and NoSQL databases?",
      a: "SQL databases store data in tables with a defined schema, relationships and SQL queries. NoSQL databases use other models, such as documents or key-value pairs, with more flexible structures and different scaling patterns.",
    },
    {
      q: "Which database is suitable for an e-commerce mobile application?",
      a: "Most e-commerce apps use a relational database such as PostgreSQL or MySQL for products, orders, payments and inventory, because those need transactions. Redis is often added for caching and carts, and a search engine for product search.",
    },
    {
      q: "Is PostgreSQL suitable for mobile app backends?",
      a: "Yes. PostgreSQL is a strong choice for mobile backends with structured data, transactions and complex queries. The app reaches it through a backend API, never directly.",
    },
    {
      q: "What is the difference between MongoDB and PostgreSQL?",
      a: "PostgreSQL is relational, with tables, joins, constraints and SQL. MongoDB stores flexible JSON-like documents. PostgreSQL suits highly related data; MongoDB suits data read as whole objects whose structure varies. PostgreSQL's JSONB also covers some flexible-data needs.",
    },
    {
      q: "Is Firebase Firestore a good choice for mobile applications?",
      a: "Often, yes, especially for real-time features, offline support and fast delivery without managing servers. It needs well-tested security rules, and apps with complex relational queries or heavy reporting may need a relational database as well.",
    },
    {
      q: "What is Redis used for in application development?",
      a: "Redis is an in-memory data store used for caching, sessions, queues, rate limiting, leaderboards and other fast, short-lived data. It usually works alongside a primary database rather than replacing one.",
    },
    {
      q: "Can a mobile application use more than one database?",
      a: "Yes. Many apps combine a relational database for core records, Redis for caching and a real-time store such as Firestore for live features. Each added database adds operational work, so we add one only when it solves a real need.",
    },
    {
      q: "How can database performance be improved?",
      a: "Add indexes that match real queries, optimize slow queries, use connection pooling, cache frequent reads, paginate large results, archive old data and scale with read replicas or larger instances when needed.",
    },
    {
      q: "How do you choose a scalable database architecture?",
      a: "Start from access patterns and growth estimates, choose a managed database that fits them, keep the app behind an API, add caching and read replicas as traffic grows, and monitor before scaling further. [Talk to our team](/contact) about your plans.",
    },
  ],
  finalCta: {
    primaryLabel: "Request a Consultation",
    heading: "Build Your App on the Right Database",
    body: "Tell us about your app, your data and your growth plans. We will recommend a database approach, explain the trade-offs and outline how it connects to your backend, cloud and mobile apps.",
    points: [
      "Share your project under NDA",
      "Get a database recommendation with trade-offs",
      "Hear back within 24 hours",
    ],
    secondaryLabel: "Talk to Our Development Team",
    secondaryHref: "/contact",
  },
  schema: {
    name: "Database Technologies for Mobile App Development",
    serviceType: "Database development and integration",
    description:
      "An overview of database technologies for mobile app development (PostgreSQL, MySQL, MongoDB, Firebase Firestore, Redis and Microsoft SQL Server) and how ClickMasters selects, designs and integrates databases for mobile applications.",
    image: `${A}/databases-server-room-aisle.webp`,
    parent: { name: "Technology Stack", path: "/technologies" },
  },
};

checkLongformLinks(databasesLongform);
