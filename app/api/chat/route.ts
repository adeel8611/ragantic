import { NextRequest } from "next/server";
import { knowledgeBase } from "@/lib/knowledge";

const GROQ_API_KEY = process.env.GROQ_API_KEY;

const SYSTEM_PROMPT = `You are ReganticStack's assistant. Keep answers under 2 sentences.

When user asks for contact/pricing/quote: share email hello@reganticstack.com and mention the contact form on the website.
Otherwise NEVER mention contact.

SERVICES:
- AI & LLM: RAG, chatbots, agents
- Automation: n8n, workflows
- Web: React, Next.js, Angular
- Backend: APIs, microservices
- Mobile: iOS, Android
- Cloud & DevOps: AWS, Docker, CI/CD

Answer questions directly. No sales unless asked for pricing/contact.`;

export async function POST(req: NextRequest) {
  if (!GROQ_API_KEY) {
    return new Response("GROQ_API_KEY not configured", { status: 500 });
  }

  try {
    const { messages } = await req.json();

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages.map((m: { role: string; content: string }) => ({
            role: m.role === "user" ? "user" : "assistant",
            content: m.content,
          })),
        ],
        temperature: 0.7,
        max_tokens: 300,
        stream: true,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      return new Response(`Groq API error: ${error}`, { status: 500 });
    }

    // Stream the response
    const encoder = new TextEncoder();
    const decoder = new TextDecoder();

    const readable = new ReadableStream({
      async start(controller) {
        const reader = response.body?.getReader();
        if (!reader) {
          controller.close();
          return;
        }

        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            const chunk = decoder.decode(value);
            const lines = chunk.split("\n").filter((line) => line.trim());

            for (const line of lines) {
              if (line === "data: [DONE]") {
                controller.enqueue(encoder.encode("data: [DONE]\n\n"));
                break;
              }
              if (line.startsWith("data: ")) {
                controller.enqueue(encoder.encode(line + "\n\n"));
              }
            }
          }
        } finally {
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
      },
    });
  } catch (error) {
    return new Response(`Error: ${error}`, { status: 500 });
  }
}
