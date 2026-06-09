import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";
import { reviewSchema } from "@/lib/validators";
import { deleteReview, updateReview } from "@/services/user-library-service";

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const review = await updateReview(id, reviewSchema.parse(await request.json()));
    return NextResponse.json(review);
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json({ error: "Validation failed", issues: error.issues }, { status: 400 });
    }
    return NextResponse.json({ error: "Could not update review" }, { status: 500 });
  }
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await deleteReview(id);
  return NextResponse.json({ ok: true });
}
