import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";
import { animeMutationSchema } from "@/lib/validators";
import { deleteAnime, getAnime, updateAnime } from "@/services/anime-service";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const anime = await getAnime(id);
  if (!anime) return NextResponse.json({ error: "Anime not found" }, { status: 404 });
  return NextResponse.json(anime);
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const anime = await updateAnime(id, animeMutationSchema.parse(body));
    return NextResponse.json(anime);
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json({ error: "Validation failed", issues: error.issues }, { status: 400 });
    }
    return NextResponse.json({ error: "Could not update anime" }, { status: 500 });
  }
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await deleteAnime(id);
  return NextResponse.json({ ok: true });
}
