import Link from "next/link";

export function Pagination({ page, pageCount, query }: { page: number; pageCount: number; query: Record<string, string | undefined> }) {
  const hrefFor = (nextPage: number) => {
    const params = new URLSearchParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    params.set("page", String(nextPage));
    return `/?${params.toString()}`;
  };

  return (
    <div className="mt-8 flex items-center justify-between">
      <Link className="btn btn-soft" aria-disabled={page <= 1} href={hrefFor(Math.max(1, page - 1))}>Anterior</Link>
      <span className="text-sm font-semibold text-slate-600">Pagina {page} de {pageCount}</span>
      <Link className="btn btn-soft" aria-disabled={page >= pageCount} href={hrefFor(Math.min(pageCount, page + 1))}>Siguiente</Link>
    </div>
  );
}
