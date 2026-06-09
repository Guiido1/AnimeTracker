import { AnimeStatus, AnimeType, WatchStatus } from "@prisma/client";

export type AnimeFilters = {
  search?: string;
  genre?: string;
  studio?: string;
  status?: AnimeStatus;
  score?: number;
  sort: "popular" | "score" | "title" | "newest" | "year";
  page: number;
  limit: number;
};

export type AnimeCardRecord = {
  id: string;
  slug: string;
  title: string;
  synopsis: string;
  coverImageUrl: string | null;
  type: AnimeType;
  status: AnimeStatus;
  episodeCount: number | null;
  score: number | null;
  year: number | null;
  genres: { genre: { name: string; slug: string } }[];
  studios: { studio: { name: string; slug: string } }[];
  reviews: { rating: number }[];
};

export type WatchStatusOption = WatchStatus;
