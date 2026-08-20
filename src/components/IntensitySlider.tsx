"use client";

import { getIntensityLabel } from "@/lib/prompts";

interface IntensitySliderProps {
  value: number;
  onChange: (value: number) => void;
  disabled: boolean;
}

export default function IntensitySlider({
  value,
  onChange,
  disabled,
}: IntensitySliderProps) {
  const label = getIntensityLabel(value);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label
          htmlFor="intensity"
          className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
        >
          Intensity
        </label>
        <span className="text-sm text-zinc-500 dark:text-zinc-400">
          {label}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-xs text-zinc-400 dark:text-zinc-500 shrink-0">
          Normal
        </span>
        <input
          id="intensity"
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          disabled={disabled}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={value}
          aria-valuetext={`${value}%, ${label}`}
          className="h-2 flex-1 cursor-pointer appearance-none rounded-full bg-zinc-200 dark:bg-zinc-700 accent-blue-500 disabled:cursor-not-allowed disabled:opacity-50 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-blue-500 [&::-webkit-slider-thumb]:shadow-md [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-blue-500 [&::-moz-range-thumb]:shadow-md"
        />
        <span className="text-xs text-zinc-400 dark:text-zinc-500 shrink-0">
          LinkedIn AF
        </span>
      </div>
      <div className="text-center">
        <span className="inline-block rounded-full bg-zinc-100 px-3 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
          {value}
        </span>
      </div>
    </div>
  );
}
