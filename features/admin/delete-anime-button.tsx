"use client";

import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";

export function DeleteAnimeButton({ id }: { id: string }) {
  const router = useRouter();

  async function remove() {
    const accepted = window.confirm("Eliminar este anime del catalogo?");
    if (!accepted) return;
    await fetch(`/api/anime/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <button className="btn btn-soft" onClick={remove} title="Eliminar" type="button">
      <Trash2 size={16} />
    </button>
  );
}
