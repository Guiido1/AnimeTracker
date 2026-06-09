"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimeStatus, AnimeType } from "@prisma/client";
import { Save } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { animeMutationSchema } from "@/lib/validators";

type FormValues = z.infer<typeof animeMutationSchema> & { genreText: string; studioText: string };

export function AnimeForm() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const form = useForm<FormValues>({
    resolver: zodResolver(animeMutationSchema.extend({ genreText: z.string(), studioText: z.string() })),
    defaultValues: {
      title: "",
      synopsis: "",
      type: AnimeType.TV,
      status: AnimeStatus.FINISHED,
      genreText: "Action",
      studioText: "Studio"
    }
  });

  async function submit(values: FormValues) {
    setMessage("Guardando...");
    const response = await fetch("/api/anime", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...values,
        genres: values.genreText.split(",").map((item) => item.trim()).filter(Boolean),
        studios: values.studioText.split(",").map((item) => item.trim()).filter(Boolean)
      })
    });

    if (!response.ok) {
      setMessage("No se pudo guardar. Revisa los campos.");
      return;
    }

    form.reset();
    setMessage("Anime creado.");
    router.refresh();
  }

  return (
    <form className="card grid gap-4 p-5" onSubmit={form.handleSubmit(submit)}>
      <div className="grid gap-4 md:grid-cols-2">
        <label>
          <span className="label">Titulo</span>
          <input className="input" {...form.register("title")} />
        </label>
        <label>
          <span className="label">Cover URL</span>
          <input className="input" {...form.register("coverImageUrl")} />
        </label>
      </div>
      <label>
        <span className="label">Sinopsis</span>
        <textarea className="input min-h-28 py-3" {...form.register("synopsis")} />
      </label>
      <div className="grid gap-4 md:grid-cols-4">
        <label>
          <span className="label">Tipo</span>
          <select className="input" {...form.register("type")}>{Object.values(AnimeType).map((item) => <option key={item}>{item}</option>)}</select>
        </label>
        <label>
          <span className="label">Estado</span>
          <select className="input" {...form.register("status")}>{Object.values(AnimeStatus).map((item) => <option key={item}>{item}</option>)}</select>
        </label>
        <label>
          <span className="label">Puntaje</span>
          <input className="input" step="0.1" type="number" {...form.register("score")} />
        </label>
        <label>
          <span className="label">Ano</span>
          <input className="input" type="number" {...form.register("year")} />
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label>
          <span className="label">Generos separados por coma</span>
          <input className="input" {...form.register("genreText")} />
        </label>
        <label>
          <span className="label">Estudios separados por coma</span>
          <input className="input" {...form.register("studioText")} />
        </label>
      </div>
      <div className="flex items-center gap-3">
        <button className="btn btn-primary" type="submit"><Save size={16} />Guardar</button>
        <span className="text-sm text-slate-500">{message}</span>
      </div>
    </form>
  );
}
