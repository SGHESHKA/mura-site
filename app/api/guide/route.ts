import Anthropic from "@anthropic-ai/sdk";
import { search } from "@/lib/knowledge";
import type { Lang } from "@/lib/i18n";

/**
 * AI Жолсерік server endpoint.
 * - GET reports whether an AI key is configured (never exposes the key).
 * - POST retrieves verified passages from the local knowledge base and asks Claude
 *   to answer ONLY from them. Without ANTHROPIC_API_KEY it returns 503 and the
 *   client stays in its clearly-labelled offline mode.
 */
const configured = () => Boolean(process.env.ANTHROPIC_API_KEY);

export async function GET() {
  return Response.json({ ai: configured() });
}

const LANG_NAME: Record<Lang, string> = { kk: "Kazakh", en: "English", ru: "Russian" };

export async function POST(req: Request) {
  if (!configured()) return Response.json({ error: "offline" }, { status: 503 });

  let body: { question?: unknown; lang?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }
  const question = typeof body.question === "string" ? body.question.slice(0, 500).trim() : "";
  const lang: Lang = body.lang === "en" || body.lang === "ru" ? body.lang : "kk";
  if (!question) return Response.json({ error: "empty" }, { status: 400 });

  const hits = search(question, lang, 4);
  const sources = hits.map((h) => ({ title: h.doc.title[lang], href: h.doc.href }));
  if (!hits.length) return Response.json({ answer: null, sources: [] });

  const context = hits.map((h, i) => `[${i + 1}] ${h.doc.title[lang]}\n${h.doc.body[lang]}`).join("\n\n");

  const client = new Anthropic();
  try {
    const response = await client.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 1024,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "low" },
      system:
        `You are AI Zholserik, the cultural guide of MURA, a Kazakh digital heritage museum. ` +
        `Answer in ${LANG_NAME[lang]}, in 1–3 short sentences, using ONLY the verified passages provided. ` +
        `If the passages do not contain the answer, say so briefly. Do not invent facts, dates or names.`,
      messages: [{ role: "user", content: `Verified passages:\n\n${context}\n\nQuestion: ${question}` }],
    });
    if (response.stop_reason === "refusal") return Response.json({ answer: null, sources });
    const answer = response.content
      .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
      .map((b) => b.text)
      .join("")
      .trim();
    return Response.json({ answer: answer || null, sources });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) return Response.json({ error: "rate_limited" }, { status: 429 });
    if (error instanceof Anthropic.APIError) return Response.json({ error: "upstream" }, { status: 502 });
    return Response.json({ error: "unknown" }, { status: 500 });
  }
}
