import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";
import { reviewSchema } from "@/lib/validators";
import { createReview, listReviews } from "@/services/user-library-service";

export async function GET(request: NextRequest) {
  return NextResponse.json(await listReviews(request.nextUrl.searchParams.get("animeId") ?? undefined));
}

export async function POST(request: NextRequest) {
  try {
    const review = await createReview(reviewSchema.parse(await request.json()));
    return NextResponse.json(review, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json({ error: "Validation failed", issues: error.issues }, { status: 400 });
    }
    return NextResponse.json({ error: "Could not save review" }, { status: 500 });
  }
}
