import Reveal from "./Reveal";
import DashboardCard from "./DashboardCard";
import { IconBolt, IconBrain, IconCheck } from "./icons";
import { CALENDAR_BOOKING_URL } from "@/lib/site";

const trust = [
  { icon: IconCheck, text: "50+ Projects delivered" },
  { icon: IconBrain, text: "AI & automation specialists" },
  { icon: IconBolt, text: "Enterprise-ready solutions" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)",
      }}
    >
      {/* faint radial glow, top-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(37,99,235,0.14) 0%, rgba(37,99,235,0) 68%)",
        }}
      />

      <div className="container-content pb-20 pt-20 lg:pb-28 lg:pt-28">
        <div className="grid items-start gap-16 lg:grid-cols-2">
        {/* Left */}
        <Reveal>
          <h1 className="max-w-xl font-display text-[clamp(2.4rem,5vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.03em] text-primary">
            Engineering intelligent systems that scale with your business
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            From AI-powered applications and RAG architectures to workflow
            automation and enterprise software development, we build technology
            that drives measurable growth.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex h-12 items-center rounded-btn bg-accent px-6 text-sm font-semibold text-white shadow-blue-cta transition-colors hover:bg-accent-hover"
            >
              Book Consultation
            </a>
            <a
              href="#services"
              className="inline-flex h-12 items-center rounded-btn border border-border bg-white px-6 text-sm font-semibold text-primary transition-colors hover:border-slate-400"
            >
              View Services
            </a>
          </div>

        </Reveal>

        {/* Right — dashboard mockup */}
        <Reveal delay={0.15}>
          <DashboardCard />
        </Reveal>
        </div>

        {/* Trust + live-status panel — centered band below the hero */}
        <Reveal delay={0.3} className="mx-auto mt-16 max-w-2xl lg:mt-20">
          <div className="overflow-hidden rounded-card border border-border bg-white shadow-subtle">
            {/* Trust stats */}
            <dl className="grid grid-cols-3 divide-x divide-border">
              {trust.map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex flex-col items-center gap-2 px-4 py-5 text-center"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EFF4FF] text-accent">
                    <Icon className="h-4 w-4" />
                  </span>
                  <dt className="text-[13px] font-medium leading-snug text-primary">
                    {text}
                  </dt>
                </div>
              ))}
            </dl>

            {/* Live workflow status footer */}
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-border bg-bg-subtle px-4 py-3 text-xs text-slate-500 sm:justify-between">
              <span className="flex items-center gap-2 font-medium text-primary">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                </span>
                Workflow status
              </span>
              <span className="flex items-center gap-2">
                RAG ingest
                <span className="block h-1.5 w-16 overflow-hidden rounded-full bg-border">
                  <span className="block h-full w-[78%] rounded-full bg-accent" />
                </span>
                78%
              </span>
              <span>
                <span className="font-semibold text-primary">1.2M</span> agent
                runs
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
