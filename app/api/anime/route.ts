import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";
import { animeMutationSchema, animeQuerySchema } from "@/lib/validators";
import { createAnime, listAnime } from "@/services/anime-service";

export async function GET(request: NextRequest) {
  const params = Object.fromEntries(request.nextUrl.searchParams);
  const filters = animeQuerySchema.parse(params);
  const result = await listAnime(filters);
  return NextResponse.json(result);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const anime = await createAnime(animeMutationSchema.parse(body));
    return NextResponse.json(anime, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json({ error: "Validation failed", issues: error.issues }, { status: 400 });
    }
    return NextResponse.json({ error: "Could not create anime" }, { status: 500 });
  }
}
