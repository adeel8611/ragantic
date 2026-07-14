import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const testimonials = [
  {
    quote: "“ReganticStack didn't just deliver software — they understood our operation and rebuilt it around what actually moves the business. The systems they shipped have held up under real load.”",
    author: "Daniel Mercer",
    role: "VP Engineering, Northbeam Logistics",
  },
  {
    quote: "“Their voice AI integration handled 89% of our inbound calls in the first week. The calendar syncing was flawless and saved our administrative staff dozens of hours.”",
    author: "Sarah Jenkins",
    role: "Founder, HealthFlow Systems",
  },
  {
    quote: "“We needed a RAG-grounded system that could extract complex contract data with extreme precision. ReganticStack built a pipeline that does exactly that, cutting manual review by 72%.”",
    author: "David Chen",
    role: "CTO, Apex Fintech",
  },
];

export default function Testimonial() {
  return (
    <section id="testimonials" className="bg-bg-subtle py-section">
      <div className="container-content">
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by engineering and business leaders"
        />

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {testimonials.map(({ quote, author, role }, i) => (
            <Reveal key={author} delay={i * 0.1}>
              <div className="flex h-full flex-col justify-between rounded-card border border-border bg-white p-7 shadow-subtle hover:border-slate-300 hover:shadow-card transition-all duration-200">
                <div>
                  <svg
                    className="h-8 w-8 text-accent/20 mb-4"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M9.5 6C6.5 7.5 5 10 5 13v5h5v-5H7.5c0-2 1-3.5 3-4.5L9.5 6zm9 0c-3 1.5-4.5 4-4.5 7v5h5v-5h-2.5c0-2 1-3.5 3-4.5L18.5 6z" />
                  </svg>
                  <blockquote className="text-sm leading-relaxed text-slate-700 italic">
                    {quote}
                  </blockquote>
                </div>
                <figcaption className="mt-6 border-t border-border pt-4 text-sm">
                  <span className="block font-semibold text-primary">
                    {author}
                  </span>
                  <span className="block text-xs text-slate-500 mt-0.5">
                    {role}
                  </span>
                </figcaption>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
