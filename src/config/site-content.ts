export type ServiceIconName =
  | "BrainCircuit"
  | "Globe"
  | "Smartphone"
  | "Layers"
  | "Cloud"
  | "TrendingUp"
  | "Palette"
  | "Building2"
  | "Workflow";

export interface ServiceItem {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: string;
  iconName: ServiceIconName;
  deliverables: string[];
  capabilities: string[];
  idealFor: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  highlight: string;
  span: "wide" | "standard";
  accentType: "innovation" | "scale" | "security" | "customer" | "engineering" | "value";
}

export interface IndustryItem {
  id: string;
  name: string;
  summary: string;
  challenges: string[];
  solutions: string[];
  recommendedServices: string[];
}

export interface TechnologyGroup {
  id: string;
  label: string;
  description: string;
  items: Array<{ name: string; role: string }>;
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface VerifiedProject {
  slug: string;
  title: string;
  clientName: string;
  industry: string;
  year: string;
  summary: string;
  outcomes: string[];
  stack: string[];
  serviceSlug: string;
  liveUrl?: string;
}

export interface SolutionBlueprint {
  slug: string;
  title: string;
  category: "AI & Automation" | "SaaS Platforms" | "Cloud & Commerce" | "Enterprise Systems";
  sector: string;
  summary: string;
  architectureOverview: string;
  coreCapabilities: string[];
  stack: string[];
  serviceSlug: string;
}

export interface VerifiedTestimonial {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  companyName: string;
}

export interface VerifiedRecognition {
  id: string;
  title: string;
  issuer: string;
  year: string;
  verificationUrl?: string;
}

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  employmentType: "Full-Time" | "Contract" | "Remote";
  summary: string;
  requirements: string[];
}

