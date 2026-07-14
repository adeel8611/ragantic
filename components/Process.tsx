import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const steps = [
  { n: "01", title: "Discovery", body: "Understanding goals and technical requirements" },
  { n: "02", title: "Architecture", body: "Designing scalable, resilient systems" },
  { n: "03", title: "Development", body: "Agile, transparent implementation" },
  { n: "04", title: "Deployment", body: "Launch and performance optimization" },
  { n: "05", title: "Growth", body: "Continuous improvement and iteration" },
];

export default function Process() {
  return (
    <section id="process" className="bg-bg-subtle py-section">
      <div className="container-content">
        <SectionHeading
          eyebrow="Process"
          title="A clear path from idea to impact"
          description="A transparent, proven process — so you always know what's happening and what comes next."
        />

        <div className="relative mt-16">
          {/* connecting line, behind nodes, hidden when wrapped on mobile */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-6 hidden h-px bg-border lg:block"
          />
          <ol className="relative grid gap-10 [grid-template-columns:repeat(auto-fit,minmax(180px,1fr))]">
            {steps.map(({ n, title, body }, i) => (
              <Reveal key={n} delay={i * 0.08}>
                <li className="flex flex-col items-start w-full">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-xl font-display text-base font-bold text-white bg-primary"
                  >
                    {n}
                  </span>
                  <div className="mt-5 flex items-center justify-between w-full gap-2">
                    <h3 className="font-display text-base font-semibold text-primary">
                      {title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {body}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
