import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const solutions = [
  {
    title: "Customer Support Automation",
    body: "Resolve common tickets instantly with AI agents that escalate the rest with full context, cutting response times without growing headcount.",
  },
  {
    title: "Internal Knowledge Assistants",
    body: "Give every team a single place to ask questions and onboard faster, grounded in your own documentation, wikis, and tooling.",
  },
  {
    title: "Document Intelligence",
    body: "Eliminate manual review by extracting, classifying, and validating data from contracts, invoices, and forms at scale.",
  },
  {
    title: "Business Process Automation",
    body: "Remove handoffs and busywork by connecting your systems into reliable, observable workflows that run on their own.",
  },
  {
    title: "SaaS Platforms",
    body: "Ship secure, multi-tenant products with the architecture, billing, and reliability enterprise customers expect.",
  },
  {
    title: "Enterprise Portals",
    body: "Unify fragmented systems behind one performant, role-aware interface your teams and clients actually want to use.",
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="bg-primary py-section">
      <div className="container-content">
        <SectionHeading
          eyebrow="Solutions"
          title="Outcomes we deliver, not just technology."
          description="We measure success in business impact — faster operations, lower costs, and products that scale."
          invert
        />

        <div className="mt-14 grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(320px,1fr))]">
          {solutions.map(({ title, body }, i) => (
            <Reveal key={title} delay={(i % 3) * 0.08}>
              <article className="h-full rounded-card border border-border-dark bg-secondary p-7 transition-colors duration-200 hover:border-accent">
                <h3 className="font-display text-lg font-semibold text-text-invert">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
