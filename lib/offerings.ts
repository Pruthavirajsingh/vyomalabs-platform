// Scope comes from sections 6–8 of the supplied organisation brief (pp. 32–36).
// These are project capabilities, kept separate from the named product family.
// No website addresses from the internal PDF are used.
export const OFFERING_GROUPS = [
  "AI & Machine Learning",
  "Software Engineering",
  "Data & Automation",
] as const;

export const OFFERINGS = [
  {
    slug: "custom-ai",
    name: "Custom AI development",
    group: "AI & Machine Learning",
    description: "Build AI around a defined operational requirement.",
    scope: [
      "Custom AI applications",
      "Domain-specific AI products",
      "AI prototypes and MVPs",
    ],
    source: {
      section: "7.1",
      page: 34,
    },
  },
  {
    slug: "assistants-agents",
    name: "AI assistants & agents",
    group: "AI & Machine Learning",
    description:
      "Connect conversational assistance with the tasks your teams need to complete.",
    scope: [
      "Internal knowledge assistants",
      "Document-grounded assistants",
      "Multi-step agent workflows",
    ],
    source: {
      section: "7.2",
      page: 34,
    },
  },
  {
    slug: "knowledge-systems",
    name: "Retrieval & knowledge systems",
    group: "AI & Machine Learning",
    description:
      "Make organisational information easier to search and use in context.",
    scope: [
      "Retrieval-augmented generation",
      "Semantic and document search",
      "Enterprise knowledge bases",
    ],
    source: {
      section: "7.3",
      page: 34,
    },
  },
  {
    slug: "document-intelligence",
    name: "Document intelligence",
    group: "AI & Machine Learning",
    description:
      "Extract usable information from documents and build the workflows around it.",
    scope: [
      "OCR and document digitisation",
      "Classification and information extraction",
      "Multilingual document processing",
    ],
    source: {
      section: "7.4",
      page: 34,
    },
  },
  {
    slug: "ai-automation",
    name: "AI workflow automation",
    group: "AI & Machine Learning",
    description: "Apply AI to repeatable information and business processes.",
    scope: [
      "Intelligent reporting",
      "AI-assisted information processing",
      "Administrative and communication workflows",
    ],
    source: {
      section: "7.5",
      page: 35,
    },
  },
  {
    slug: "multilingual-ai",
    name: "Multilingual & Indic AI",
    group: "AI & Machine Learning",
    description:
      "Develop language-aware applications for the audiences you serve.",
    scope: [
      "Indic language processing",
      "Multilingual search and assistants",
      "Translation workflow integrations",
    ],
    source: {
      section: "7.6",
      page: 35,
    },
  },
  {
    slug: "model-integration",
    name: "AI research & model integration",
    group: "AI & Machine Learning",
    description:
      "Evaluate and integrate models around the demands of an application.",
    scope: [
      "Open-source model deployment",
      "Domain-specific model adaptation",
      "Model evaluation and system testing",
    ],
    source: {
      section: "7.7",
      page: 35,
    },
  },
  {
    slug: "websites",
    name: "Website development",
    group: "Software Engineering",
    description:
      "Design and develop websites around their audience and purpose.",
    scope: [
      "Corporate and institutional websites",
      "Content platforms and microsites",
      "Website redesign and maintenance",
    ],
    source: {
      section: "6.1",
      page: 32,
    },
  },
  {
    slug: "web-applications",
    name: "Web application development",
    group: "Software Engineering",
    description:
      "Build web applications for customers, teams, and institutional operations.",
    scope: [
      "Custom web and SaaS applications",
      "Customer and administrative portals",
      "Content management systems",
    ],
    source: {
      section: "6.2",
      page: 32,
    },
  },
  {
    slug: "custom-software",
    name: "Custom software development",
    group: "Software Engineering",
    description:
      "Translate specific business requirements into software that supports the work.",
    scope: [
      "Business applications and dashboards",
      "Internal management systems",
      "Software prototypes and MVPs",
    ],
    source: {
      section: "6.3",
      page: 33,
    },
  },
  {
    slug: "enterprise-systems",
    name: "Business & enterprise systems",
    group: "Software Engineering",
    description: "Bring business processes into structured digital systems.",
    scope: [
      "CRM and employee management systems",
      "Document and workflow management",
      "Project and administrative systems",
    ],
    source: {
      section: "6.4",
      page: 33,
    },
  },
  {
    slug: "api-integrations",
    name: "APIs & integrations",
    group: "Software Engineering",
    description:
      "Connect the applications, data, and services your operations depend on.",
    scope: [
      "Custom API development",
      "Third-party and database integrations",
      "Data synchronisation and interoperability",
    ],
    source: {
      section: "6.5",
      page: 33,
    },
  },
  {
    slug: "product-engineering",
    name: "Product engineering & consulting",
    group: "Software Engineering",
    description:
      "Develop the technical foundation and delivery plan for a digital product.",
    scope: [
      "Requirements and technical architecture",
      "Prototyping and feasibility assessment",
      "Testing, deployment, and maintenance",
    ],
    source: {
      section: "6.6",
      page: 33,
    },
  },
  {
    slug: "data-ingestion",
    name: "Data ingestion & collection",
    group: "Data & Automation",
    description:
      "Bring distributed sources into a defined information collection process.",
    scope: [
      "Web and structured data collection",
      "API, RSS, and feed ingestion",
      "Multi-source aggregation and monitoring",
    ],
    source: {
      section: "8.1",
      page: 35,
    },
  },
  {
    slug: "data-processing",
    name: "Data processing & management",
    group: "Data & Automation",
    description:
      "Prepare data for reliable use across applications and analytical work.",
    scope: [
      "Data cleaning and transformation",
      "Database development and integration",
      "Structuring, enrichment, and quality management",
    ],
    source: {
      section: "8.2",
      page: 36,
    },
  },
  {
    slug: "analytics",
    name: "Analytics & visualisation",
    group: "Data & Automation",
    description:
      "Translate information into analytical views that support interpretation.",
    scope: [
      "Business intelligence dashboards",
      "Interactive data visualisation",
      "Analytical reporting and performance monitoring",
    ],
    source: {
      section: "8.3",
      page: 36,
    },
  },
  {
    slug: "geospatial",
    name: "Geospatial & mapping",
    group: "Data & Automation",
    description:
      "Place information in geographic context through maps and spatial analysis.",
    scope: [
      "Interactive maps and geospatial dashboards",
      "Location-based information systems",
      "Regional analysis and spatial integration",
    ],
    source: {
      section: "8.4",
      page: 36,
    },
  },
  {
    slug: "process-automation",
    name: "Workflow & process automation",
    group: "Data & Automation",
    description:
      "Connect recurring tasks and operational steps into repeatable digital workflows.",
    scope: [
      "Business and internal process automation",
      "Approval and reporting workflows",
      "Notifications and cross-platform integrations",
    ],
    source: {
      section: "8.5",
      page: 36,
    },
  },
] as const;

export function getOffering(slug: string) {
  return OFFERINGS.find((offering) => offering.slug === slug);
}
