import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getTeachers } from "@/lib/data";
import { requireAuth } from "@/lib/api-auth";
import { TeacherInputSchema } from "@/lib/schemas";
import { encodeSubjects } from "@/lib/subjects";

export async function GET() {
  const teachers = await getTeachers();
  return NextResponse.json(teachers);
}

export async function POST(req: NextRequest) {
  const a = await requireAuth();
  if (!a.ok) return a.response;

  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }

  const parsed = TeacherInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed", issues: parsed.error.flatten() }, { status: 400 });
  }

  const { subjects, ...rest } = parsed.data;
  const teacher = await prisma.teacher.create({
    data: { ...rest, subjects: encodeSubjects(subjects) },
  });
  return NextResponse.json(teacher, { status: 201 });
}