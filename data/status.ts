import { AnimeStatus, WatchStatus } from "@prisma/client";

export const animeStatusLabels: Record<AnimeStatus, string> = {
  AIRING: "En emision",
  FINISHED: "Finalizado",
  UPCOMING: "Proximamente",
  CANCELLED: "Cancelado"
};

export const watchStatusLabels: Record<WatchStatus, string> = {
  WATCHING: "Viendo",
  COMPLETED: "Completado",
  PLAN_TO_WATCH: "Plan to watch",
  DROPPED: "Abandonado"
};
