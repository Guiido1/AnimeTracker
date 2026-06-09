import { AnimeStatus } from "@prisma/client";
import { AnimeCard } from "@/components/anime/anime-card";
import { Pagination } from "@/components/anime/pagination";
import { SearchFilters } from "@/components/anime/search-filters";
import { EmptyState } from "@/components/ui/empty-state";
import { animeQuerySchema } from "@/lib/validators";
import { listAnime } from "@/services/anime-service";

type PageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function one(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function Home({ searchParams }: PageProps) {
  const raw = await searchParams;
  const parsed = animeQuerySchema.parse({
    search: one(raw?.search),
    genre: one(raw?.genre),
    studio: one(raw?.studio),
    status: one(raw?.status) as AnimeStatus | undefined,
    score: one(raw?.score),
    sort: one(raw?.sort),
    page: one(raw?.page),
    limit: one(raw?.limit)
  });
  const result = await listAnime(parsed);
  const query = {
    search: parsed.search,
    genre: parsed.genre,
    studio: parsed.studio,
    status: parsed.status,
    sort: parsed.sort
  };

  return (
    <>
      <header className="mb-6">
        <p className="font-bold uppercase tracking-wide text-blue-600">Portfolio edition</p>
        <h1 className="mt-2 text-4xl font-black tracking-tight">Catalogo de anime</h1>
        <p className="mt-2 max-w-2xl text-slate-600">Busca, filtra y administra una biblioteca preparada para crecer sin cargar miles de registros en pantalla.</p>
      </header>
      <SearchFilters genres={result.facets.genres} studios={result.facets.studios} defaults={query} />
      {result.items.length === 0 ? (
        <EmptyState title="Sin resultados" body="Ajusta la busqueda o limpia los filtros para volver a explorar el catalogo." />
      ) : (
        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {result.items.map((anime) => <AnimeCard anime={anime} key={anime.id} />)}
        </section>
      )}
      <Pagination page={result.meta.page} pageCount={result.meta.pageCount} query={query} />
    </>
  );
}
