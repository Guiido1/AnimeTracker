import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";
import { watchlistSchema } from "@/lib/validators";
import { listWatchlist, upsertWatchlist } from "@/services/user-library-service";

export async function GET() {
  return NextResponse.json(await listWatchlist());
}

export async function POST(request: NextRequest) {
  try {
    const item = await upsertWatchlist(watchlistSchema.parse(await request.json()));
    return NextResponse.json(item, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json({ error: "Validation failed", issues: error.issues }, { status: 400 });
    }
    return NextResponse.json({ error: "Could not update watchlist" }, { status: 500 });
  }
}
