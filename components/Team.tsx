import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const team = [
  {
    name: "Mudassar Hussnain",
    role: "Co-Founder & Principal Engineer",
    bio: "AI systems architect and former Google engineer. Specializes in production-grade RAG pipelines, agentic workflows, and high-performance backend systems.",
    initials: "MH",
  },
  {
    name: "Adeel Ejaz",
    role: "Co-Founder & Operations Lead",
    bio: "Solutions architect and operations specialist. Manages system delivery, client integrations, and custom workflow automations from discovery to scale.",
    initials: "AE",
  },
];

export default function Team() {
  return (
    <section id="team" className="bg-bg-subtle py-section">
      <div className="container-content">
        <SectionHeading
          eyebrow="Meet the Team"
          title="Engineers building for engineers"
          description="We are hands-on technical founders with a track record of shipping production-grade systems that solve real operational bottlenecks."
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.1}>
              <div className="group flex flex-col items-center sm:flex-row gap-6 rounded-card border border-border bg-white p-6 shadow-subtle hover:border-slate-300 hover:shadow-card transition-all duration-200">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#EFF4FF] text-accent font-display font-bold text-lg border border-[#DBE9FE]">
                  {member.initials}
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="font-display text-lg font-semibold text-primary">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent mt-1">
                    {member.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {member.bio}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
