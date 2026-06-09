import Link from "next/link";

export default function NotFound() {
  return (
    <div className="card grid min-h-96 place-items-center p-8 text-center">
      <div>
        <h1 className="text-4xl font-black">No encontrado</h1>
        <p className="mt-2 text-slate-500">El recurso solicitado no existe o fue eliminado.</p>
        <Link className="btn btn-primary mt-6" href="/">Volver al catalogo</Link>
      </div>
    </div>
  );
}
