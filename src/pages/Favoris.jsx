import FilmList from "../components/FilmList";
export default function Favoris({ films, onFavori, onSupprimer }) {
  return (
    <div>
      <h2 className="mb-4">Mes films favoris</h2>
      <FilmList films={films} onFavori={onFavori} onSupprimer={onSupprimer} />
    </div>
  );
}