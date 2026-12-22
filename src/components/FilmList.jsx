import FilmCard from "./FilmCard";

function FilmList({ films, onFavori, onSupprimer }) {
  if (films.length === 0) return <p className="text-secondary">Aucun film à afficher.</p>;

  return (
    <div className="row g-4">
      {films.map((film) => (
        <div className="col-12 col-sm-6 col-lg-3" key={film.id}>
          <FilmCard film={film} onFavori={onFavori} onSupprimer={onSupprimer} />
        </div>
      ))}
    </div>
  );
}
export default FilmList;