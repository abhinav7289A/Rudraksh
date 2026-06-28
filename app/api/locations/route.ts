import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getLocations } from "@/lib/data";
import { requireAuth } from "@/lib/api-auth";
import { LocationInputSchema } from "@/lib/schemas";

export async function GET() {
  const locations = await getLocations();
  return NextResponse.json(locations);
}

export async function POST(req: NextRequest) {
  const a = await requireAuth();
  if (!a.ok) return a.response;

  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }

  const parsed = LocationInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed", issues: parsed.error.flatten() }, { status: 400 });
  }

  const location = await prisma.location.create({ data: parsed.data });
  return NextResponse.json(location, { status: 201 });
}