"use client";

import { useEffect, useRef, useState } from "react";

type Msg = { role: "bot" | "user"; text: string };

const GREETING =
  "Hi! I'm the RagenticStack assistant. I can tell you about our services — AI & automation, web, backend, mobile, and cloud engineering. What are you building?";

const SUGGESTIONS = [
  "What services do you offer?",
  "Do you build AI chatbots?",
  "How do I get started?",
];

// ── Service knowledge base ───────────────────────────────────────────────────
const TOPICS: { keys: string[]; text: string }[] = [
  {
    keys: ["rag", "llm", "ai agent", "agent", "gpt", "knowledge base", "chatbot", "bot", "artificial intelligence"],
    text: "We build AI & LLM solutions — RAG systems, custom chatbots, AI agents, and knowledge bases grounded in your own data.",
  },
  {
    keys: ["automat", "n8n", "workflow", "integrat", "process", "zapier"],
    text: "Our automation work covers n8n workflows, business process automation, system integrations, and process optimization.",
  },
  {
    keys: ["web", "website", "angular", "react", "next", "frontend", "front-end", "platform"],
    text: "On web we build with Angular, React, and Next.js — from marketing sites to enterprise platforms.",
  },
  {
    keys: ["backend", "spring", "node", "microservice", "api", "server", "database"],
    text: "Backend engineering: Spring Boot, Node.js, microservices, and well-designed APIs.",
  },
  {
    keys: ["mobile", "android", "ios", "cross-platform", "flutter"],
    text: "We build mobile apps for Android, iOS, and cross-platform.",
  },
  {
    keys: ["cloud", "devops", "aws", "azure", "docker", "ci/cd", "kubernetes", "deploy", "infra"],
    text: "Cloud & DevOps: AWS, Azure, Docker, and CI/CD pipelines built for reliability.",
  },
  {
    keys: ["receptionist", "voice", "phone", "call", "answering"],
    text: "Our AI Receptionist handles inbound calls, books appointments, and routes urgent cases 24/7 — one client handled 89% of calls without staff.",
  },
  {
    keys: ["lead", "hunting", "outreach", "prospect", "pipeline"],
    text: "Our Lead Hunting System discovers, enriches, and scores leads across platforms and drafts personalized outreach — one client saw 5x more qualified pipeline.",
  },
  {
    keys: ["hr", "human resource", "onboard", "payroll", "employee", "leave"],
    text: "Smart HR unifies onboarding, leave, documents, and reviews in one portal — cutting HR admin time by ~60%.",
  },
  {
    keys: ["support", "ticket", "helpdesk"],
    text: "Our Customer Support Automation answers common tickets instantly with a RAG agent and escalates the rest — cutting response times by 72%.",
  },
];

// Substring match — good for stems like "automat" → "automation"/"automate".
const has = (s: string, ...words: string[]) => words.some((w) => s.includes(w));
// Whole-word match — for short tokens where substring is too greedy
// (e.g. "yo" must not fire on "you"/"your", "hi" not on "this").
const word = (s: string, ...words: string[]) =>
  words.some((w) => new RegExp(`(^|\\W)${w}(\\W|$)`).test(s));

// Governance: only answers about RagenticStack services. Off-topic input is refused.
// ponytail: rule-based matcher, no LLM key needed. Knowledge lives in
// knowledge.md (single source of truth) — when wiring up a model/RAG later,
// feed that file and keep the refusal. Swap respond() for the guarded call.
function respond(raw: string): string {
  const s = raw.toLowerCase().trim();
  if (!s) return "Ask me anything about what RagenticStack builds.";

  // Greeting uses whole-word match so "Do you…" / "your…" don't trigger it.
  if (word(s, "hi", "hello", "hey", "yo", "greetings", "good morning", "good afternoon", "good evening"))
    return GREETING;
  if (has(s, "thank", "thx", "cheers")) return "Happy to help! Anything else about our services?";

  if (has(s, "contact", "email", "call you", "book", "consult", "talk to", "get started", "hire", "reach"))
    return "Easiest path: use the contact form on this page (look for “Book Consultation”) or email hello@ragenticstack.com. We reply within one business day.";

  if (has(s, "price", "pricing", "cost", "budget", "quote", "how much", "rate"))
    return "Projects are scoped to your needs. The contact form has budget bands ($10K–25K up to $100K+) — tell us the goal and we'll come back with a clear estimate.";

  if (has(s, "case study", "case studies", "portfolio", "examples", "past work"))
    return "We have case studies for Customer Support Automation, an AI Receptionist, Lead Hunting, Smart HR, and an AI Chatbot — see the Case Studies page for the numbers.";

  // Specific service topics first, so "Do you build AI chatbots?" gets the AI
  // answer rather than the generic overview. Up to two so replies stay tight.
  const hits = TOPICS.filter((t) => t.keys.some((k) => s.includes(k))).map((t) => t.text);
  if (hits.length) return hits.slice(0, 2).join(" ");

  if (has(s, "service", "what do you do", "what can you", "offer", "do you do", "help with", "capabilit", "build"))
    return "We cover six areas: AI & LLM solutions, automation, web development, backend engineering, mobile apps, and cloud & DevOps. Which one fits what you're building?";

  // Off-topic → governance refusal.
  return "I can only help with RagenticStack's services — AI & automation, web, backend, mobile, and cloud engineering. Ask me about those, or I can connect you with the team via the contact form.";
}

