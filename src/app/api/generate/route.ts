import { NextResponse } from "next/server";
import { generateLinkedInText, type GenerateRequest } from "@/lib/ai";
import {
  type TransformationMode,
  MODE_LABELS,
} from "@/lib/prompts";

const VALID_MODES = Object.keys(MODE_LABELS) as TransformationMode[];
const MAX_TEXT_LENGTH = 500;
const MIN_TEXT_LENGTH = 1;

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request body" },
        { status: 400 },
      );
    }

    const { text, mode, intensity } = body as Record<string, unknown>;

    if (typeof text !== "string" || text.trim().length < MIN_TEXT_LENGTH) {
      return NextResponse.json(
        { error: "Please provide some text to LinkedInify." },
        { status: 400 },
      );
    }

    if (text.length > MAX_TEXT_LENGTH) {
      return NextResponse.json(
        { error: `Text must be ${MAX_TEXT_LENGTH} characters or fewer.` },
        { status: 400 },
      );
    }

    if (typeof mode !== "string" || !VALID_MODES.includes(mode as TransformationMode)) {
      return NextResponse.json(
        { error: `Invalid mode. Must be one of: ${VALID_MODES.join(", ")}` },
        { status: 400 },
      );
    }

    if (
      typeof intensity !== "number" ||
      intensity < 0 ||
      intensity > 100 ||
      !Number.isInteger(intensity)
    ) {
      return NextResponse.json(
        { error: "Intensity must be an integer between 0 and 100." },
        { status: 400 },
      );
    }

    const request: GenerateRequest = {
      text: text.trim(),
      mode: mode as TransformationMode,
      intensity,
    };

    const result = await generateLinkedInText(request);

    return NextResponse.json(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown error occurred";

    if (message.includes("AI_API_KEY") || message.includes("environment variable")) {
      return NextResponse.json(
        { error: "AI service is not configured. Set AI_API_KEY in your .env.local file." },
        { status: 503 },
      );
    }

    if (message.includes("Rate limit")) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a moment and try again." },
        { status: 429 },
      );
    }

    if (message.includes("Invalid API key")) {
      return NextResponse.json(
        { error: "AI service configuration error. Please check the API key." },
        { status: 503 },
      );
    }

    console.error("Generate API error:", error);
    return NextResponse.json(
      { error: "Something went wrong while LinkedInifying that sentence. Try again." },
      { status: 500 },
    );
  }
}
