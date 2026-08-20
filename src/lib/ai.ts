import { buildPrompt, type TransformationMode } from "./prompts";

const AI_API_URL = "https://api.openai.com/v1/chat/completions";

export interface GenerateRequest {
  text: string;
  mode: TransformationMode;
  intensity: number;
}

export interface GenerateResponse {
  result: string;
  score: number;
}

function getApiKey(): string | null {
  return process.env.AI_API_KEY ?? null;
}

function isValidScore(score: unknown): score is number {
  return typeof score === "number" && score >= 0 && score <= 100;
}

function isValidResult(result: unknown): result is string {
  return typeof result === "string" && result.trim().length > 0;
}

function parseAIResponse(raw: string): GenerateResponse {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        parsed = JSON.parse(jsonMatch[0]);
      } catch {
        throw new Error("Could not parse AI response as JSON");
      }
    } else {
      throw new Error("No JSON found in AI response");
    }
  }

  if (
    typeof parsed !== "object" ||
    parsed === null ||
    !("result" in parsed) ||
    !("score" in parsed)
  ) {
    throw new Error("AI response missing required fields (result, score)");
  }

  const obj = parsed as Record<string, unknown>;

  if (!isValidResult(obj.result)) {
    throw new Error("AI response 'result' must be a non-empty string");
  }

  if (!isValidScore(obj.score)) {
    throw new Error("AI response 'score' must be a number between 0 and 100");
  }

  return {
    result: (obj.result as string).trim(),
    score: obj.score as number,
  };
}

export async function generateLinkedInText(
  request: GenerateRequest,
): Promise<GenerateResponse> {
  const apiKey = getApiKey();

  if (!apiKey) {
    throw new Error(
      "AI_API_KEY environment variable is not configured. Set it in your .env.local file.",
    );
  }

  const prompt = buildPrompt(request.text, request.mode, request.intensity);

  const response = await fetch(AI_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.8,
      max_tokens: 1024,
    }),
  });

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error("Rate limit exceeded. Please wait a moment and try again.");
    }
    if (response.status === 401) {
      throw new Error(
        "Invalid API key. Check your AI_API_KEY environment variable.",
      );
    }
    throw new Error(`AI API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();

  const content = data?.choices?.[0]?.message?.content;
  if (!content || typeof content !== "string") {
    throw new Error("Unexpected AI response structure");
  }

  return parseAIResponse(content);
}