export interface InsightArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedLabel: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: Array<{
    heading: string;
    paragraphs: string[];
  }>;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "artificial-intelligence-automation",
    title: "Artificial Intelligence & Automation",
    shortDescription:
      "Production AI agents, intelligent document workflows, and predictive automation engineered to eliminate operational friction.",
    fullDescription:
      "We design and deploy pragmatic AI systems—from LLM-powered knowledge assistants and retrieval pipelines to automated multi-step operational workflows—with strict guardrails, observability, and human-in-the-loop controls.",
    category: "Intelligence",
    iconName: "BrainCircuit",
    deliverables: [
      "Custom AI Copilot & RAG Knowledge Architectures",
      "Automated Document & Workflow Pipelines",
      "Predictive Analytics & Forecasting Models",
      "Model Evaluation, Guardrails & Cost Governance",
    ],
    capabilities: [
      "Tool-Calling Agents",
      "Vector Search",
      "API Orchestration",
      "Audit Logging",
    ],
    idealFor: "Operations-heavy organizations seeking measurable efficiency without sacrificing accuracy.",
  },
  {
    slug: "website-development",
    title: "Website Development",
    shortDescription:
      "High-converting corporate websites and editorial web platforms engineered for speed, search visibility, and global credibility.",
    fullDescription:
      "Every Infinity Rise web platform combines precision frontend engineering, Core Web Vitals optimization, semantic accessibility, and clean CMS or code-driven content workflows.",
    category: "Web Engineering",
    iconName: "Globe",
    deliverables: [
      "Next.js App Router Corporate & Brand Platforms",
      "Technical SEO, Structured Data & Open Graph Systems",
      "Headless CMS & Multi-Region Localization",
      "Accessible Interactive Experiences & 3D WebGL Visuals",
    ],
    capabilities: [
      "Core Web Vitals",
      "TypeScript",
      "WCAG Accessibility",
      "Edge Caching",
    ],
    idealFor: "Growth-focused brands and technology leaders demanding an unmistakable digital presence.",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortDescription:
      "Fluid iOS and Android applications built for resilient offline sync, biometric security, and consumer-grade polish.",
    fullDescription:
      "We architect cross-platform and native mobile experiences with responsive 60fps interfaces, secure authentication flows, push orchestration, and clean API integrations.",
    category: "Mobility",
    iconName: "Smartphone",
    deliverables: [
      "Cross-Platform iOS & Android Applications",
      "Secure Authentication & Biometric Session Flows",
      "Offline-First State Sync & Real-Time Telemetry",
      "App Store & Play Store Release Readiness",
    ],
    capabilities: [
      "React Native",
      "Native Bridges",
      "Push Notifications",
      "Secure Storage",
    ],
    idealFor: "Companies launching customer apps, field operations tools, or mobile-first SaaS companions.",
  },
  {
    slug: "saas-product-development",
    title: "SaaS Product Development",
    shortDescription:
      "End-to-end multi-tenant SaaS platforms featuring role-based access, subscription billing, and modular product architecture.",
    fullDescription:
      "From initial MVP architecture to enterprise multi-tenant scaling, we engineer SaaS products with strict tenant isolation, metering, audit trails, and clean developer ergonomics.",
    category: "Product",
    iconName: "Layers",
    deliverables: [
      "Multi-Tenant Data Isolation & RBAC Authorization",
      "Subscription Billing, Usage Metering & Customer Portals",
      "Interactive Dashboards & Real-Time Collaboration",
      "Automated CI/CD & Zero-Downtime Schema Migrations",
    ],
    capabilities: [
      "Multi-Tenancy",
      "Billing Webhooks",
      "PostgreSQL RLS",
      "API Design",
    ],
    idealFor: "Founders and product leaders turning ambitious software concepts into recurring-revenue platforms.",
  },
  {
    slug: "cloud-solutions",
    title: "Cloud Solutions",
    shortDescription:
      "Resilient cloud infrastructure, container orchestration, and observability architectures built for reliability and cost clarity.",
    fullDescription:
      "We modernize cloud footprints across AWS, GCP, Azure, and edge platforms using Infrastructure as Code, automated failover, least-privilege IAM, and continuous telemetry.",
    category: "Infrastructure",
    iconName: "Cloud",
    deliverables: [
      "Cloud Architecture Modernization & Migration",
      "Infrastructure as Code & Automated CI/CD Pipelines",
      "High-Availability Database & Edge Network Design",
      "Zero-Trust IAM, Secrets Management & Observability",
    ],
    capabilities: [
      "Serverless & Containers",
      "Terraform",
      "Distributed Tracing",
      "FinOps Tuning",
    ],
    idealFor: "Engineering teams eliminating single points of failure and unpredictable cloud spend.",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    shortDescription:
      "Data-grounded growth architecture combining technical SEO, conversion optimization, and precision acquisition analytics.",
    fullDescription:
      "We align brand positioning, technical search architecture, landing experience experimentation, and clean attribution tracking so growth investments compound predictably.",
    category: "Growth",
    iconName: "TrendingUp",
    deliverables: [
      "Technical SEO & Search Intent Architecture",
      "Conversion Rate Optimization & Landing Funnels",
      "First-Party Analytics & Attribution Dashboards",
      "Content Strategy & B2B Demand Generation Systems",
    ],
    capabilities: [
      "Schema & SEO",
      "Funnel Telemetry",
      "A/B Experimentation",
      "Growth Strategy",
    ],
    idealFor: "Businesses connecting premium product engineering with measurable market visibility.",
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortDescription:
      "Luxury digital product interfaces, scalable design systems, and research-backed user journeys built for clarity.",
    fullDescription:
      "Our design architecture balances visual sophistication with effortless usability—producing tokenized Figma design systems, interactive prototypes, and accessible component libraries.",
    category: "Design",
    iconName: "Palette",
    deliverables: [
      "UX Discovery, Information Architecture & User Flows",
      "Tokenized Design Systems & Component Libraries",
      "High-Fidelity Interactive Prototypes",
      "Usability Audits & Accessibility Remediation",
    ],
    capabilities: [
      "Design Tokens",
      "Interactive Prototyping",
      "Motion Choreography",
      "WCAG AA/AAA",
    ],
    idealFor: "Product organizations elevating complex workflows into intuitive, category-defining experiences.",
  },
  {
    slug: "enterprise-software-solutions",
    title: "Enterprise Software Solutions",
    shortDescription:
      "Mission-critical internal platforms, ERP/CRM integrations, and high-throughput APIs built for complex operational governance.",
    fullDescription:
      "We engineer custom enterprise software that unifies fragmented legacy databases, enforces compliance controls, and scales cleanly across departments and regions.",
    category: "Enterprise",
    iconName: "Building2",
    deliverables: [
      "Custom Operations Portals & Workflow Engines",
      "Legacy System Modernization & API Gateways",
      "Enterprise SSO (SAML/OIDC) & Fine-Grained Audit Logs",
      "High-Integrity Data Pipelines & Reporting Hubs",
    ],
    capabilities: [
      "SSO & Governance",
      "Event-Driven APIs",
      "Data Integrity",
      "Modular Monolith / Microservices",
    ],
    idealFor: "Established enterprises replacing brittle spreadsheets and disconnected legacy tools.",
  },
  {
    slug: "business-digital-transformation",
    title: "Business Digital Transformation",
    shortDescription:
      "Strategic technology roadmaps, process re-architecture, and phased modernization that align engineering with business outcomes.",
    fullDescription:
      "We partner with leadership teams to audit existing workflows, identify high-leverage automation opportunities, and execute disciplined modernization without operational disruption.",
    category: "Strategy",
    iconName: "Workflow",
    deliverables: [
      "Technology & Architecture Maturity Assessments",
      "Phased Modernization & Build-vs-Buy Roadmaps",
      "Cross-System Process Automation & Integration",
      "Team Enablement, Documentation & Governance Playbooks",
    ],
    capabilities: [
      "Systems Audits",
      "Roadmap Strategy",
      "Change Enablement",
      "Executive Alignment",
    ],
    idealFor: "Leadership teams ready to modernize core operations for sustained competitive agility.",
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: "innovation-driven",
    title: "Innovation-Driven Approach",
    description:
      "We pair forward-looking AI, spatial web interfaces, and modern distributed architectures with disciplined engineering judgment—adopting what creates real leverage.",
    highlight: "Applied R&D + Practical Delivery",
    span: "wide",
    accentType: "innovation",
  },
  {
    id: "scalable-technology",
    title: "Scalable Technology",
    description:
      "Systems architected from day one for horizontal growth, clean database indexing, and predictable performance under load.",
    highlight: "Built to Expand Seamlessly",
    span: "standard",
    accentType: "scale",
  },
  {
    id: "security-first",
    title: "Security-First Development",
    description:
      "Strict server-side validation, least-privilege access, encrypted transport, CSP hardening, and secure dependency hygiene built into every sprint.",
    highlight: "Zero-Trust Mindset",
    span: "standard",
    accentType: "security",
  },
  {
    id: "customer-centric",
    title: "Customer-Centric Solutions",
    description:
      "Every architectural choice traces back to user clarity, stakeholder visibility, and measurable operational friction removed for your customers and teams.",
    highlight: "Human-Centered Precision",
    span: "standard",
    accentType: "customer",
  },
  {
    id: "modern-engineering",
    title: "Modern Engineering",
    description:
      "End-to-end TypeScript, automated testing, reproducible infrastructure, and clean modular codebases your internal teams can confidently own.",
    highlight: "Maintainable by Design",
    span: "standard",
    accentType: "engineering",
  },
  {
    id: "long-term-value",
    title: "Long-Term Business Value",
    description:
      "We avoid brittle shortcuts and vendor lock-in traps, delivering clean intellectual property and resilient foundations that compound in value over years.",
    highlight: "Sustainable ROI & Ownership",
    span: "wide",
    accentType: "value",
  },
];

