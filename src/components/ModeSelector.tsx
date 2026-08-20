"use client";

import {
  type TransformationMode,
  MODE_LABELS,
  MODE_DESCRIPTIONS,
} from "@/lib/prompts";
import { ChevronDown } from "lucide-react";
import { useRef, useState, useEffect } from "react";

const MODES = Object.keys(MODE_LABELS) as TransformationMode[];

interface ModeSelectorProps {
  value: TransformationMode;
  onChange: (mode: TransformationMode) => void;
  disabled: boolean;
}

export default function ModeSelector({
  value,
  onChange,
  disabled,
}: ModeSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="space-y-2">
      <label
        id="mode-label"
        className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
      >
        Mode
      </label>
      <div className="relative" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => !disabled && setIsOpen(!isOpen)}
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-labelledby="mode-label"
          className="flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-900 transition-colors hover:border-zinc-300 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:border-zinc-600 dark:focus:border-blue-400 dark:focus:ring-blue-400/20"
        >
          <span>{MODE_LABELS[value]}</span>
          <ChevronDown
            size={16}
            className={`text-zinc-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
          />
        </button>
        {isOpen && (
          <ul
            role="listbox"
            aria-labelledby="mode-label"
            className="absolute z-50 mt-1 max-h-64 w-full overflow-auto rounded-xl border border-zinc-200 bg-white p-1 shadow-lg dark:border-zinc-700 dark:bg-zinc-900"
          >
            {MODES.map((mode) => (
              <li key={mode} role="option" aria-selected={mode === value}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(mode);
                    setIsOpen(false);
                  }}
                  className={`w-full rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                    mode === value
                      ? "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
                      : "text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  }`}
                >
                  <div className="font-medium">{MODE_LABELS[mode]}</div>
                  <div className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    {MODE_DESCRIPTIONS[mode]}
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
