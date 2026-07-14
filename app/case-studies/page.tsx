import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import ProjectVisual from "@/components/ProjectVisual";
import { IconArrow, IconCheck } from "@/components/icons";
import { caseStudies } from "@/lib/caseStudies";
import { CALENDAR_BOOKING_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Real AI and automation systems Reganticstack has shipped: customer support automation, an AI receptionist, an AI chatbot, lead generation automation, and HR software — with measurable results.",
  alternates: { canonical: "/case-studies" },
  openGraph: {
    type: "article",
    title: "Case Studies | Reganticstack",
    description:
      "AI and automation systems we've shipped — support automation, an AI receptionist, chatbots, lead hunting, and HR software, with measurable results.",
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <Nav />
      <main>
        {/* Header */}
        <section className="border-b border-border bg-bg-subtle py-20">
          <div className="container-content">
            <Reveal>
              <a
                href="/"
                className="text-sm font-medium text-slate-500 transition-colors hover:text-primary"
              >
                ← Back home
              </a>
              <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-primary">
                Systems we&apos;ve shipped, and what they changed
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
                A selection of AI and automation work — each built for
                correctness, measured in business impact, and still running in
                production.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Studies — alternating split layout */}
        <section className="bg-white py-section">
          <div className="container-content space-y-12 lg:space-y-20">
            {caseStudies.map((cs, i) => (
              <Reveal key={cs.slug}>
                <article
                  id={cs.slug}
                  className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 scroll-mt-24 ${i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
                    }`}
                >
                  <div>
                    <ProjectVisual kind={cs.visual} />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                      {cs.category}
                    </p>
                    <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] text-primary">
                      {cs.title}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-slate-600">
                      {cs.summary}
                    </p>

                    <div className="mt-6 flex items-baseline gap-4 border-y border-border py-5">
                      <span className="font-display text-[clamp(2.5rem,6vw,3.5rem)] font-bold leading-none tracking-[-0.03em] text-accent">
                        {cs.metric}
                      </span>
                      <div>
                        <span className="block text-sm font-semibold text-slate-600">
                          {cs.metricLabel}
                        </span>
                        <span className="block text-xs text-slate-400 mt-0.5 font-medium">
                          Context: {cs.clientContext}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {cs.results.map((r) => (
                        <li key={r.title} className="flex gap-3">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
                            <IconCheck className="h-4 w-4" />
                          </span>
                          <p className="text-sm text-slate-600">
                            <span className="font-medium text-primary">
                              {r.title}.
                            </span>{" "}
                            {r.body}
                          </p>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {cs.implemented.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full border border-border bg-bg-subtle px-3 py-1.5 text-xs font-medium text-slate-600"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary py-section">
          <div className="container-content text-center">
            <Reveal>
              <h2 className="mx-auto max-w-2xl font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold tracking-[-0.02em] text-text-invert">
                Have a system like this in mind?
              </h2>
              <a
                href="/#contact"
                className="mt-8 inline-flex h-12 items-center gap-2 rounded-btn bg-accent px-6 text-sm font-semibold text-white shadow-blue-cta transition-colors hover:bg-accent-hover"
              >
                Book Consultation
                <IconArrow className="h-4 w-4" />
              </a>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
