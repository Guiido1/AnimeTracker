import { AnimeStatus } from "@prisma/client";
import { Filter, Search } from "lucide-react";

export function SearchFilters({
  genres,
  studios,
  defaults
}: {
  genres: { name: string; slug: string }[];
  studios: { name: string; slug: string }[];
  defaults: Record<string, string | undefined>;
}) {
  return (
    <form className="card mb-6 grid gap-4 p-4 md:grid-cols-[2fr_1fr_1fr_1fr_1fr_auto]" action="/">
      <label>
        <span className="label">Busqueda</span>
        <div className="relative">
          <Search className="absolute left-3 top-3 text-slate-400" size={16} />
          <input className="input pl-9" defaultValue={defaults.search} name="search" placeholder="Titulo, parcial o japones" />
        </div>
      </label>
      <label>
        <span className="label">Genero</span>
        <select className="input" defaultValue={defaults.genre ?? ""} name="genre">
          <option value="">Todos</option>
          {genres.map((genre) => <option key={genre.slug} value={genre.slug}>{genre.name}</option>)}
        </select>
      </label>
      <label>
        <span className="label">Estudio</span>
        <select className="input" defaultValue={defaults.studio ?? ""} name="studio">
          <option value="">Todos</option>
          {studios.map((studio) => <option key={studio.slug} value={studio.slug}>{studio.name}</option>)}
        </select>
      </label>
      <label>
        <span className="label">Estado</span>
        <select className="input" defaultValue={defaults.status ?? ""} name="status">
          <option value="">Todos</option>
          {Object.values(AnimeStatus).map((status) => <option key={status} value={status}>{status}</option>)}
        </select>
      </label>
      <label>
        <span className="label">Orden</span>
        <select className="input" defaultValue={defaults.sort ?? "popular"} name="sort">
          <option value="popular">Popularidad</option>
          <option value="score">Puntaje</option>
          <option value="title">Titulo</option>
          <option value="year">Ano</option>
          <option value="newest">Recientes</option>
        </select>
      </label>
      <button className="btn btn-primary self-end" type="submit">
        <Filter size={16} />
        Filtrar
      </button>
    </form>
  );
}
