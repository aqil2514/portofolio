import { NextRequest, NextResponse } from "next/server";
import { OpenRouter } from "@openrouter/sdk";
import type { ChatMessages } from "@openrouter/sdk/models/chatmessages.js";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { buildSystemPrompt, buildProjectDetail } from "@/data/getSystemPrompt";
import { matchProjects } from "@/data/matchProjects";
import { describeModelError, shouldTryNextModel } from "@/lib/chatFallback";

export const runtime = "nodejs";

const MAX_HISTORY = 10;

// One slow or stuck provider shouldn't use up the whole request. The SDK's own
// retries are off: by default it retries 5xx on the same model for up to an
// hour, which would stop the fallback list from ever being reached.
const MODEL_TIMEOUT_MS = 20_000;

const ALL_MODELS_EXHAUSTED = "ALL_MODELS_EXHAUSTED";

const PRIMARY_MODEL =
  process.env.OPENROUTER_MODEL ?? "google/gemma-4-31b-it:free";

// Free models from different upstream providers, so one provider's outage
// or rate limit doesn't take them all down. `openrouter/free` is last: it
// picks any free model that is up at the moment.
const FALLBACK_MODELS = [
  "z-ai/glm-5.3-flash:free",
  "nvidia/nemotron-3.5-lightning:free",
  "google/gemma-4-26b-a4b-it:free",
  "z-ai/glm-5.3:free",
  "openrouter/free",
];

const client = new OpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});

const SYSTEM_PROMPT = buildSystemPrompt();

function hasUpstashConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) return false;
  if (!url.startsWith("https://")) return false;
  if (token.startsWith("UPSTASH_")) return false;
  return true;
}

const ratelimit = hasUpstashConfig()
  ? new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(15, "1 h"),
      prefix: "portfolio-chat",
    })
  : null;

if (!ratelimit) {
  console.warn("Upstash not configured — /api/chat is running without rate limiting.");
}

type ChatCompletion = { choices: Array<{ message: { content?: string | null } }> };

async function sendWithFallback(
  messages: ChatMessages[],
  systemPrompt: string,
): Promise<string> {
  const modelsToTry = [...new Set([PRIMARY_MODEL, ...FALLBACK_MODELS])];

  for (const model of modelsToTry) {
    try {
      const result = await client.chat.send({
        chatRequest: {
          model,
          messages: [{ role: "system", content: systemPrompt }, ...messages],
          // Some free models always reason, and reasoning counts toward
          // maxTokens; low effort leaves room for the actual answer.
          maxTokens: 1500,
          reasoning: { effort: "low" },
          temperature: 0.2,
        },
      }, { timeoutMs: MODEL_TIMEOUT_MS, retries: { strategy: "none" } });
      const completion = result as ChatCompletion;
      const content = completion.choices[0]?.message?.content?.trim();

      if (!content) {
        console.warn(`Model ${model} returned an empty reply, trying next...`);
        continue;
      }

      return content;
    } catch (err: unknown) {
      if (shouldTryNextModel(err)) {
        console.warn(
          `Model ${model} failed (${describeModelError(err)}), trying next...`,
        );
        continue;
      }
      throw err;
    }
  }

  throw new Error(ALL_MODELS_EXHAUSTED);
}

export async function POST(req: NextRequest) {
  try {
    if (ratelimit) {
      const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anonymous";
      try {
        const { success } = await ratelimit.limit(ip);
        if (!success) {
          return NextResponse.json(
            { error: "Too many messages. Please try again later." },
            { status: 429 },
          );
        }
      } catch (err) {
        console.error("Rate limit check failed, allowing request:", err);
      }
    }

    const { messages } = await req.json();

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "Invalid messages" }, { status: 400 });
    }

    const history = messages.slice(-MAX_HISTORY);

    const lastUserMessage = [...history]
      .reverse()
      .find((m) => m?.role === "user")?.content;
    const detail =
      typeof lastUserMessage === "string"
        ? buildProjectDetail(matchProjects(lastUserMessage))
        : "";

    const reply = await sendWithFallback(history, SYSTEM_PROMPT + detail);
    return NextResponse.json({ reply });
  } catch (err) {
    console.error("Chat route error:", err);

    if (err instanceof Error && err.message === ALL_MODELS_EXHAUSTED) {
      return NextResponse.json(
        {
          error:
            "The assistant is busy right now. Please try again in a moment, or reach Aqil directly at muhamadaqil383@gmail.com.",
        },
        { status: 503 },
      );
    }

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
