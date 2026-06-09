"use client";

import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function ResourceManager({ endpoint, title }: { endpoint: string; title: string }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name })
    });

    setMessage(response.ok ? "Guardado." : "No se pudo guardar.");
    if (response.ok) {
      setName("");
      router.refresh();
    }
  }

  return (
    <form className="card p-5" onSubmit={submit}>
      <h2 className="text-xl font-bold">{title}</h2>
      <label className="mt-4 block">
        <span className="label">Nombre</span>
        <input className="input" onChange={(event) => setName(event.target.value)} value={name} />
      </label>
      <button className="btn btn-soft mt-3" type="submit"><Plus size={16} />Agregar</button>
      <p className="mt-2 text-sm text-slate-500">{message}</p>
    </form>
  );
}
