import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slugify";

export async function GET() {
  return NextResponse.json(await prisma.studio.findMany({ orderBy: { name: "asc" } }));
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const name = String(body.name ?? "").trim();
  if (name.length < 2) return NextResponse.json({ error: "Name is required" }, { status: 400 });
  const studio = await prisma.studio.upsert({
    where: { slug: slugify(name) },
    update: { name },
    create: { name, slug: slugify(name) }
  });
  return NextResponse.json(studio, { status: 201 });
}
