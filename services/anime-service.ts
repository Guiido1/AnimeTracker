import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slugify";
import { AnimeFilters } from "@/types/anime";
import { animeMutationSchema } from "@/lib/validators";
import { z } from "zod";

const animeInclude = {
  genres: { include: { genre: true } },
  studios: { include: { studio: true } },
  reviews: { select: { rating: true } }
} satisfies Prisma.AnimeInclude;

function buildWhere(filters: AnimeFilters): Prisma.AnimeWhereInput {
  return {
    ...(filters.search
      ? {
          OR: [
            { title: { contains: filters.search, mode: "insensitive" } },
            { titleEnglish: { contains: filters.search, mode: "insensitive" } },
            { titleJapanese: { contains: filters.search, mode: "insensitive" } }
          ]
        }
      : {}),
    ...(filters.genre ? { genres: { some: { genre: { slug: filters.genre } } } } : {}),
    ...(filters.studio ? { studios: { some: { studio: { slug: filters.studio } } } } : {}),
    ...(filters.status ? { status: filters.status } : {}),
    ...(filters.score ? { score: { gte: filters.score } } : {})
  };
}

function orderBy(sort: AnimeFilters["sort"]): Prisma.AnimeOrderByWithRelationInput {
  const options = {
    popular: { popularity: "asc" },
    score: { score: "desc" },
    title: { title: "asc" },
    newest: { createdAt: "desc" },
    year: { year: "desc" }
  } satisfies Record<AnimeFilters["sort"], Prisma.AnimeOrderByWithRelationInput>;

  return options[sort];
}

export async function listAnime(filters: AnimeFilters) {
  const where = buildWhere(filters);
  const [items, total, genres, studios] = await prisma.$transaction([
    prisma.anime.findMany({
      where,
      include: animeInclude,
      orderBy: orderBy(filters.sort),
      skip: (filters.page - 1) * filters.limit,
      take: filters.limit
    }),
    prisma.anime.count({ where }),
    prisma.genre.findMany({ orderBy: { name: "asc" } }),
    prisma.studio.findMany({ orderBy: { name: "asc" } })
  ]);

  return {
    items,
    meta: {
      total,
      page: filters.page,
      limit: filters.limit,
      pageCount: Math.max(1, Math.ceil(total / filters.limit))
    },
    facets: { genres, studios }
  };
}

export async function getAnime(idOrSlug: string) {
  return prisma.anime.findFirst({
    where: { OR: [{ id: idOrSlug }, { slug: idOrSlug }] },
    include: {
      ...animeInclude,
      reviews: {
        include: { user: { select: { displayName: true, username: true } } },
        orderBy: { createdAt: "desc" }
      }
    }
  });
}

export async function createAnime(payload: z.infer<typeof animeMutationSchema>) {
  const data = animeMutationSchema.parse(payload);
  const slug = data.slug || slugify(data.title);
  return prisma.anime.create({
    data: {
      slug,
      title: data.title,
      titleEnglish: data.titleEnglish || null,
      titleJapanese: data.titleJapanese || null,
      synopsis: data.synopsis,
      coverImageUrl: data.coverImageUrl || null,
      bannerImageUrl: data.bannerImageUrl || null,
      type: data.type,
      status: data.status,
      episodeCount: data.episodeCount,
      episodeDuration: data.episodeDuration,
      score: data.score,
      popularity: data.popularity,
      season: data.season,
      year: data.year,
      source: data.source,
      ageRating: data.ageRating,
      genres: { create: await connectGenres(data.genres) },
      studios: { create: await connectStudios(data.studios) }
    },
    include: animeInclude
  });
}

export async function updateAnime(id: string, payload: z.infer<typeof animeMutationSchema>) {
  const data = animeMutationSchema.parse(payload);
  await prisma.animeGenre.deleteMany({ where: { animeId: id } });
  await prisma.animeStudio.deleteMany({ where: { animeId: id } });

  return prisma.anime.update({
    where: { id },
    data: {
      slug: data.slug || slugify(data.title),
      title: data.title,
      titleEnglish: data.titleEnglish || null,
      titleJapanese: data.titleJapanese || null,
      synopsis: data.synopsis,
      coverImageUrl: data.coverImageUrl || null,
      bannerImageUrl: data.bannerImageUrl || null,
      type: data.type,
      status: data.status,
      episodeCount: data.episodeCount,
      episodeDuration: data.episodeDuration,
      score: data.score,
      popularity: data.popularity,
      season: data.season,
      year: data.year,
      source: data.source,
      ageRating: data.ageRating,
      genres: { create: await connectGenres(data.genres) },
      studios: { create: await connectStudios(data.studios) }
    },
    include: animeInclude
  });
}

export async function deleteAnime(id: string) {
  return prisma.anime.delete({ where: { id } });
}

async function connectGenres(names: string[]) {
  return Promise.all(
    names.map(async (name) => ({
      genre: {
        connectOrCreate: {
          where: { slug: slugify(name) },
          create: { name, slug: slugify(name) }
        }
      }
    }))
  );
}

async function connectStudios(names: string[]) {
  return Promise.all(
    names.map(async (name) => ({
      studio: {
        connectOrCreate: {
          where: { slug: slugify(name) },
          create: { name, slug: slugify(name) }
        }
      }
    }))
  );
}
