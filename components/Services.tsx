import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import {
  IconBrain,
  IconCloud,
  IconCode,
  IconFlow,
  IconMobile,
  IconServer,
} from "./icons";

const services = [
  {
    icon: IconBrain,
    title: "AI & LLM Solutions",
    items: ["RAG Systems", "Custom Chatbots", "AI Agents", "Knowledge Bases"],
  },
  {
    icon: IconFlow,
    title: "Automation",
    items: [
      "n8n Workflows",
      "Business Automation",
      "Integrations",
      "Process Optimization",
    ],
  },
  {
    icon: IconCode,
    title: "Web Development",
    items: ["Angular", "React", "Next.js", "Enterprise Platforms"],
  },
  {
    icon: IconServer,
    title: "Backend Engineering",
    items: ["Spring Boot", "Node.js", "Microservices", "APIs"],
  },
  {
    icon: IconMobile,
    title: "Mobile Applications",
    items: ["Android", "iOS", "Cross-platform"],
  },
  {
    icon: IconCloud,
    title: "Cloud & DevOps",
    items: ["AWS", "Azure", "Docker", "CI/CD"],
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-white py-section">
      <div className="container-content">
        <SectionHeading
          eyebrow="Services"
          title="Full-stack engineering, end to end"
          description="From intelligence to infrastructure — the capabilities we bring to every engagement."
        />

        <div className="mt-14 grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(320px,1fr))]">
          {services.map(({ icon: Icon, title, items }, i) => (
            <Reveal key={title} delay={(i % 3) * 0.08}>
              <article className="group h-full rounded-card border border-border bg-white p-7 shadow-subtle transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-card">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF4FF] text-accent">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-primary">
                  {title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-slate-600"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
