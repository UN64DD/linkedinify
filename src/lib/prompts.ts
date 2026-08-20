export type TransformationMode =
  | "linkedin-ass"
  | "professional"
  | "humble-brag"
  | "startup-founder"
  | "corporate-manager"
  | "tech-bro"
  | "inspirational";

export const MODE_LABELS: Record<TransformationMode, string> = {
  "linkedin-ass": "LinkedIn Ass™",
  professional: "Professional",
  "humble-brag": "Humble Brag",
  "startup-founder": "Startup Founder",
  "corporate-manager": "Corporate Manager",
  "tech-bro": "Tech Bro",
  inspirational: "Inspirational",
};

export const MODE_DESCRIPTIONS: Record<TransformationMode, string> = {
  "linkedin-ass":
    "Maximum corporate buzzword energy. Every word screams thought leadership.",
  professional: "Polished and professional without becoming ridiculous.",
  "humble-brag":
    "Sound modest while subtly flexing every possible accomplishment.",
  "startup-founder":
    "Everything is a journey. Every task is building. Every moment is shipping.",
  "corporate-manager":
    "Transform every sentence into a strategic organizational initiative.",
  "tech-bro":
    "AI, scalability, architecture — the tech lexicon in full force.",
  "inspirational":
    "Turn ordinary events into an unnecessarily inspirational life lesson.",
};

export function getIntensityLabel(value: number): string {
  if (value <= 20) return "Subtle";
  if (value <= 40) return "Professional";
  if (value <= 60) return "Corporate";
  if (value <= 80) return "LinkedIn";
  return "LinkedIn AF";
}

const MODE_INSTRUCTIONS: Record<TransformationMode, string> = {
  "linkedin-ass":
    "You are going maximum LinkedIn energy. Use an excessive amount of corporate buzzwords: leverage, empower, ecosystem, strategic, transformative, innovative, impactful, synergy, scalable, growth mindset, deep dive,unpack,excited to share,game-changer,etc. Add emojis liberally. Make it sound like the most LinkedIn post ever written.",
  professional:
    "Make the sentence sound polished, refined, and professional. Elevate the language without crossing into parody. Use strong verbs and clear structure.",
  "humble-brag":
    "Sound genuinely modest and humble while subtly weaving in impressive details. Start with something understated, then casually drop something impressive. The key is false modesty.",
  "startup-founder":
    "Use startup and founder language. Words like: building, journey, solving problems, validating ideas, shipping, iteration, users, impact, traction, runway, MVP, product-market fit. Frame everything as part of an exciting entrepreneurial narrative.",
  "corporate-manager":
    "Make everything sound like a strategic organizational initiative. Use language like: aligning with our strategic vision, cross-functional collaboration, driving results, operational excellence, stakeholder engagement, key deliverables.",
  "tech-bro":
    "Use technology and startup terminology aggressively. Reference AI, scalability, architecture, iteration, deployment, optimization, innovation, full-stack, cloud-native, microservices, even when they barely apply.",
  "inspirational":
    "Turn the sentence into an unnecessarily inspirational LinkedIn lesson about life, growth, resilience, or success. Add a philosophical reflection. End with a motivational takeaway that makes readers question their own life choices.",
};

function getIntensityInstruction(intensity: number): string {
  if (intensity <= 15) {
    return "Keep the language very close to the original. Make only minimal adjustments — slightly more polished wording, maybe one mildly professional touch. The output should read almost normally.";
  }
  if (intensity <= 35) {
    return "Make modest improvements to the language. Use slightly more professional phrasing and maybe one or two elevated words, but keep it grounded and natural.";
  }
  if (intensity <= 55) {
    return "Moderately elevate the language. Use professional phrasing, a few buzzwords, and structure it like a decent LinkedIn post. Some corporate flavor but still reasonable.";
  }
  if (intensity <= 75) {
    return "Significantly elevate the language. Use multiple buzzwords, corporate phrasing, and LinkedIn-style sentence structures. Make it sound like a genuine LinkedIn post from someone who drinks the Kool-Aid.";
  }
  if (intensity <= 90) {
    return "Go heavy on corporate language. Pack in buzzwords, use dramatic phrasing, add emojis, and structure it like an overly enthusiastic LinkedIn post. This should make people cringe slightly.";
  }
  return "MAXIMUM LINKEDIN ENERGY. Every possible buzzword. Excessive emojis. Dramatic opening. Over-the-top enthusiasm. Make it sound like the most unhinged LinkedIn post imaginable. The kind of post that gets screenshotted and shared on r/linkedinlunatics.";
}

export function buildPrompt(
  text: string,
  mode: TransformationMode,
  intensity: number,
): string {
  const modeInstruction = MODE_INSTRUCTIONS[mode];
  const intensityInstruction = getIntensityInstruction(intensity);

  return `You are LinkedInify, an AI that transforms ordinary sentences into exaggerated LinkedIn-style language.

RULES:
- Preserve the ORIGINAL MEANING of the sentence exactly.
- Do NOT invent achievements, companies, statistics, job titles, metrics, experiences, or any facts not present in the original.
- Do NOT fabricate information.
- Exaggerate the LANGUAGE, not the FACTS.
- Keep names, technologies, products, and factual details exactly as they appear in the original.
- Do not add people, places, or events that were not mentioned.

MODE: ${modeInstruction}

INTENSITY: ${intensityInstruction} (on a scale of 0-100, the current intensity is ${intensity})

USER INPUT:
"${text}"

Respond with ONLY a JSON object in this exact format, no markdown, no extra text:
{"result": "the transformed sentence", "score": a number from 0-100 representing how strongly the output resembles exaggerated LinkedIn language}

The score should correlate with the intensity level — higher intensity = higher score, but also factor in how well the output matches the mode.`;
}
