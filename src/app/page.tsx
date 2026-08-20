"use client";

import { useState, useCallback } from "react";
import Hero from "@/components/Hero";
import InputBox from "@/components/InputBox";
import ModeSelector from "@/components/ModeSelector";
import IntensitySlider from "@/components/IntensitySlider";
import GenerateButton from "@/components/GenerateButton";
import ResultCard from "@/components/ResultCard";
import Examples from "@/components/Examples";
import { type TransformationMode } from "@/lib/prompts";

interface Result {
  result: string;
  score: number;
}

export default function Home() {
  const [text, setText] = useState("");
  const [mode, setMode] = useState<TransformationMode>("linkedin-ass");
  const [intensity, setIntensity] = useState(75);
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!text.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: text.trim(),
          mode,
          intensity,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Something went wrong. Try again.",
        );
      }

      setResult(data);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong while LinkedInifying that sentence. Try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [text, mode, intensity]);

  const handleRegenerate = useCallback(() => {
    handleGenerate();
  }, [handleGenerate]);

  return (
    <div className="mx-auto min-h-screen max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <Hero />

      <section className="mb-10 space-y-6">
        <InputBox
          value={text}
          onChange={setText}
          disabled={loading}
        />
        <ModeSelector
          value={mode}
          onChange={setMode}
          disabled={loading}
        />
        <IntensitySlider
          value={intensity}
          onChange={setIntensity}
          disabled={loading}
        />
        <GenerateButton
          onClick={handleGenerate}
          disabled={!text.trim()}
          loading={loading}
        />
      </section>

      {error && (
        <div
          role="alert"
          className="mb-8 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400"
        >
          {error}
        </div>
      )}

      {result && (
        <section className="mb-10">
          <ResultCard
            result={result.result}
            score={result.score}
            onRegenerate={handleRegenerate}
            loading={loading}
          />
        </section>
      )}

      <section className="border-t border-zinc-200 pt-10 dark:border-zinc-800">
        <Examples />
      </section>

      <footer className="mt-12 border-t border-zinc-200 pt-6 text-center text-xs text-zinc-400 dark:border-zinc-800 dark:text-zinc-500">
        LinkedInify &mdash; Because every sentence deserves a growth mindset.
      </footer>
    </div>
  );
}
