import { AnimeForm } from "@/features/admin/anime-form";
import { DeleteAnimeButton } from "@/features/admin/delete-anime-button";
import { ResourceManager } from "@/features/admin/resource-manager";
import { animeQuerySchema } from "@/lib/validators";
import { listAnime } from "@/services/anime-service";

export default async function AdminPage() {
  const result = await listAnime(animeQuerySchema.parse({ limit: 50, sort: "newest" }));

  return (
    <>
      <header className="mb-6">
        <p className="font-bold uppercase tracking-wide text-blue-600">Admin</p>
        <h1 className="mt-2 text-4xl font-black">Gestion de catalogo</h1>
      </header>
      <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
        <AnimeForm />
        <div className="grid gap-6">
          <ResourceManager endpoint="/api/genres" title="Generos" />
          <ResourceManager endpoint="/api/studios" title="Estudios" />
        </div>
      </div>
      <section className="card mt-6 overflow-hidden">
        <div className="grid grid-cols-[1fr_140px_110px_60px] gap-3 border-b border-slate-200 p-4 text-sm font-bold text-slate-500">
          <span>Titulo</span><span>Estado</span><span>Puntaje</span><span></span>
        </div>
        {result.items.map((anime) => (
          <div className="grid grid-cols-[1fr_140px_110px_60px] items-center gap-3 border-b border-slate-100 p-4" key={anime.id}>
            <strong>{anime.title}</strong>
            <span>{anime.status}</span>
            <span>{anime.score ?? "N/A"}</span>
            <DeleteAnimeButton id={anime.id} />
          </div>
        ))}
      </section>
    </>
  );
}
