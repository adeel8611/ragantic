"use client";

import { useState } from "react";
import { IconClock, IconMail } from "./icons";

const TO = "adeelejaz8686@gmail.com";

const SERVICES_OPTIONS = [
  "AI & LLM Solution (RAG, Chatbots, Agents)",
  "Workflow Automation (n8n, Integrations)",
  "Custom SaaS & Web Platform Development",
  "Backend & API Engineering",
  "Mobile Application Development",
  "Cloud, Infrastructure & DevOps",
  "Other / Not sure yet",
];

export default function Contact() {
  const [projectType, setProjectType] = useState(SERVICES_OPTIONS[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);

    const fd = new FormData(e.currentTarget);
    const get = (k: string) => (fd.get(k) ?? "").toString().trim();

    const name = get("name");
    const email = get("email");
    const company = get("company");
    const details = get("details");

    const subject = `New Inquiry: ${projectType} — ReganticStack`;
    const lines = [`Name: ${name}`, `Email: ${email}`];
    if (company) lines.push(`Company: ${company}`);
    lines.push(`Requested Service: ${projectType}`);
    lines.push("", details);
    const body = lines.join("\n");

    // Micro-delay for smooth realistic UI transition
    setTimeout(() => {
      window.location.href = `mailto:${TO}?subject=${encodeURIComponent(
        subject,
      )}&body=${encodeURIComponent(body)}`;
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  }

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
                  hello@reganticstack.com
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
          {submitted ? (
            <div className="text-center py-10">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-success/15 text-success mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
              <h3 className="font-display text-lg font-semibold text-text-invert">
                Inquiry Prepared!
              </h3>
              <p className="mt-3 text-sm text-muted max-w-sm mx-auto leading-relaxed">
                Opening your email client... If it didn&apos;t open automatically, click the button below to send your enquiry.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 text-sm text-accent font-semibold hover:underline"
              >
                ← Back to form
              </button>
            </div>
          ) : (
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
              
              <div>
                <label
                  htmlFor="projectType"
                  className="mb-1.5 block text-sm font-medium text-text-invert"
                >
                  What are you looking to build?
                </label>
                <select
                  id="projectType"
                  name="projectType"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full rounded-btn border border-border-dark bg-primary px-3.5 py-2.5 text-sm text-text-invert placeholder:text-muted/60 focus:border-accent focus:outline-none"
                >
                  {SERVICES_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="bg-primary text-text-invert">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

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
                  placeholder="Tell us about your project..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex h-12 w-full items-center justify-center rounded-btn bg-accent px-6 text-sm font-semibold text-white shadow-blue-cta transition-colors hover:bg-accent-hover disabled:bg-accent/50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Preparing Mail..." : "Send Mail"}
              </button>
            </form>
          )}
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
