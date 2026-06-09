import { SearchX } from "lucide-react";

export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="card grid place-items-center p-10 text-center">
      <SearchX className="mb-3 text-slate-400" size={36} />
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="mt-2 max-w-lg text-slate-500">{body}</p>
    </div>
  );
}
