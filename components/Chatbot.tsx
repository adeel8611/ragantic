"use client";

import { useEffect, useRef, useState } from "react";

type Msg = { role: "bot" | "user"; text: string };

const GREETING =
  "Hi! I'm ReganticStack. We build AI & automation systems, web platforms, backend APIs, mobile apps, and cloud infrastructure. What are you building?";

const SUGGESTIONS = [
  "What services do you offer?",
  "Do you build AI chatbots?",
  "How do I get started?",
];

// ── Rule-based fallback (no API needed) ───────────────────────────────────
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

const has = (s: string, ...words: string[]) => words.some((w) => s.includes(w));
const word = (s: string, ...words: string[]) =>
  words.some((w) => new RegExp(`(^|\\W)${w}(\\W|$)`).test(s));

function ruleBasedRespond(raw: string): string {
  const s = raw.toLowerCase().trim();
  if (!s) return "Ask me anything about what ReganticStack builds.";

  if (word(s, "hi", "hello", "hey", "yo", "greetings", "good morning", "good afternoon", "good evening"))
    return GREETING;
  if (has(s, "thank", "thx", "cheers")) return "Happy to help! Anything else about our services?";

  if (has(s, "contact", "email", "call you", "book", "consult", "talk to", "get started", "hire", "reach"))
    return "Easiest path: use the contact form on this page or email hello@reganticstack.com. We reply within one business day.";

  if (has(s, "price", "pricing", "cost", "budget", "quote", "how much", "rate"))
    return "Projects are scoped to your needs. The contact form has budget bands ($10K–25K up to $100K+) — tell us the goal and we'll come back with a clear estimate.";

  if (has(s, "case study", "portfolio", "examples", "past work"))
    return "We have case studies for Customer Support Automation, an AI Receptionist, Lead Hunting, Smart HR, and an AI Chatbot — see the Case Studies page for the numbers.";

  const hits = TOPICS.filter((t) => t.keys.some((k) => s.includes(k))).map((t) => t.text);
  if (hits.length) return hits.slice(0, 2).join(" ");

  if (has(s, "service", "what do you do", "what can you", "offer", "do you do", "help with", "capabilit", "build"))
    return "We cover six areas: AI & LLM solutions, automation, web development, backend engineering, mobile apps, and cloud & DevOps. Which one fits what you're building?";

  return "I can only help with ReganticStack's services — AI & automation, web, backend, mobile, and cloud engineering. Ask me about those, or use the contact form.";
}
// ─────────────────────────────────────────────────────────────────────────────

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "bot", text: GREETING }]);
  const [typing, setTyping] = useState(false);
  const [streamingText, setStreamingText] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [msgs, streamingText, open]);

  async function send(text: string) {
    const t = text.trim();
    if (!t || typing) return;
    setInput("");
    setTyping(true);
    setStreamingText("");

    // Build conversation history including NEW user message (excluding greeting)
    const conversationHistory = [
      ...msgs.slice(1).map((m) => ({
        role: m.role === "user" ? "user" : "assistant",
        content: m.text,
      })),
      { role: "user", content: t }
    ];

    // Add user message to UI immediately
    setMsgs((m) => [...m, { role: "user", text: t }]);

    let usedFallback = false;

    try {
      const response = await fetch("/api/chat/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: conversationHistory,
        }),
      });

      if (!response.ok) throw new Error("API failed");

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let fullText = "";
      let buffer = "";

      if (!reader) throw new Error("No response body");

      // Timeout: if no response in 5 seconds, use fallback
      const timeout = setTimeout(() => {
        if (!fullText) {
          usedFallback = true;
          reader.cancel(); // Cancel the stream
          setTyping(false);
          setStreamingText("");
          setMsgs((m) => [...m, { role: "bot", text: ruleBasedRespond(t) }]);
        }
      }, 5000);

      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          clearTimeout(timeout);
          break;
        }

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed) continue;

          if (trimmed === "data: [DONE]") {
            clearTimeout(timeout);
            setTyping(false);
            setStreamingText("");
            setMsgs((m) => [...m, { role: "bot", text: fullText }]);
            return;
          }

          if (trimmed.startsWith("data: ")) {
            try {
              const data = JSON.parse(trimmed.slice(6));
              const content = data.choices?.[0]?.delta?.content;
              if (content) {
                clearTimeout(timeout); // Got data, cancel timeout
                fullText += content;
                setStreamingText(fullText);
              }
            } catch { }
          }
        }
      }

      clearTimeout(timeout);
      setTyping(false);
      setStreamingText("");
      if (fullText) {
        setMsgs((m) => [...m, { role: "bot", text: fullText }]);
      }
    } catch (error) {
      console.error("Chat error, using fallback:", error);
      setTyping(false);
      setStreamingText("");
      setMsgs((m) => [...m, { role: "bot", text: ruleBasedRespond(t) }]);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end">
      {open && (
        <div
          role="dialog"
          aria-label="ReganticStack assistant"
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
                  ReganticStack Assistant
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
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${m.role === "user"
                      ? "rounded-br-sm bg-accent text-white"
                      : "rounded-bl-sm border border-border bg-white text-slate-600"
                    }`}
                >
                  {m.text}
                </p>
              </div>
            ))}

            {/* streaming response */}
            {streamingText && (
              <div className="flex justify-start">
                <p className="max-w-[80%] rounded-2xl rounded-bl-sm border border-border bg-white px-3.5 py-2 text-sm leading-relaxed text-slate-600">
                  {streamingText}
                  <span className="ml-0.5 inline-block h-3 w-0.5 animate-pulse bg-accent" />
                </p>
              </div>
            )}

            {typing && !streamingText && (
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

            {msgs.length === 1 && !typing && (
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
              disabled={typing}
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-btn bg-accent text-white transition-colors hover:bg-accent-hover disabled:bg-accent/50 disabled:cursor-not-allowed"
              disabled={typing || !input.trim()}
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
