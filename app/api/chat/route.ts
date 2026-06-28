import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { chatReply } from "@/lib/chatbot";

const HistorySchema = z
  .array(
    z.object({
      role: z.enum(["user", "assistant"]),
      content: z.string().max(2000),
    })
  )
  .max(20)
  .optional();

const ChatSchema = z.object({
  message: z.string().trim().min(1).max(2000),
  history: HistorySchema,
});

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = ChatSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid message" }, { status: 400 });
  }

  const reply = await chatReply(parsed.data.message, parsed.data.history ?? []);
  return NextResponse.json({ reply });
}