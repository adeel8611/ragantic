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
    blurb: "Production-grade retrieval and reasoning, tuned to your data.",
    items: ["RAG Systems", "Custom Chatbots", "AI Agents", "Knowledge Bases"],
  },
  {
    icon: IconFlow,
    title: "Automation",
    blurb: "Wire your tools together and let the busywork run itself.",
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
    blurb: "Fast, accessible interfaces built on a modern stack.",
    items: ["Angular", "React", "Next.js", "Enterprise Platforms"],
  },
  {
    icon: IconServer,
    title: "Backend Engineering",
    blurb: "Resilient services and APIs that scale with you.",
    items: ["Spring Boot", "Node.js", "Microservices", "APIs"],
  },
  {
    icon: IconMobile,
    title: "Mobile Applications",
    blurb: "Native-quality apps from a single codebase.",
    items: ["Android", "iOS", "Cross-platform"],
  },
  {
    icon: IconCloud,
    title: "Cloud & DevOps",
    blurb: "Ship continuously on infrastructure that stays up.",
    items: ["AWS", "Azure", "Docker", "CI/CD"],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-gradient-to-b from-bg-subtle via-white to-bg-subtle py-section"
    >
      {/* Decorative background — drifting accent glows + faint dot grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-accent/10 blur-3xl animate-drift" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-accent/[0.08] blur-3xl animate-drift-alt" />
        <div className="absolute left-1/3 top-1/2 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl animate-float" />
        <div
          className="absolute inset-0 animate-pulse-soft"
          style={{
            backgroundImage:
              "radial-gradient(#cbd5e1 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            maskImage:
              "radial-gradient(ellipse 80% 60% at 50% 40%, #000 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 60% at 50% 40%, #000 40%, transparent 100%)",
          }}
        />
      </div>

      <div className="container-content relative">
        <SectionHeading
          eyebrow="Services"
          title="Full-stack engineering, end to end"
          description="From intelligence to infrastructure — the capabilities we bring to every engagement."
        />

        <div className="mt-14 grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(320px,1fr))]">
          {services.map(({ icon: Icon, title, blurb, items }, i) => (
            <Reveal key={title} delay={(i % 3) * 0.08}>
              <article className="group relative h-full overflow-hidden rounded-card border border-border bg-white p-7 shadow-subtle transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-card">
                {/* Accent bar that grows across the top on hover */}
                <span className="absolute inset-x-0 top-0 h-0.5 w-0 bg-accent transition-all duration-300 ease-out group-hover:w-full" />
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF4FF] text-accent transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-primary">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {blurb}
                </p>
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
