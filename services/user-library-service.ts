import { prisma } from "@/lib/prisma";
import { getDemoUserId } from "@/lib/demo-user";
import { favoriteSchema, reviewSchema, watchlistSchema } from "@/lib/validators";
import { z } from "zod";

export async function listFavorites() {
  const userId = await getDemoUserId();
  return prisma.favorite.findMany({
    where: { userId },
    include: { anime: { include: { genres: { include: { genre: true } }, studios: { include: { studio: true } }, reviews: { select: { rating: true } } } } },
    orderBy: { createdAt: "desc" }
  });
}

export async function addFavorite(payload: z.infer<typeof favoriteSchema>) {
  const userId = await getDemoUserId();
  const data = favoriteSchema.parse(payload);
  return prisma.favorite.upsert({
    where: { userId_animeId: { userId, animeId: data.animeId } },
    update: {},
    create: { userId, animeId: data.animeId }
  });
}

export async function removeFavorite(animeId: string) {
  const userId = await getDemoUserId();
  return prisma.favorite.delete({ where: { userId_animeId: { userId, animeId } } });
}

export async function listWatchlist() {
  const userId = await getDemoUserId();
  return prisma.watchlist.findMany({
    where: { userId },
    include: { anime: true },
    orderBy: { updatedAt: "desc" }
  });
}

export async function upsertWatchlist(payload: z.infer<typeof watchlistSchema>) {
  const userId = await getDemoUserId();
  const data = watchlistSchema.parse(payload);
  return prisma.watchlist.upsert({
    where: { userId_animeId: { userId, animeId: data.animeId } },
    update: {
      status: data.status,
      episodesWatched: data.episodesWatched,
      personalScore: data.personalScore,
      notes: data.notes
    },
    create: { userId, ...data }
  });
}

export async function listReviews(animeId?: string) {
  return prisma.review.findMany({
    where: animeId ? { animeId } : {},
    include: { anime: true, user: { select: { username: true, displayName: true } } },
    orderBy: { createdAt: "desc" }
  });
}

export async function createReview(payload: z.infer<typeof reviewSchema>) {
  const userId = await getDemoUserId();
  const data = reviewSchema.parse(payload);
  return prisma.review.upsert({
    where: { userId_animeId: { userId, animeId: data.animeId } },
    update: { rating: data.rating, title: data.title, body: data.body },
    create: { userId, ...data }
  });
}

export async function updateReview(id: string, payload: z.infer<typeof reviewSchema>) {
  const data = reviewSchema.parse(payload);
  return prisma.review.update({
    where: { id },
    data: { rating: data.rating, title: data.title, body: data.body }
  });
}

export async function deleteReview(id: string) {
  return prisma.review.delete({ where: { id } });
}
