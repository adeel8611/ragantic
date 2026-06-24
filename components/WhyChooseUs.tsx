import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { IconBolt, IconHandshake, IconTarget } from "./icons";

const reasons = [
  {
    icon: IconBolt,
    title: "Engineering First",
    body: "We're engineers, not a marketing shop with a dev team attached. Every system is built for correctness, performance, and the day it has to scale.",
  },
  {
    icon: IconTarget,
    title: "Business Focused",
    body: "Technology is a means, not the goal. We start from the outcome you need and work backward to the simplest architecture that gets you there.",
  },
  {
    icon: IconHandshake,
    title: "Long-Term Partnership",
    body: "We stay after launch — measuring, iterating, and extending. The best results come from systems we keep improving alongside your team.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why" className="bg-white py-section">
      <div className="container-content">
        <SectionHeading
          eyebrow="Why RagenticStack"
          title="Built by engineers who ship"
        />

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {reasons.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-primary">
                  {title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
