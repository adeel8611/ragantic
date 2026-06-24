import Reveal from "./Reveal";

// ponytail: photo slot dropped — no real headshot available. To add one back,
// drop public/testimonial.jpg and put a next/image in the grid above the quote.
export default function Testimonial() {
  return (
    <section className="bg-bg-subtle py-section">
      <div className="container-content">
        <Reveal>
          <figure className="mx-auto max-w-3xl text-center">
            <svg
              className="mx-auto h-10 w-10 text-accent/30"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M9.5 6C6.5 7.5 5 10 5 13v5h5v-5H7.5c0-2 1-3.5 3-4.5L9.5 6zm9 0c-3 1.5-4.5 4-4.5 7v5h5v-5h-2.5c0-2 1-3.5 3-4.5L18.5 6z" />
            </svg>
            <blockquote className="mt-6">
              <p className="font-display text-[clamp(1.375rem,3vw,1.875rem)] font-medium leading-snug tracking-[-0.02em] text-primary">
                “RagenticStack didn&apos;t just deliver software — they understood
                our operation and rebuilt it around what actually moves the
                business. The systems they shipped have held up under real
                load.”
              </p>
              <figcaption className="mt-6 text-sm text-slate-600">
                <span className="font-semibold text-primary">
                  Daniel Mercer
                </span>{" "}
                · VP Engineering, Northbeam Logistics
              </figcaption>
            </blockquote>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
