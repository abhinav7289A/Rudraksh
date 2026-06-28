import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCourses } from "@/lib/data";
import { requireAuth } from "@/lib/api-auth";
import { CourseInputSchema } from "@/lib/schemas";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const track = searchParams.get("track") ?? undefined;
  const courses = await getCourses(track);
  return NextResponse.json(courses);
}

export async function POST(req: NextRequest) {
  const a = await requireAuth();
  if (!a.ok) return a.response;

  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }

  const parsed = CourseInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed", issues: parsed.error.flatten() }, { status: 400 });
  }

  const course = await prisma.course.create({ data: parsed.data });
  return NextResponse.json(course, { status: 201 });
}