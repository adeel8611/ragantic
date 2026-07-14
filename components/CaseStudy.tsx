import Link from "next/link";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import ProjectVisual from "./ProjectVisual";
import { IconArrow, IconCheck } from "./icons";
import { caseStudies, featuredCaseStudy } from "@/lib/caseStudies";

export default function CaseStudy() {
  const others = caseStudies.filter((c) => !c.featured);

  return (
    <section id="case-study" className="bg-bg-subtle py-section">
      <div className="container-content">
        <SectionHeading
          eyebrow="Case Studies"
          title="Real systems, measurable results"
        />

        {/* Featured — large split card */}
        <Reveal className="mt-14">
          <article className="grid overflow-hidden rounded-card border border-border shadow-card lg:grid-cols-2">
            <div className="bg-white p-9 lg:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                {featuredCaseStudy.category}
              </p>
              <p className="mt-6 font-display text-[clamp(3.5rem,9vw,5.25rem)] font-bold leading-none tracking-[-0.03em] text-accent">
                {featuredCaseStudy.metric}
              </p>
              <p className="mt-3 text-base text-slate-600 font-semibold">
                {featuredCaseStudy.metricLabel}
              </p>
              <p className="mt-1 text-xs text-slate-400 font-medium">
                Context: {featuredCaseStudy.clientContext}
              </p>

              <div className="mt-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                  Implemented
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {featuredCaseStudy.implemented.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-border bg-bg-subtle px-3 py-1.5 text-xs font-medium text-slate-600"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-primary p-9 lg:p-12">
              <p className="font-display text-lg font-semibold text-text-invert">
                Results
              </p>
              <ul className="mt-6 space-y-5">
                {featuredCaseStudy.results.map((r) => (
                  <li key={r.title} className="flex gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
                      <IconCheck className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-medium text-text-invert">{r.title}</p>
                      <p className="mt-1 text-sm text-muted">{r.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>

        {/* Teaser grid — other projects, each with a visual */}
        <div className="mt-8 grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
          {others.map((cs, i) => (
            <Reveal key={cs.slug} delay={(i % 3) * 0.08}>
              <Link href={`/case-studies#${cs.slug}`} className="block h-full">
                <article className="flex h-full flex-col rounded-card border border-border bg-white p-5 shadow-subtle transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-card">
                  <ProjectVisual kind={cs.visual} />
                  <div className="mt-5 flex items-baseline gap-3">
                    <span className="font-display text-2xl font-bold tracking-tight text-accent">
                      {cs.metric}
                    </span>
                    <span className="font-display text-base font-semibold text-primary">
                      {cs.title}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {cs.metricLabel}
                  </p>
                  <p className="mt-1 text-xs text-slate-400 font-medium">
                    Context: {cs.clientContext}
                  </p>
                </article>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/case-studies"
            className="inline-flex h-12 items-center gap-2 rounded-btn border border-border bg-white px-6 text-sm font-semibold text-primary transition-colors hover:border-slate-400"
          >
            View all case studies
            <IconArrow className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
