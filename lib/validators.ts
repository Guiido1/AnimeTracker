import { AnimeStatus, AnimeType, WatchStatus } from "@prisma/client";
import { z } from "zod";

export const animeQuerySchema = z.object({
  search: z.string().optional(),
  genre: z.string().optional(),
  studio: z.string().optional(),
  status: z.nativeEnum(AnimeStatus).optional(),
  score: z.coerce.number().min(0).max(10).optional(),
  sort: z.enum(["popular", "score", "title", "newest", "year"]).default("popular"),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(60).default(12)
});

export const animeMutationSchema = z.object({
  title: z.string().min(2),
  slug: z.string().min(2).optional(),
  titleEnglish: z.string().optional().nullable(),
  titleJapanese: z.string().optional().nullable(),
  synopsis: z.string().min(10),
  coverImageUrl: z.string().url().optional().nullable().or(z.literal("")),
  bannerImageUrl: z.string().url().optional().nullable().or(z.literal("")),
  type: z.nativeEnum(AnimeType).default(AnimeType.TV),
  status: z.nativeEnum(AnimeStatus).default(AnimeStatus.FINISHED),
  episodeCount: z.coerce.number().int().min(0).optional().nullable(),
  episodeDuration: z.coerce.number().int().min(0).optional().nullable(),
  score: z.coerce.number().min(0).max(10).optional().nullable(),
  popularity: z.coerce.number().int().min(0).optional().nullable(),
  season: z.string().optional().nullable(),
  year: z.coerce.number().int().min(1900).max(2100).optional().nullable(),
  source: z.string().optional().nullable(),
  ageRating: z.string().optional().nullable(),
  genres: z.array(z.string().min(2)).default([]),
  studios: z.array(z.string().min(2)).default([])
});

export const favoriteSchema = z.object({
  animeId: z.string().uuid()
});

export const watchlistSchema = z.object({
  animeId: z.string().uuid(),
  status: z.nativeEnum(WatchStatus),
  episodesWatched: z.coerce.number().int().min(0).default(0),
  personalScore: z.coerce.number().min(0).max(10).optional().nullable(),
  notes: z.string().optional().nullable()
});

export const reviewSchema = z.object({
  animeId: z.string().uuid(),
  rating: z.coerce.number().int().min(1).max(10),
  title: z.string().min(3).max(120),
  body: z.string().min(10).max(2000)
});
