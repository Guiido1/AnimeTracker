"use client";

import { WatchStatus } from "@prisma/client";
import { Heart, ListPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { watchStatusLabels } from "@/data/status";

export function LibraryActions({ animeId }: { animeId: string }) {
  const router = useRouter();
  const [message, setMessage] = useState("");

  async function favorite() {
    await fetch("/api/favorites", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ animeId })
    });
    setMessage("Agregado a favoritos.");
    router.refresh();
  }

  async function watchlist(status: WatchStatus) {
    await fetch("/api/watchlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ animeId, status, episodesWatched: 0 })
    });
    setMessage("Watchlist actualizada.");
    router.refresh();
  }

  return (
    <div className="card p-5">
      <h2 className="text-xl font-bold">Mi biblioteca</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        <button className="btn btn-primary" onClick={favorite} type="button"><Heart size={16} />Favorito</button>
        {Object.values(WatchStatus).map((status) => (
          <button className="btn btn-soft" key={status} onClick={() => watchlist(status)} type="button">
            <ListPlus size={16} />
            {watchStatusLabels[status]}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-slate-500">{message}</p>
    </div>
  );
}
