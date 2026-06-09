import { watchStatusLabels } from "@/data/status";
import { listWatchlist } from "@/services/user-library-service";

export default async function WatchlistPage() {
  const items = await listWatchlist();

  return (
    <>
      <h1 className="mb-6 text-4xl font-black">Watchlist</h1>
      <section className="card overflow-hidden">
        {items.length === 0 ? <p className="p-6 text-slate-500">Todavia no agregaste animes a tu watchlist.</p> : null}
        {items.map((item) => (
          <div className="grid gap-2 border-b border-slate-100 p-4 md:grid-cols-[1fr_160px_120px] md:items-center" key={item.id}>
            <strong>{item.anime.title}</strong>
            <span>{watchStatusLabels[item.status]}</span>
            <span>{item.episodesWatched} episodios</span>
          </div>
        ))}
      </section>
    </>
  );
}
