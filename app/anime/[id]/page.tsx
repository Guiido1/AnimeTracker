import Image from "next/image";
import { notFound } from "next/navigation";
import { LibraryActions } from "@/features/library/library-actions";
import { ReviewForm } from "@/features/reviews/review-form";
import { animeStatusLabels } from "@/data/status";
import { getAnime } from "@/services/anime-service";

export default async function AnimeDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const anime = await getAnime(id);
  if (!anime) notFound();

  const average =
    anime.reviews.length > 0 ? anime.reviews.reduce((sum, review) => sum + review.rating, 0) / anime.reviews.length : anime.score;

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <div className="card overflow-hidden">
        <div className="relative aspect-[2/3] bg-slate-200">
          {anime.coverImageUrl ? <Image alt={anime.title} fill className="object-cover" src={anime.coverImageUrl} /> : null}
        </div>
      </div>
      <section>
        <div className="card p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-bold text-blue-700">{animeStatusLabels[anime.status]}</span>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-700">{average ? average.toFixed(1) : "N/A"}</span>
          </div>
          <h1 className="mt-4 text-4xl font-black">{anime.title}</h1>
          <p className="mt-4 text-lg leading-8 text-slate-600">{anime.synopsis}</p>
          <div className="mt-6 grid gap-3 text-sm md:grid-cols-3">
            <div><strong>Tipo:</strong> {anime.type}</div>
            <div><strong>Episodios:</strong> {anime.episodeCount ?? "N/A"}</div>
            <div><strong>Ano:</strong> {anime.year ?? "N/A"}</div>
            <div><strong>Estudios:</strong> {anime.studios.map((item) => item.studio.name).join(", ")}</div>
            <div><strong>Generos:</strong> {anime.genres.map((item) => item.genre.name).join(", ")}</div>
            <div><strong>Fuente:</strong> {anime.source ?? "N/A"}</div>
          </div>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <LibraryActions animeId={anime.id} />
          <ReviewForm animeId={anime.id} />
        </div>
        <div className="card mt-6 p-6">
          <h2 className="text-2xl font-bold">Reviews</h2>
          <div className="mt-4 grid gap-3">
            {anime.reviews.length === 0 ? <p className="text-slate-500">Todavia no hay reviews.</p> : null}
            {anime.reviews.map((review) => (
              <article className="rounded-lg border border-slate-200 p-4" key={review.id}>
                <div className="flex justify-between gap-3">
                  <strong>{review.title}</strong>
                  <span className="font-bold text-amber-600">{review.rating}/10</span>
                </div>
                <p className="mt-2 text-slate-600">{review.body}</p>
                <p className="mt-2 text-xs text-slate-400">{review.user.displayName ?? review.user.username}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
