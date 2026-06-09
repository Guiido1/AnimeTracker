import { AnimeCard } from "@/components/anime/anime-card";
import { EmptyState } from "@/components/ui/empty-state";
import { listFavorites } from "@/services/user-library-service";

export default async function FavoritesPage() {
  const favorites = await listFavorites();

  return (
    <>
      <h1 className="mb-6 text-4xl font-black">Favoritos</h1>
      {favorites.length === 0 ? (
        <EmptyState title="Sin favoritos" body="Marca animes como favoritos desde el detalle para verlos aca." />
      ) : (
        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favorites.map((favorite) => <AnimeCard anime={favorite.anime} key={favorite.id} />)}
        </section>
      )}
    </>
  );
}
