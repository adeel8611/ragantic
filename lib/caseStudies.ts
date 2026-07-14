export type VisualKey =
  | "support"
  | "receptionist"
  | "chatbot"
  | "leadhunter"
  | "hr";

export type CaseStudy = {
  slug: string;
  category: string;
  title: string;
  metric: string;
  metricLabel: string;
  clientContext: string;
  summary: string;
  implemented: string[];
  results: { title: string; body: string }[];
  visual: VisualKey;
  featured?: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "support-automation",
    category: "Customer Support · SaaS",
    title: "Customer Support Automation",
    metric: "72%",
    metricLabel: "Reduction in support response times",
    clientContext: "AI support agent, Northbeam Logistics, 2025",
    summary:
      "A RAG-grounded support agent that answers common tickets instantly and escalates the rest with full context.",
    implemented: ["RAG Knowledge System", "AI Agent", "Workflow Automation"],
    results: [
      { title: "Faster responses", body: "Common questions answered instantly, day or night." },
      { title: "Reduced workload", body: "Agents focus on complex cases instead of repetitive tickets." },
      { title: "Improved satisfaction", body: "Consistent, accurate answers lifted CSAT across channels." },
    ],
    visual: "support",
    featured: true,
  },
  {
    slug: "ai-receptionist",
    category: "Voice AI · Operations",
    title: "AI Receptionist",
    metric: "89%",
    metricLabel: "Inbound calls handled without staff",
    clientContext: "Voice AI Receptionist, HealthFlow Clinic, 2025",
    summary:
      "A voice agent that answers calls, books appointments, and routes urgent cases — around the clock, with no hold music.",
    implemented: ["Voice Agent", "Calendar Integration", "Call Routing"],
    results: [
      { title: "Zero missed calls", body: "Every caller is answered immediately, after hours included." },
      { title: "Self-serve booking", body: "Appointments scheduled straight into the team calendar." },
      { title: "Smart escalation", body: "Urgent or complex calls handed to staff with a summary." },
    ],
    visual: "receptionist",
  },
  {
    slug: "lead-hunting-system",
    category: "Automation · Growth",
    title: "Lead Hunting System",
    metric: "5x",
    metricLabel: "More qualified pipeline, fully automated",
    clientContext: "Lead pipeline agent, Growth Apex Agency, 2025",
    summary:
      "A multi-platform engine that discovers, enriches, and scores leads across channels, then drafts personalized outreach.",
    implemented: ["Multi-platform Scraping", "Enrichment", "AI Scoring", "Outreach Drafts"],
    results: [
      { title: "Wider reach", body: "Leads surfaced continuously across every relevant platform." },
      { title: "Pre-qualified", body: "Each lead enriched and scored before it reaches a human." },
      { title: "Personalized at scale", body: "Tailored first messages drafted automatically per lead." },
    ],
    visual: "leadhunter",
  },
  {
    slug: "smart-hr",
    category: "Enterprise Software · HR",
    title: "Smart HR",
    metric: "60%",
    metricLabel: "Less time spent on HR admin",
    clientContext: "Employee management portal, Apex Fintech, 2025",
    summary:
      "An HR management platform unifying onboarding, leave, documents, and reviews behind one role-aware portal.",
    implemented: ["HR Platform", "Document Intelligence", "Workflow Automation"],
    results: [
      { title: "One source of truth", body: "People data, documents, and approvals in a single system." },
      { title: "Automated onboarding", body: "New hires onboarded with guided, self-serve workflows." },
      { title: "Faster approvals", body: "Leave and requests routed and resolved without email chains." },
    ],
    visual: "hr",
  },
  {
    slug: "ai-chatbot",
    category: "Conversational AI · Web",
    title: "AI Chatbot",
    metric: "3.4x",
    metricLabel: "Increase in qualified leads from the site",
    clientContext: "Custom site assistant, Apex Retail Corp, 2025",
    summary:
      "An on-brand website assistant that answers product questions, qualifies visitors, and hands warm leads to sales.",
    implemented: ["Custom Chatbot", "Knowledge Base", "CRM Sync"],
    results: [
      { title: "Always-on answers", body: "Product and pricing questions resolved before a visitor leaves." },
      { title: "Qualified handoffs", body: "Leads scored and passed to sales with full conversation context." },
      { title: "Lower deflection cost", body: "Routine questions handled without a support seat." },
    ],
    visual: "chatbot",
  },
];

export const featuredCaseStudy = caseStudies.find((c) => c.featured)!;
