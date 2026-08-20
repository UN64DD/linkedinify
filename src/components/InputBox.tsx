"use client";

import { useRef, useEffect } from "react";
import { X } from "lucide-react";

const MAX_CHARS = 500;

interface InputBoxProps {
  value: string;
  onChange: (value: string) => void;
  disabled: boolean;
}

export default function InputBox({ value, onChange, disabled }: InputBoxProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = "auto";
      el.style.height = `${Math.min(el.scrollHeight, 300)}px`;
    }
  }, [value]);

  const remaining = MAX_CHARS - value.length;
  const isOverLimit = remaining < 0;

  return (
    <div className="space-y-2">
      <label htmlFor="input-text" className="sr-only">
        Enter your sentence
      </label>
      <div className="relative">
        <textarea
          ref={textareaRef}
          id="input-text"
          rows={3}
          maxLength={MAX_CHARS + 50}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          placeholder='I finished my project and it works.'
          className="w-full resize-none rounded-xl border border-zinc-200 bg-white px-4 py-3 pr-10 text-base text-zinc-900 placeholder:text-zinc-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:border-blue-400 dark:focus:ring-blue-400/20"
          aria-describedby="char-count"
        />
        {value.length > 0 && !disabled && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute right-3 top-3 rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-300"
            aria-label="Clear input"
          >
            <X size={16} />
          </button>
        )}
      </div>
      <div
        id="char-count"
        className="flex justify-end text-xs"
        aria-live="polite"
      >
        <span
          className={
            isOverLimit
              ? "text-red-500"
              : remaining < 50
                ? "text-amber-500"
                : "text-zinc-400 dark:text-zinc-500"
          }
        >
          {value.length}/{MAX_CHARS}
        </span>
      </div>
    </div>
  );
}
