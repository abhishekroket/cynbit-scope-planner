export const PROJECT_TYPES = [
  { id: "web", label: "Web Application", desc: "Websites, portals, dashboards, SaaS", baseCost: 150000, baseWeeks: 6 },
  { id: "mobile", label: "Mobile App", desc: "Android and iOS apps", baseCost: 250000, baseWeeks: 8 },
  { id: "ai", label: "AI Automation", desc: "LLM integrations and autonomous agents", baseCost: 200000, baseWeeks: 6 },
  { id: "cloud", label: "Cloud Infrastructure", desc: "AWS / Azure setup and migration", baseCost: 120000, baseWeeks: 4 },
  { id: "seo", label: "Technical SEO", desc: "Search growth and site audits", baseCost: 60000, baseWeeks: 4 },
];

export const FEATURES = {
  web: [
    { id: "auth", label: "User login and roles", cost: 30000, weeks: 1 },
    { id: "admin", label: "Admin dashboard", cost: 50000, weeks: 2 },
    { id: "payments", label: "Online payments", cost: 40000, weeks: 1 },
    { id: "api", label: "Third-party integrations", cost: 35000, weeks: 1 },
  ],
  mobile: [
    { id: "auth", label: "User login", cost: 30000, weeks: 1 },
    { id: "push", label: "Push notifications", cost: 20000, weeks: 1 },
    { id: "payments", label: "In-app payments", cost: 45000, weeks: 2 },
    { id: "offline", label: "Offline mode", cost: 40000, weeks: 2 },
  ],
  ai: [
    { id: "chatbot", label: "AI chatbot / assistant", cost: 60000, weeks: 2 },
    { id: "workflow", label: "Workflow automation", cost: 70000, weeks: 3 },
    { id: "rag", label: "Chat with your own documents", cost: 80000, weeks: 3 },
    { id: "agent", label: "Autonomous agent", cost: 100000, weeks: 4 },
  ],
  cloud: [
    { id: "migration", label: "Cloud migration", cost: 70000, weeks: 3 },
    { id: "cicd", label: "CI/CD pipeline", cost: 30000, weeks: 1 },
    { id: "monitor", label: "Monitoring and alerts", cost: 25000, weeks: 1 },
    { id: "security", label: "Security hardening", cost: 40000, weeks: 2 },
  ],
  seo: [
    { id: "audit", label: "Full technical audit", cost: 20000, weeks: 1 },
    { id: "speed", label: "Speed optimization", cost: 25000, weeks: 2 },
    { id: "schema", label: "Structured data / schema", cost: 15000, weeks: 1 },
    { id: "content", label: "Content strategy", cost: 30000, weeks: 2 },
  ],
};

export const BUDGETS = [
  { id: "b1", label: "Under ₹1 lakh", max: 100000 },
  { id: "b2", label: "₹1 to 3 lakh", max: 300000 },
  { id: "b3", label: "₹3 to 6 lakh", max: 600000 },
  { id: "b4", label: "₹6 lakh and above", max: Infinity },
];

export const TIMELINES = [
  { id: "t1", label: "Within 1 month", multiplier: 1.3 },
  { id: "t2", label: "1 to 3 months", multiplier: 1.0 },
  { id: "t3", label: "Flexible / 3+ months", multiplier: 0.95 },
];