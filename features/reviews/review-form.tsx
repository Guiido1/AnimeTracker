"use client";

import { Send } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function ReviewForm({ animeId }: { animeId: string }) {
  const router = useRouter();
  const [message, setMessage] = useState("");

  async function submit(formData: FormData) {
    const response = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        animeId,
        rating: Number(formData.get("rating")),
        title: formData.get("title"),
        body: formData.get("body")
      })
    });
    setMessage(response.ok ? "Review guardada." : "No se pudo guardar la review.");
    router.refresh();
  }

  return (
    <form action={submit} className="card grid gap-3 p-5">
      <h2 className="text-xl font-bold">Crear review</h2>
      <input className="input" name="title" placeholder="Titulo" required />
      <input className="input" max={10} min={1} name="rating" placeholder="Puntaje" required type="number" />
      <textarea className="input min-h-24 py-3" name="body" placeholder="Opinion" required />
      <button className="btn btn-primary" type="submit"><Send size={16} />Publicar</button>
      <p className="text-sm text-slate-500">{message}</p>
    </form>
  );
}
