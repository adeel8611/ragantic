"use client";

import { IconClock, IconMail } from "./icons";

// Opens the visitor's own email app with the message prefilled — no backend,
// no key, nothing to block. They hit send from their inbox.
const TO = "adeelejaz8686@gmail.com";

function onSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const fd = new FormData(e.currentTarget);
  const get = (k: string) => (fd.get(k) ?? "").toString().trim();

  const subject = get("subject") || "New project inquiry — RagenticStack";
  const lines = [`Name: ${get("name")}`, `Email: ${get("email")}`];
  if (get("company")) lines.push(`Company: ${get("company")}`);
  lines.push("", get("details"));
  const body = lines.join("\n");

  window.location.href = `mailto:${TO}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}

export default function Contact() {
  return (
    <section id="contact" className="bg-primary py-section">
      <div className="container-content grid gap-14 lg:grid-cols-2">
        {/* Left */}
        <div>
          <h2 className="font-display text-[clamp(1.875rem,4vw,2.75rem)] font-bold tracking-[-0.02em] text-text-invert">
            Let&apos;s build something exceptional
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
            Tell us what you&apos;re trying to build. We&apos;ll come back with
            a clear, technical point of view — not a sales pitch.
          </p>

          <dl className="mt-10 space-y-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-dark text-accent">
                <IconMail className="h-5 w-5" />
              </span>
              <div>
                <dt className="text-xs text-muted">Email</dt>
                <dd className="text-sm font-medium text-text-invert">
                  hello@ragenticstack.com
                </dd>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-dark text-accent">
                <IconClock className="h-5 w-5" />
              </span>
              <div>
                <dt className="text-xs text-muted">Hours</dt>
                <dd className="text-sm font-medium text-text-invert">
                  Mon–Fri · 9:00–18:00
                </dd>
              </div>
            </div>
          </dl>
        </div>

        {/* Right — form */}
        <div className="rounded-card border border-border-dark bg-secondary p-7 sm:p-9">
          <form onSubmit={onSubmit} className="space-y-5">
            <Field label="Name" name="name" autoComplete="name" required />
            <Field
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
              required
            />
            <Field label="Company" name="company" autoComplete="organization" />
            <Field label="Subject" name="subject" required />

            <div>
              <label
                htmlFor="details"
                className="mb-1.5 block text-sm font-medium text-text-invert"
              >
                Message
              </label>
              <textarea
                id="details"
                name="details"
                rows={4}
                required
                className="w-full rounded-btn border border-border-dark bg-primary px-3.5 py-2.5 text-sm text-text-invert placeholder:text-muted/60 focus:border-accent focus:outline-none"
                placeholder="What are you trying to build?"
              />
            </div>

            <button
              type="submit"
              className="inline-flex h-12 w-full items-center justify-center rounded-btn bg-accent px-6 text-sm font-semibold text-white shadow-blue-cta transition-colors hover:bg-accent-hover"
            >
              Send Mail
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block text-sm font-medium text-text-invert"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="w-full rounded-btn border border-border-dark bg-primary px-3.5 py-2.5 text-sm text-text-invert placeholder:text-muted/60 focus:border-accent focus:outline-none"
      />
    </div>
  );
}
