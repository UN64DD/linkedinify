"use client";

interface LinkedInScoreProps {
  score: number;
}

const BREAKDOWN = [
  { label: "Buzzword Energy", icon: "🚀", factor: 0.35 },
  { label: "Corporate Energy", icon: "💼", factor: 0.3 },
  { label: "Engagement Bait", icon: "📈", factor: 0.2 },
  { label: "Actual Information", icon: "🧠", factor: 0.15 },
] as const;

function BarSegment({ percentage }: { percentage: number }) {
  return (
    <div className="h-2 w-full rounded-full bg-zinc-200 dark:bg-zinc-700">
      <div
        className="h-2 rounded-full bg-blue-500 transition-all duration-700"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}

export default function LinkedInScore({ score }: LinkedInScoreProps) {
  return (
    <div className="space-y-4">
      <div className="text-center">
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
          LinkedIn-ness Score
        </p>
        <p className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
          {score}<span className="text-lg font-normal text-zinc-400">/100</span>
        </p>
      </div>
      <div className="space-y-3">
        {BREAKDOWN.map(({ label, icon, factor }) => {
          const percentage = Math.min(100, Math.round(score * factor * (1 + (1 - factor)) * 1.1));
          return (
            <div key={label} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-600 dark:text-zinc-400">
                  {icon} {label}
                </span>
                <span className="text-zinc-400 dark:text-zinc-500">
                  {percentage}%
                </span>
              </div>
              <BarSegment percentage={percentage} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
