import Image from "next/image";
import Link from "next/link";
import { AnimeCardRecord } from "@/types/anime";
import { animeStatusLabels } from "@/data/status";
import { Rating } from "@/components/ui/rating";

export function AnimeCard({ anime }: { anime: AnimeCardRecord }) {
  const reviewAverage =
    anime.reviews.length > 0 ? anime.reviews.reduce((sum, review) => sum + review.rating, 0) / anime.reviews.length : anime.score;

  return (
    <Link className="card block overflow-hidden transition hover:-translate-y-1 hover:shadow-xl" href={`/anime/${anime.slug}`}>
      <div className="relative aspect-[2/3] bg-slate-200">
        {anime.coverImageUrl ? (
          <Image alt={anime.title} className="object-cover" fill sizes="(max-width: 768px) 50vw, 220px" src={anime.coverImageUrl} />
        ) : null}
      </div>
      <div className="p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="rounded-full bg-blue-50 px-2 py-1 text-xs font-bold text-blue-700">{animeStatusLabels[anime.status]}</span>
          <Rating value={reviewAverage} />
        </div>
        <h3 className="line-clamp-2 min-h-12 font-bold">{anime.title}</h3>
        <p className="mt-2 text-sm text-slate-500">{anime.year ?? "Sin fecha"} · {anime.type}</p>
        <div className="mt-3 flex flex-wrap gap-1">
          {anime.genres.slice(0, 3).map(({ genre }) => (
            <span className="rounded bg-slate-100 px-2 py-1 text-xs text-slate-600" key={genre.slug}>{genre.name}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}