export const VISION_MISSION = {
  vision: {
    label: "Our Vision",
    headline: "A world where ambitious organizations operate without technological ceilings.",
    description:
      "To set the global standard for intelligent, human-centric digital engineering—where architecture, design, and automation converge to unlock limitless growth.",
  },
  mission: {
    label: "Our Mission",
    headline: "Architecting resilient software and AI systems that move businesses forward.",
    description:
      "To partner with forward-thinking organizations to design, engineer, and scale high-integrity digital products, cloud platforms, and intelligent workflows with clarity and craft.",
  },
  principles: [
    {
      title: "Clarity Over Complexity",
      detail: "Clean interfaces and transparent architectures outperform bloated feature checklists.",
    },
    {
      title: "Engineering Integrity",
      detail: "Security, accessibility, and maintainability are non-negotiable from commit one.",
    },
    {
      title: "Measured Progress",
      detail: "Iterative milestones, transparent communication, and verifiable delivery outcomes.",
    },
    {
      title: "Built to Outlast",
      detail: "Portable standards and well-documented codebases protect your long-term autonomy.",
    },
  ],
};

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "fintech",
    name: "Financial Services & FinTech",
    summary:
      "High-integrity portals, compliant onboarding workflows, real-time telemetry dashboards, and secure API integrations.",
    challenges: [
      "Strict auditability and multi-layered authorization requirements",
      "Fragmented legacy core systems slowing customer onboarding",
    ],
    solutions: [
      "Role-governed web & mobile client portals with complete audit trails",
      "Automated document verification and risk-triage AI workflows",
    ],
    recommendedServices: ["enterprise-software-solutions", "cloud-solutions", "ui-ux-design"],
  },
  {
    id: "saas-platforms",
    name: "SaaS & Technology Ventures",
    summary:
      "Multi-tenant software products designed for rapid iteration, self-serve adoption, and enterprise readiness.",
    challenges: [
      "Balancing rapid go-to-market speed with multi-tenant isolation",
      "Complex subscription tiers, permissions, and onboarding drop-off",
    ],
    solutions: [
      "Modular TypeScript SaaS foundations with RBAC and billing integration",
      "Frictionless UX flows and interactive product analytics",
    ],
    recommendedServices: ["saas-product-development", "ui-ux-design", "artificial-intelligence-automation"],
  },
  {
    id: "healthcare",
    name: "Healthcare & Life Sciences",
    summary:
      "Privacy-conscious patient engagement platforms, scheduling systems, and structured clinical operations tools.",
    challenges: [
      "Data privacy protection and strict access boundaries across roles",
      "Disconnected appointment, intake, and coordination workflows",
    ],
    solutions: [
      "Encrypted digital intake portals and mobile care companions",
      "Intelligent workflow routing with privacy-first architecture",
    ],
    recommendedServices: ["mobile-app-development", "cloud-solutions", "enterprise-software-solutions"],
  },
  {
    id: "commerce",
    name: "Retail & Digital Commerce",
    summary:
      "High-speed storefronts, omnichannel inventory synchronization, and conversion-focused customer journeys.",
    challenges: [
      "Slow page loads eroding search rankings and checkout conversion",
      "Manual catalog and fulfillment reconciliation across channels",
    ],
    solutions: [
      "Edge-rendered storefronts engineered for sub-second interaction",
      "Automated order, ERP, and growth attribution pipelines",
    ],
    recommendedServices: ["website-development", "digital-marketing", "business-digital-transformation"],
  },
  {
    id: "logistics",
    name: "Logistics & Supply Chain",
    summary:
      "Real-time dispatch visibility, fleet mobile companions, and automated exception handling across distributed operations.",
    challenges: [
      "Lack of unified operational visibility across warehouses and transit",
      "Manual invoice, manifest, and customs document processing",
    ],
    solutions: [
      "Live operational command dashboards and offline-resilient mobile apps",
      "AI-assisted document extraction and exception alerting",
    ],
    recommendedServices: ["artificial-intelligence-automation", "mobile-app-development", "enterprise-software-solutions"],
  },
  {
    id: "education",
    name: "Education & Knowledge Platforms",
    summary:
      "Interactive learning environments, adaptive assessment tools, and scalable content delivery portals.",
    challenges: [
      "Engagement drop-off on cluttered, non-responsive learning portals",
      "Scaling concurrent media and assessment delivery reliably",
    ],
    solutions: [
      "Accessible, intuitive learning interfaces with progress intelligence",
      "Cloud-native delivery with AI-assisted study and curation tools",
    ],
    recommendedServices: ["saas-product-development", "ui-ux-design", "artificial-intelligence-automation"],
  },
];

