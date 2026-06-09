import { PrismaClient, AnimeStatus, AnimeType } from "@prisma/client";
import { slugify } from "../lib/slugify";

const prisma = new PrismaClient();

const anime = [
  { title: "Attack on Titan", slug: "attack-on-titan", titleEnglish: "Attack on Titan", titleJapanese: "Shingeki no Kyojin", synopsis: "Humanity lives inside walled cities to escape Titans. Eren Yeager vows revenge after his hometown is destroyed.", coverImageUrl: "https://cdn.myanimelist.net/images/anime/10/47347.jpg", type: AnimeType.TV, status: AnimeStatus.FINISHED, episodeCount: 87, episodeDuration: 24, score: 9.0, popularity: 1, season: "spring", year: 2013, source: "manga", ageRating: "R17+", studio: "MAPPA", genres: ["Action", "Drama", "Fantasy"] },
  { title: "Fullmetal Alchemist: Brotherhood", slug: "fullmetal-alchemist-brotherhood", titleEnglish: "Fullmetal Alchemist: Brotherhood", titleJapanese: "Hagane no Renkinjutsushi", synopsis: "Two brothers search for the Philosopher's Stone after a failed alchemy ritual changes their lives forever.", coverImageUrl: "https://cdn.myanimelist.net/images/anime/1223/96541.jpg", type: AnimeType.TV, status: AnimeStatus.FINISHED, episodeCount: 64, episodeDuration: 24, score: 9.1, popularity: 2, season: "spring", year: 2009, source: "manga", ageRating: "R17+", studio: "Bones", genres: ["Action", "Adventure", "Drama"] },
  { title: "Steins;Gate", slug: "steins-gate", titleEnglish: "Steins;Gate", titleJapanese: "Steins;Gate", synopsis: "A self-proclaimed mad scientist discovers time travel and triggers events that put the world at risk.", coverImageUrl: "https://cdn.myanimelist.net/images/anime/5/73199.jpg", type: AnimeType.TV, status: AnimeStatus.FINISHED, episodeCount: 24, episodeDuration: 24, score: 9.1, popularity: 3, season: "spring", year: 2011, source: "visual novel", ageRating: "PG-13", studio: "White Fox", genres: ["Sci-Fi", "Thriller", "Drama"] },
  { title: "Demon Slayer", slug: "demon-slayer", titleEnglish: "Demon Slayer", titleJapanese: "Kimetsu no Yaiba", synopsis: "Tanjiro becomes a demon slayer to avenge his family and cure his sister.", coverImageUrl: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg", type: AnimeType.TV, status: AnimeStatus.AIRING, episodeCount: null, episodeDuration: 23, score: 8.7, popularity: 4, season: "spring", year: 2019, source: "manga", ageRating: "R17+", studio: "ufotable", genres: ["Action", "Fantasy", "Supernatural"] },
  { title: "Hunter x Hunter (2011)", slug: "hunter-x-hunter-2011", titleEnglish: "Hunter x Hunter", titleJapanese: "Hunter x Hunter", synopsis: "Gon Freecss aims to become a Hunter and find his father.", coverImageUrl: "https://cdn.myanimelist.net/images/anime/11/33657.jpg", type: AnimeType.TV, status: AnimeStatus.FINISHED, episodeCount: 148, episodeDuration: 23, score: 9.0, popularity: 5, season: "fall", year: 2011, source: "manga", ageRating: "PG-13", studio: "Madhouse", genres: ["Action", "Adventure", "Fantasy"] },
  { title: "Your Lie in April", slug: "your-lie-in-april", titleEnglish: "Your Lie in April", titleJapanese: "Shigatsu wa Kimi no Uso", synopsis: "A piano prodigy rediscovers music after meeting a free-spirited violinist.", coverImageUrl: "https://cdn.myanimelist.net/images/anime/3/67177.jpg", type: AnimeType.TV, status: AnimeStatus.FINISHED, episodeCount: 22, episodeDuration: 22, score: 8.7, popularity: 6, season: "fall", year: 2014, source: "manga", ageRating: "PG-13", studio: "A-1 Pictures", genres: ["Drama", "Music", "Romance"] },
  { title: "One-Punch Man", slug: "one-punch-man", titleEnglish: "One-Punch Man", titleJapanese: "One-Punch Man", synopsis: "Saitama can defeat anyone with one punch but struggles with boredom and purpose.", coverImageUrl: "https://cdn.myanimelist.net/images/anime/12/76049.jpg", type: AnimeType.TV, status: AnimeStatus.FINISHED, episodeCount: 12, episodeDuration: 24, score: 8.7, popularity: 7, season: "fall", year: 2015, source: "manga", ageRating: "R17+", studio: "Madhouse", genres: ["Action", "Comedy", "Sci-Fi"] },
  { title: "Violet Evergarden", slug: "violet-evergarden", titleEnglish: "Violet Evergarden", titleJapanese: "Violet Evergarden", synopsis: "A former child soldier becomes a letter writer to understand the meaning of love.", coverImageUrl: "https://cdn.myanimelist.net/images/anime/1795/95088.jpg", type: AnimeType.TV, status: AnimeStatus.FINISHED, episodeCount: 13, episodeDuration: 24, score: 8.7, popularity: 8, season: "winter", year: 2018, source: "light novel", ageRating: "PG-13", studio: "Kyoto Animation", genres: ["Drama", "Fantasy", "Slice of Life"] },
  { title: "Death Note", slug: "death-note", titleEnglish: "Death Note", titleJapanese: "Death Note", synopsis: "A student finds a supernatural notebook and starts a battle of wits with a detective.", coverImageUrl: "https://cdn.myanimelist.net/images/anime/9/9453.jpg", type: AnimeType.TV, status: AnimeStatus.FINISHED, episodeCount: 37, episodeDuration: 23, score: 8.6, popularity: 9, season: "fall", year: 2006, source: "manga", ageRating: "R17+", studio: "Madhouse", genres: ["Thriller", "Mystery", "Supernatural"] },
  { title: "Spirited Away", slug: "spirited-away", titleEnglish: "Spirited Away", titleJapanese: "Sen to Chihiro no Kamikakushi", synopsis: "A girl enters a spirit world and must save herself and her parents.", coverImageUrl: "https://cdn.myanimelist.net/images/anime/6/79597.jpg", type: AnimeType.MOVIE, status: AnimeStatus.FINISHED, episodeCount: 1, episodeDuration: 125, score: 8.8, popularity: 10, season: "summer", year: 2001, source: "original", ageRating: "PG", studio: "Studio Ghibli", genres: ["Adventure", "Fantasy", "Supernatural"] },
  { title: "Mob Psycho 100", slug: "mob-psycho-100", titleEnglish: "Mob Psycho 100", titleJapanese: "Mob Psycho 100", synopsis: "A psychic middle schooler tries to live normally while suppressing his immense power.", coverImageUrl: "https://cdn.myanimelist.net/images/anime/8/80356.jpg", type: AnimeType.TV, status: AnimeStatus.FINISHED, episodeCount: 12, episodeDuration: 24, score: 8.5, popularity: 11, season: "summer", year: 2016, source: "manga", ageRating: "PG-13", studio: "Bones", genres: ["Action", "Comedy", "Supernatural"] },
  { title: "Chainsaw Man", slug: "chainsaw-man", titleEnglish: "Chainsaw Man", titleJapanese: "Chainsaw Man", synopsis: "Denji merges with his devil-dog and becomes Chainsaw Man.", coverImageUrl: "https://cdn.myanimelist.net/images/anime/1806/126216.jpg", type: AnimeType.TV, status: AnimeStatus.FINISHED, episodeCount: 12, episodeDuration: 24, score: 8.6, popularity: 12, season: "fall", year: 2022, source: "manga", ageRating: "R17+", studio: "MAPPA", genres: ["Action", "Drama", "Supernatural"] }
];

async function main() {
  const user = await prisma.user.upsert({
    where: { email: process.env.DEMO_USER_EMAIL ?? "demo@animetracker.local" },
    update: {},
    create: {
      email: process.env.DEMO_USER_EMAIL ?? "demo@animetracker.local",
      username: "demo",
      displayName: "Demo User"
    }
  });

  for (const item of anime) {
    const record = await prisma.anime.upsert({
      where: { slug: item.slug },
      update: {
        title: item.title,
        synopsis: item.synopsis,
        score: item.score,
        popularity: item.popularity
      },
      create: {
        slug: item.slug,
        title: item.title,
        titleEnglish: item.titleEnglish,
        titleJapanese: item.titleJapanese,
        synopsis: item.synopsis,
        coverImageUrl: item.coverImageUrl,
        type: item.type,
        status: item.status,
        episodeCount: item.episodeCount,
        episodeDuration: item.episodeDuration,
        score: item.score,
        popularity: item.popularity,
        season: item.season,
        year: item.year,
        source: item.source,
        ageRating: item.ageRating
      }
    });

    const studio = await prisma.studio.upsert({
      where: { slug: slugify(item.studio) },
      update: {},
      create: { name: item.studio, slug: slugify(item.studio) }
    });

    await prisma.animeStudio.upsert({
      where: { animeId_studioId: { animeId: record.id, studioId: studio.id } },
      update: {},
      create: { animeId: record.id, studioId: studio.id }
    });

    for (const genreName of item.genres) {
      const genre = await prisma.genre.upsert({
        where: { slug: slugify(genreName) },
        update: {},
        create: { name: genreName, slug: slugify(genreName) }
      });
      await prisma.animeGenre.upsert({
        where: { animeId_genreId: { animeId: record.id, genreId: genre.id } },
        update: {},
        create: { animeId: record.id, genreId: genre.id }
      });
    }
  }

  const firstAnime = await prisma.anime.findFirst({ orderBy: { popularity: "asc" } });
  if (firstAnime) {
    await prisma.favorite.upsert({
      where: { userId_animeId: { userId: user.id, animeId: firstAnime.id } },
      update: {},
      create: { userId: user.id, animeId: firstAnime.id }
    });
  }
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
