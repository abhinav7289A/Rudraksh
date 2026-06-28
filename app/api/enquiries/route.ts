import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { TRACKS } from "@/lib/tracks";
import { requireAuth } from "@/lib/api-auth";

const trackValues = [...TRACKS] as [string, ...string[]];

const EnquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  track: z.enum(trackValues),
  message: z.string().trim().min(5).max(2000),
});

export async function POST(req: NextRequest) {
  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }

  const parsed = EnquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed", issues: parsed.error.flatten() }, { status: 400 });
  }

  const enquiry = await prisma.enquiry.create({ data: parsed.data });
  return NextResponse.json(enquiry, { status: 201 });
}

export async function GET() {
  const a = await requireAuth();
  if (!a.ok) return a.response;

  const enquiries = await prisma.enquiry.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(enquiries);
}