import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";
import { favoriteSchema } from "@/lib/validators";
import { addFavorite, listFavorites, removeFavorite } from "@/services/user-library-service";

export async function GET() {
  return NextResponse.json(await listFavorites());
}

export async function POST(request: NextRequest) {
  try {
    const favorite = await addFavorite(favoriteSchema.parse(await request.json()));
    return NextResponse.json(favorite, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json({ error: "Validation failed", issues: error.issues }, { status: 400 });
    }
    return NextResponse.json({ error: "Could not add favorite" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const animeId = request.nextUrl.searchParams.get("animeId");
  if (!animeId) return NextResponse.json({ error: "animeId is required" }, { status: 400 });
  await removeFavorite(animeId);
  return NextResponse.json({ ok: true });
}