export const TECHNOLOGIES: TechnologyGroup[] = [
  {
    id: "frontend",
    label: "Frontend & Interactive Web",
    description: "Fast, accessible interfaces and spatial 3D experiences.",
    items: [
      { name: "Next.js (App Router)", role: "Hybrid SSR / Edge Framework" },
      { name: "React 19", role: "Component Architecture" },
      { name: "TypeScript", role: "End-to-End Type Safety" },
      { name: "Tailwind CSS", role: "Tokenized Design System" },
      { name: "Framer Motion", role: "Fluid UI Choreography" },
      { name: "GSAP & Three.js", role: "Scroll & 3D WebGL Visuals" },
    ],
  },
  {
    id: "ai",
    label: "AI & Intelligent Automation",
    description: "Controlled, observable intelligence embedded into real workflows.",
    items: [
      { name: "LLM Agent Orchestration", role: "Multi-Step Tool Workflows" },
      { name: "RAG & Vector Retrieval", role: "Grounded Knowledge Systems" },
      { name: "Structured Extraction", role: "Document & Form Parsing" },
      { name: "Evaluation Pipelines", role: "Accuracy & Guardrail Testing" },
      { name: "Event Webhooks & Queues", role: "Reliable Background Execution" },
    ],
  },
  {
    id: "backend",
    label: "Backend, APIs & Data",
    description: "High-integrity business logic, validation, and relational storage.",
    items: [
      { name: "Node.js & Edge Runtimes", role: "Low-Latency API Services" },
      { name: "PostgreSQL", role: "ACID Relational Core" },
      { name: "Supabase", role: "Auth, RLS & Managed Postgres" },
      { name: "Zod Schema Contracts", role: "Runtime Input Validation" },
      { name: "REST & GraphQL APIs", role: "Clean Service Integration" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile Engineering",
    description: "Cross-platform velocity with native-grade responsiveness.",
    items: [
      { name: "React Native", role: "Unified iOS & Android Codebase" },
      { name: "Expo Application Services", role: "OTA Updates & CI Builds" },
      { name: "Offline Sync Engines", role: "Resilient Local Persistence" },
      { name: "Biometric & OAuth2 Flows", role: "Secure Session Handling" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud, DevOps & Security",
    description: "Automated deployment, telemetry, and defense-in-depth.",
    items: [
      { name: "Vercel & Global Edge", role: "Zero-Config Edge Delivery" },
      { name: "AWS / GCP / Containers", role: "Elastic Cloud Compute" },
      { name: "GitHub Actions CI/CD", role: "Automated Lint, Type & Test Gates" },
      { name: "CSP & Security Headers", role: "Browser-Level Hardening" },
      { name: "OpenTelemetry & Logging", role: "Real-Time Observability" },
    ],
  },
];

export const DEVELOPMENT_PROCESS: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery & Strategic Alignment",
    summary:
      "We map business objectives, technical constraints, user journeys, and compliance boundaries before writing a line of production code.",
    deliverables: ["Architecture Scope", "Success Criteria", "Delivery Roadmap"],
  },
  {
    number: "02",
    title: "Experience & System Architecture",
    summary:
      "Designers and principal engineers co-create tokenized UI prototypes alongside data models, API contracts, and security threat models.",
    deliverables: ["Interactive Prototype", "Data & API Spec", "Security Blueprint"],
  },
  {
    number: "03",
    title: "Iterative Engineering Sprints",
    summary:
      "Transparent two-week build cycles delivering testable staging previews, clean modular code, and continuous stakeholder feedback.",
    deliverables: ["Staging Previews", "Typed Codebase", "Sprint Demos"],
  },
  {
    number: "04",
    title: "Quality, Performance & Security Hardening",
    summary:
      "Comprehensive validation across input sanitization, access control, accessibility compliance, and Core Web Vitals optimization.",
    deliverables: ["Security Audit", "Accessibility Check", "Performance Profiling"],
  },
  {
    number: "05",
    title: "Cloud Launch & Telemetry",
    summary:
      "Zero-downtime deployment pipelines backed by automated monitoring, error tracking, and documented operational runbooks.",
    deliverables: ["Production Release", "Observability Setup", "Runbook Handoff"],
  },
  {
    number: "06",
    title: "Continuous Evolution & Growth",
    summary:
      "Post-launch iteration grounded in real usage analytics, model evaluation, and roadmap expansion as your organization scales.",
    deliverables: ["Growth Iteration", "Feature Expansion", "Ongoing Advisory"],
  },
];

/**
 * VERIFIED PUBLISHED PROJECTS
 * Policy: Never populate with fabricated clients or unverified outcomes.
 * Add verified client case studies here only after written publication approval.
 */
export const PUBLISHED_PROJECTS: VerifiedProject[] = [];

/**
 * REFERENCE SOLUTION ARCHITECTURES
 * Transparent engineering blueprints demonstrating Infinity Rise capabilities
 * across domains without misrepresenting them as third-party client testimonials.
 */
export const SOLUTION_BLUEPRINTS: SolutionBlueprint[] = [
  {
    slug: "autonomous-knowledge-ops-engine",
    title: "Autonomous Knowledge & Document Ops Engine",
    category: "AI & Automation",
    sector: "Cross-Industry Operations",
    summary:
      "A reference AI orchestration architecture for ingesting unstructured enterprise documents, validating extracted entities, and triggering approval workflows.",
    architectureOverview:
      "Combines hybrid vector + relational search with strict citation grounding, deterministic schema validation via Zod, role-scoped retrieval permissions, and human-in-the-loop review queues.",
    coreCapabilities: [
      "Source-grounded retrieval with zero-hallucination citation links",
      "Automated classification and structured JSON extraction",
      "Confidence thresholds routing edge cases to human reviewers",
      "Complete token-cost and audit-log observability",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL pgvector", "Queue Workers", "Audit Telemetry"],
    serviceSlug: "artificial-intelligence-automation",
  },
  {
    slug: "multi-tenant-saas-control-plane",
    title: "Multi-Tenant Enterprise SaaS Control Plane",
    category: "SaaS Platforms",
    sector: "B2B Software Products",
    summary:
      "A production blueprint for B2B SaaS platforms requiring organization workspaces, granular RBAC, metered billing, and audit-ready security.",
    architectureOverview:
      "Enforces tenant isolation at both API middleware and PostgreSQL Row-Level Security layers, paired with idempotent webhook processing and a responsive analytics workspace.",
    coreCapabilities: [
      "Organization-level SSO and fine-grained role permissions",
      "Usage metering and self-serve subscription lifecycle portal",
      "Exportable compliance audit trail for every workspace mutation",
      "Accessible, keyboard-first command palette and data tables",
    ],
    stack: ["Next.js App Router", "PostgreSQL RLS", "Supabase Auth", "Tailwind CSS", "Zod"],
    serviceSlug: "saas-product-development",
  },
  {
    slug: "edge-first-global-web-platform",
    title: "Edge-First Global Digital Flagship & Funnel",
    category: "Cloud & Commerce",
    sector: "High-Growth Brand & Commerce",
    summary:
      "An ultra-fast corporate and conversion architecture merging interactive WebGL brand storytelling with sub-second edge rendering and lead capture.",
    architectureOverview:
      "Separates dynamic lead-capture and personalization endpoints from globally cached static/ISR content shells, maintaining strict Content Security Policy and Lighthouse 95+ targets.",
    coreCapabilities: [
      "Dynamically lazy-loaded 3D WebGL hero with reduced-motion fallback",
      "Rate-limited, schema-validated lead ingestion API",
      "Automated XML sitemap, JSON-LD, and Open Graph generation",
      "Privacy-respecting conversion telemetry",
    ],
    stack: ["Next.js 15", "Three.js", "Framer Motion", "GSAP", "Edge CDN"],
    serviceSlug: "website-development",
  },
  {
    slug: "unified-enterprise-integration-hub",
    title: "Unified Enterprise Integration & Telemetry Hub",
    category: "Enterprise Systems",
    sector: "Enterprise Operations & Logistics",
    summary:
      "A centralized operations portal unifying ERP, CRM, and field mobile telemetry into a single real-time command layer.",
    architectureOverview:
      "Implements an idempotent event ingestion gateway with dead-letter recovery, role-filtered executive dashboards, and offline-resilient mobile synchronization.",
    coreCapabilities: [
      "Resilient bidirectional sync across legacy and modern APIs",
      "Real-time exception alerting and SLA tracking views",
      "Encrypted field-level data handling and automated backups",
      "Modular architecture enabling phased legacy retirement",
    ],
    stack: ["TypeScript", "Node.js", "PostgreSQL", "React Native", "Cloud Telemetry"],
    serviceSlug: "enterprise-software-solutions",
  },
];

/**
 * VERIFIED TESTIMONIALS & RECOGNITION
 * Strictly configurable; UI sections render only when verified records are added.
 */
export const VERIFIED_TESTIMONIALS: VerifiedTestimonial[] = [];
export const VERIFIED_RECOGNITION: VerifiedRecognition[] = [];

/**
 * CONFIGURABLE CAREERS / OPEN POSITIONS
 * Add active roles here when hiring. When empty, the Careers experience invites
 * builders to join the Infinity Rise Talent Network via direct open application.
 */
export const OPEN_POSITIONS: JobOpening[] = [];

export const CAREERS_PILLARS = [
  {
    title: "Engineering Craft Without Bloat",
    description:
      "Work in focused, high-ownership teams where architecture quality, thoughtful UX, and clean execution matter more than endless meetings.",
  },
  {
    title: "Frontier AI & Modern Stack",
    description:
      "Build production systems across Next.js, TypeScript, Three.js, cloud infrastructure, and applied AI orchestration.",
  },
  {
    title: "Global Flexibility & Clarity",
    description:
      "Outcome-driven collaboration designed around deep focus, clear documentation, and sustainable long-term growth.",
  },
];

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    slug: "production-ai-beyond-prototypes",
    title: "Architecting Production AI Systems Beyond Fragile Prototypes",
    category: "AI & Automation",
    readTime: "6 min read",
    publishedLabel: "Engineering Playbook",
    excerpt:
      "Why moving from a prompt demo to an enterprise-grade AI workflow requires deterministic validation, grounded retrieval, and clear fallback paths.",
    keyTakeaways: [
      "Treat LLM outputs as untrusted input—validate structure with strict schemas before downstream execution.",
      "Ground domain responses in permission-scoped retrieval rather than relying on model memory.",
      "Design human-in-the-loop review queues for low-confidence or high-impact decisions.",
    ],
    sections: [
      {
        heading: "The Gap Between Demo and Production",
        paragraphs: [
          "Impressive AI prototypes are easy to assemble in an afternoon, yet many stall before reaching real customers. The reason is rarely model intelligence—it is missing systems engineering around reliability, latency, authorization, and edge-case recovery.",
          "At Infinity Rise, we treat AI capabilities as bounded components inside a larger deterministic architecture. Every workflow begins with clear input contracts, structured output schemas, and measurable evaluation criteria.",
        ],
      },
      {
        heading: "Guardrails, Grounding, and Observability",
        paragraphs: [
          "Permission-aware Retrieval-Augmented Generation ensures users only synthesize insights from documents they are authorized to read. Meanwhile, confidence scoring and automated schema checks prevent malformed responses from corrupting downstream databases.",
          "Equally critical is observability: logging latency, token utilization, fallback rates, and user corrections lets engineering teams continuously refine accuracy and control unit economics.",
        ],
      },
    ],
  },
  {
    slug: "multi-tenant-saas-architecture",
    title: "Designing Multi-Tenant SaaS Foundations That Scale Without Rewrites",
    category: "SaaS Architecture",
    readTime: "7 min read",
    publishedLabel: "Architecture Guide",
    excerpt:
      "How disciplined tenant isolation, clean authorization boundaries, and modular domain design protect velocity from MVP to enterprise scale.",
    keyTakeaways: [
      "Enforce tenant boundaries at both the application context and database row-level security layers.",
      "Decouple billing state, entitlement checks, and core domain logic early.",
      "Favor well-structured modular monoliths until genuine scaling bottlenecks demand service extraction.",
    ],
    sections: [
      {
        heading: "Isolation Is Not an Afterthought",
        paragraphs: [
          "Early SaaS teams often defer multi-tenant hardening in the name of speed, only to face painful re-architectures when enterprise prospects ask for workspace isolation, custom roles, and audit trails.",
          "Embedding organization context into authentication tokens, API middleware, and PostgreSQL Row-Level Security policies takes minimal extra time upfront while eliminating entire classes of cross-tenant data leaks.",
        ],
      },
      {
        heading: "Clean Entitlements and Evolution",
        paragraphs: [
          "Separating feature entitlements from raw payment webhooks keeps billing providers swappable and pricing experiments painless. Combined with strict TypeScript contracts between frontend and API layers, teams ship new capabilities faster without regression fear.",
        ],
      },
    ],
  },
  {
    slug: "performance-and-luxury-web-engineering",
    title: "Balancing Luxury 3D Web Aesthetics With Sub-Second Performance",
    category: "Web Engineering",
    readTime: "5 min read",
    publishedLabel: "Frontend Craft",
    excerpt:
      "Practical patterns for combining Three.js visuals, fluid motion, and strict Core Web Vitals on modern corporate platforms.",
    keyTakeaways: [
      "Lazy-load WebGL canvases asynchronously so primary typography paints immediately.",
      "Clamp device pixel ratios and pause offscreen animation loops via IntersectionObserver.",
      "Respect prefers-reduced-motion across CSS, Framer Motion, GSAP, and 3D renderers.",
    ],
    sections: [
      {
        heading: "Visual Depth Without Layout Delay",
        paragraphs: [
          "Executive brands often assume rich 3D graphics automatically sacrifice speed. When engineered thoughtfully, primary headlines and CTAs render immediately in static HTML/CSS while procedural Three.js geometry initializes non-blockingly.",
          "By synthesizing environment lighting procedurally rather than fetching multi-megabyte HDR textures, initial network payloads stay lean and predictable.",
        ],
      },
      {
        heading: "Motion With Restraint and Accessibility",
        paragraphs: [
          "True luxury feels effortless. Restraining parallax tilt, honoring reduced-motion preferences, and disposing GPU buffers cleanly on navigation keep experiences responsive across flagship desktops and mobile devices alike.",
        ],
      },
    ],
  },
  {
    slug: "security-first-web-delivery-checklist",
    title: "A Security-First Checklist for Modern Customer-Facing Platforms",
    category: "Security & Cloud",
    readTime: "5 min read",
    publishedLabel: "Security Standard",
    excerpt:
      "Essential browser headers, server-side validation, rate limiting, and secret hygiene practices every production launch should enforce.",
    keyTakeaways: [
      "Never trust client-only validation; enforce strict schema parsing and size limits on every API route.",
      "Pair Content Security Policy, HSTS, and frame-ancestors protections at the HTTP response layer.",
      "Hash sensitive operational metadata and keep service-role credentials strictly server-side.",
    ],
    sections: [
      {
        heading: "Defense in Depth at Every Layer",
        paragraphs: [
          "Customer trust depends on consistent engineering hygiene. Even a simple enquiry endpoint requires content-type verification, sliding-window rate limiting, bot resistance, and XSS-safe sanitization before touching persistence.",
          "Combining secure HTTP headers with parameterized database queries and isolated environment secrets ensures your digital presence is as resilient behind the scenes as it is polished on the surface.",
        ],
      },
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "engagement-models",
    question: "How does Infinity Rise structure client engagements?",
    answer:
      "We tailor engagements around clear milestones—ranging from focused architecture discovery sprints and MVP launches to dedicated multi-disciplinary engineering partnerships for ongoing product evolution.",
  },
  {
    id: "ip-ownership",
    question: "Who owns the source code and intellectual property?",
    answer:
      "Upon agreed milestone completion, clients receive full ownership of custom-engineered source code, design systems, and infrastructure configurations built specifically for their project.",
  },
  {
    id: "security-standards",
    question: "How do you approach security and data protection?",
    answer:
      "Security is embedded throughout delivery: strict server-side input validation, parameterized database queries, least-privilege access control, CSP and HTTP security headers, and encrypted secret management.",
  },
  {
    id: "ai-integration",
    question: "Can you integrate AI into our existing software without rebuilding everything?",
    answer:
      "Yes. Most AI & Automation engagements integrate cleanly via secure APIs, background workers, and retrieval layers alongside your current CRM, ERP, or SaaS stack.",
  },
  {
    id: "timelines",
    question: "What do typical project timelines look like?",
    answer:
      "Timelines depend on scope complexity. High-impact corporate web platforms typically launch within a few weeks, while custom SaaS platforms and enterprise ecosystems are delivered in phased production milestones.",
  },
  {
    id: "post-launch",
    question: "Do you provide post-launch support and continuous scaling?",
    answer:
      "Yes. We offer ongoing reliability monitoring, performance optimization, security patching, and roadmap feature expansion so your platform continues to scale smoothly after launch.",
  },
];
