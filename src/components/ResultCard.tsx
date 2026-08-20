"use client";

import { useState, useEffect } from "react";
import { Copy, RefreshCw, Check } from "lucide-react";
import LinkedInScore from "./LinkedInScore";

interface ResultCardProps {
  result: string;
  score: number;
  onRegenerate: () => void;
  loading: boolean;
}

export default function ResultCard({
  result,
  score,
  onRegenerate,
  loading,
}: ResultCardProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copied]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = result;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
    }
  }

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
      <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
        Your Result
      </h2>

      <blockquote className="mb-4 rounded-xl bg-zinc-50 p-4 text-base leading-relaxed text-zinc-700 italic dark:bg-zinc-800 dark:text-zinc-300">
        &ldquo;{result}&rdquo;
      </blockquote>

      <div className="mb-4 text-xs text-zinc-400 dark:text-zinc-500">
        {result.length} characters
      </div>

      <div className="mb-6">
        <LinkedInScore score={score} />
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={handleCopy}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700 dark:focus:ring-offset-zinc-900"
        >
          {copied ? (
            <>
              <Check size={16} className="text-green-500" />
              Copied!
            </>
          ) : (
            <>
              <Copy size={16} />
              Copy
            </>
          )}
        </button>
        <button
          type="button"
          onClick={onRegenerate}
          disabled={loading}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700 dark:focus:ring-offset-zinc-900"
        >
          <RefreshCw
            size={16}
            className={loading ? "animate-spin" : ""}
          />
          Regenerate
        </button>
      </div>
    </div>
  );
}
