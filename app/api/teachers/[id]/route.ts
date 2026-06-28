import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/api-auth";
import { TeacherPatchSchema } from "@/lib/schemas";
import { encodeSubjects } from "@/lib/subjects";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const a = await requireAuth();
  if (!a.ok) return a.response;

  const { id } = await params;
  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }

  const parsed = TeacherPatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed", issues: parsed.error.flatten() }, { status: 400 });
  }

  const { subjects, ...rest } = parsed.data;
  const data: Record<string, unknown> = { ...rest };
  if (subjects) data.subjects = encodeSubjects(subjects);

  try {
    const teacher = await prisma.teacher.update({ where: { id }, data });
    return NextResponse.json(teacher);
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const a = await requireAuth();
  if (!a.ok) return a.response;

  const { id } = await params;
  try {
    await prisma.teacher.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}