"use client";

import { useState } from "react";
import { CONTACT_FORM_ACCESS_KEY } from "@/lib/site";
import { IconClock, IconMail } from "./icons";

type Status = "idle" | "submitting" | "success" | "error";

const budgets = ["$10K–25K", "$25K–50K", "$50K–100K", "$100K+"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validate on the client (static hosting has no server). Mirrors the old
// /api/contact checks so the accessible error message is unchanged.
function validate(d: Record<string, string>): string[] {
  const errors: string[] = [];
  if ((d.name ?? "").trim().length < 2) errors.push("name");
  if (!EMAIL.test((d.email ?? "").trim())) errors.push("email");
  if ((d.details ?? "").trim().length < 10) errors.push("details");
  if (!budgets.includes((d.budget ?? "").trim())) errors.push("budget");
  return errors;
}

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = Object.fromEntries(
      new FormData(form).entries(),
    ) as Record<string, string>;

    const errors = validate(data);
    if (errors.length) {
      setStatus("error");
      setError(`Please check: ${errors.join(", ")}.`);
      return;
    }

    setStatus("submitting");
    setError("");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: CONTACT_FORM_ACCESS_KEY,
          subject: "New lead from the RagenticStack website",
          ...data,
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body.success) {
        throw new Error(body.message || "Something went wrong. Please try again.");
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Please try again.");
    }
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
          {status === "success" ? (
            <div
              role="status"
              className="flex h-full min-h-[320px] flex-col items-center justify-center text-center"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-success/15 text-success">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m5 12 4 4 10-10" />
                </svg>
              </span>
              <p className="mt-5 font-display text-lg font-semibold text-text-invert">
                Thank you — we&apos;ll be in touch within one business day
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5" noValidate>
              <Field label="Name" name="name" autoComplete="name" required />
              <Field
                label="Email"
                name="email"
                type="email"
                autoComplete="email"
                required
              />
              <Field
                label="Company"
                name="company"
                autoComplete="organization"
              />

              <div>
                <label
                  htmlFor="details"
                  className="mb-1.5 block text-sm font-medium text-text-invert"
                >
                  Project Details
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

              <div>
                <label
                  htmlFor="budget"
                  className="mb-1.5 block text-sm font-medium text-text-invert"
                >
                  Budget Range
                </label>
                <select
                  id="budget"
                  name="budget"
                  required
                  defaultValue=""
                  className="w-full rounded-btn border border-border-dark bg-primary px-3.5 py-2.5 text-sm text-text-invert focus:border-accent focus:outline-none"
                >
                  <option value="" disabled>
                    Select a range
                  </option>
                  {budgets.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              {status === "error" && (
                <p role="alert" className="text-sm text-red-400">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex h-12 w-full items-center justify-center rounded-btn bg-accent px-6 text-sm font-semibold text-white shadow-blue-cta transition-colors hover:bg-accent-hover disabled:opacity-60"
              >
                {status === "submitting"
                  ? "Sending…"
                  : "Schedule Consultation"}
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
