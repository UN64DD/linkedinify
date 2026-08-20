const EXAMPLES = [
  {
    normal: "I fixed a bug in my project.",
    linkedin:
      "🚀 Excited to share another milestone in my development journey as I successfully identified and resolved a critical issue, reinforcing the importance of continuous learning, problem-solving, and iterative improvement.",
  },
  {
    normal: "I went to the gym.",
    linkedin:
      "💪 Invested in myself today by prioritizing consistency, discipline, and continuous improvement — because meaningful growth happens one repetition at a time.",
  },
  {
    normal: "I joined a new team at work.",
    linkedin:
      "🎉 Thrilled to announce that I have embarked on an exciting new chapter, aligning with an incredible team of passionate professionals to drive innovation, foster cross-functional collaboration, and deliver transformative impact at scale.",
  },
];

export default function Examples() {
  return (
    <section className="space-y-6">
      <h2 className="text-center text-xl font-semibold text-zinc-900 dark:text-zinc-50">
        How It Works
      </h2>
      <div className="grid gap-6 sm:grid-cols-3">
        {EXAMPLES.map((example, i) => (
          <div
            key={i}
            className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900"
          >
            <p className="mb-1 text-xs font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              Normal
            </p>
            <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
              &ldquo;{example.normal}&rdquo;
            </p>
            <p className="mb-1 text-xs font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              LinkedIn
            </p>
            <p className="text-sm text-zinc-700 dark:text-zinc-300">
              &ldquo;{example.linkedin}&rdquo;
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
