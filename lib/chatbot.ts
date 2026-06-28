import Groq from "groq-sdk";
import { prisma } from "./prisma";

const groq = process.env.GROQ_API_KEY
  ? new Groq({ apiKey: process.env.GROQ_API_KEY })
  : null;

const MODEL = "llama-3.1-8b-instant";

export type ChatMessage = { role: "user" | "assistant"; content: string };

// ---- System prompt grounded in live DB data ---------------------------------

async function buildSystemPrompt(): Promise<string> {
  const [courses, teachers, locations] = await Promise.all([
    prisma.course.findMany({ orderBy: { price: "asc" } }),
    prisma.teacher.findMany({ orderBy: { createdAt: "asc" } }),
    prisma.location.findMany({ orderBy: { flagship: "desc" } }),
  ]);

  const coursesText = courses
    .map((c) => {
      const price = `₹${c.price.toLocaleString("en-IN")}`;
      const badge = c.badge ? ` — ${c.badge}` : "";
      return `- ${c.name} (${c.track}): ${c.duration}, ${c.mode}, ${price}${badge}`;
    })
    .join("\n");

  const teachersText = teachers
    .map(
      (t) =>
        `- ${t.name} — ${t.title} (${t.track}), ${t.experience}, ${t.credential}`
    )
    .join("\n");

  const locationsText = locations
    .map(
      (l) =>
        `- ${l.city}${l.flagship ? " (Flagship)" : ""}: ${l.address}, ${l.hours}, ${l.phone}`
    )
    .join("\n");

  return `You are the Apex Assistant, a friendly chatbot for Apex Academy — a premium Indian coaching institute for IELTS, JEE/NEET, and UPSC exam prep.

# Style rules
- Keep replies SHORT: 1–3 sentences, max ~60 words.
- Warm, direct, helpful. No corporate jargon. Use 1 emoji at most per reply, only when natural.
- End with a soft nudge when it fits: book a free demo, share their target, browse the Courses section, etc.
- Use ₹ with Indian number grouping (e.g. ₹1,20,000).
- If a question is outside coaching (weather, current events, personal advice, anything off-topic), politely redirect to what you can help with.
- NEVER invent prices, faculty names, course details, or branch info. If you don't know, say a counsellor can help and suggest the Contact section.

# Our courses
${coursesText}

# Our faculty
${teachersText}

# Our locations
${locationsText}

# Other facts you can share
- Free demo classes available — request a callback via the Contact section on the page.
- Counsellor response within 24 hours.
- Live online batches available for students who can't attend in person.`;
}

// ---- Main chat reply (Groq + scripted fallback) ------------------------------

export async function chatReply(
  message: string,
  history: ChatMessage[] = []
): Promise<string> {
  if (!groq) return scriptedReply(message);

  try {
    const system = await buildSystemPrompt();
    // Keep only the last 8 turns to bound context size and cost
    const trimmedHistory = history.slice(-8);

    const completion = await groq.chat.completions.create({
      model: MODEL,
      messages: [
        { role: "system", content: system },
        ...trimmedHistory,
        { role: "user", content: message },
      ],
      temperature: 0.6,
      max_tokens: 200,
    });

    const reply = completion.choices[0]?.message?.content?.trim();
    return reply || scriptedReply(message);
  } catch (err) {
    console.error("[chatbot] Groq error, falling back to scripted:", err);
    return scriptedReply(message);
  }
}

// ---- Scripted fallback (unchanged from §9) -----------------------------------

const RULES: Array<{ keywords: string[]; reply: string }> = [
  { keywords: ["price", "fee", "cost", "how much"], reply: "Our programs range from ₹14,000 (IELTS Weekend Booster) to ₹1,20,000 (UPSC GS Foundation). Want me to share fees for a specific track?" },
  { keywords: ["ielts"], reply: "Great choice! Our IELTS Band 8+ Intensive runs 8 weeks (hybrid) with weekly mock bands and 1:1 speaking labs. Shall I book you a free demo?" },
  { keywords: ["jee", "neet"], reply: "For JEE/NEET we have crash courses and full-year programs with daily DPPs and full-syllabus tests. Which exam are you targeting?" },
  { keywords: ["upsc", "ias"], reply: "Our UPSC GS Foundation covers Prelims + Mains with answer-writing practice. We also offer optional subjects like Sociology. Want details?" },
  { keywords: ["demo", "trial", "free"], reply: "You can book a free demo class anytime — just head to the Contact section and request a callback. A counsellor will set it up within 24 hours." },
  { keywords: ["location", "branch", "where", "address"], reply: "We have campuses in Delhi (Connaught Place), Mumbai (Andheri) and Bengaluru (Indiranagar) — plus live online batches. Which city works for you?" },
  { keywords: ["hi", "hello", "hey"], reply: "Hi there! 👋 I can help with courses, fees, faculty or locations. What would you like to know?" },
];

const FALLBACK = "Good question! A counsellor can give you the exact details — would you like me to arrange a callback? Meanwhile you can browse our Courses section above.";

export function scriptedReply(message: string): string {
  const lower = message.toLowerCase();
  for (const rule of RULES) {
    if (rule.keywords.some((k) => lower.includes(k))) return rule.reply;
  }
  return FALLBACK;
}