// ponytail: inline self-check for the matcher — runs only when explicitly
// imported in a test/dev context, tree-shaken from the client bundle.
export function __chatbotSelfCheck() {
  const g = respond("Do you build AI chatbots?");
  console.assert(g !== GREETING && /AI & LLM/i.test(g), "AI question must not greet");
  console.assert(respond("What is your pricing?").includes("budget"), "pricing must answer");
  console.assert(respond("hi") === GREETING, "greeting must greet");
  console.assert(/only help/.test(respond("what's the weather")), "off-topic must refuse");
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "bot", text: GREETING }]);
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [msgs, typing, open]);

  function send(text: string) {
    const t = text.trim();
    if (!t || typing) return;
    setInput("");
    setMsgs((m) => [...m, { role: "user", text: t }]);
    setTyping(true);
    // Brief pause + typing indicator so replies don't feel canned.
    setTimeout(() => {
      setMsgs((m) => [...m, { role: "bot", text: respond(t) }]);
      setTyping(false);
    }, 1000);
  }

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end">
      {open && (
        <div
          role="dialog"
          aria-label="RagenticStack assistant"
          className="mb-3 flex h-[520px] max-h-[calc(100vh-7rem)] w-[360px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-card border border-border bg-white shadow-card"
        >
          {/* header */}
          <div className="flex items-center justify-between bg-primary px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white">
                <BotIcon />
              </span>
              <div>
                <p className="text-sm font-semibold text-text-invert">
                  RagenticStack Assistant
                </p>
                <p className="flex items-center gap-1.5 text-[11px] text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" /> Online
                </p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="text-muted transition-colors hover:text-text-invert"
            >
              <CloseIcon />
            </button>
          </div>

          {/* messages */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-bg-subtle p-4">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={m.role === "user" ? "flex justify-end" : "flex justify-start"}
              >
                <p
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "rounded-br-sm bg-accent text-white"
                      : "rounded-bl-sm border border-border bg-white text-slate-600"
                  }`}
                >
                  {m.text}
                </p>
              </div>
            ))}

            {typing && (
              <div className="flex justify-start">
                <p className="flex items-center gap-1 rounded-2xl rounded-bl-sm border border-border bg-white px-3.5 py-3">
                  {[0, 150, 300].map((d) => (
                    <span
                      key={d}
                      className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400"
                      style={{ animationDelay: `${d}ms` }}
                    />
                  ))}
                </p>
              </div>
            )}

            {msgs.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="rounded-full border border-border bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-accent hover:text-accent"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-border bg-white p-3"
          >
            <label htmlFor="chat-input" className="sr-only">
              Message
            </label>
            <input
              id="chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about our services…"
              autoComplete="off"
              className="min-w-0 flex-1 rounded-btn border border-border px-3 py-2 text-sm text-primary placeholder:text-slate-400 focus:border-accent focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-btn bg-accent text-white transition-colors hover:bg-accent-hover"
            >
              <SendIcon />
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Open chat — ask about our services"}
        aria-expanded={open}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white shadow-blue-cta transition-colors hover:bg-accent-hover"
      >
        {open ? <CloseIcon /> : <BotIcon />}
      </button>
    </div>
  );
}

function BotIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="8" width="16" height="11" rx="3" />
      <path d="M12 8V4M9 13h.01M15 13h.01M2 12v3M22 12v3" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}
