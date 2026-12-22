function FilmCard({ film, onFavori, onSupprimer }) {
  return (
    <div className="card h-100 shadow-sm">
      <img src={film.image} className="card-img-top" alt={film.titre} />
      <div className="card-body">
        <h5 className="card-title">{film.titre}</h5>
        <p className="mb-1">Réalisateur : {film.realisateur}</p>
        <p className="mb-1">Année : {film.annee}</p>
        <p className="mb-1">Genre : {film.genre}</p>
        <p>Note : {film.note}/10</p>

        <button className="btn btn-outline-warning btn-sm me-2" onClick={() => onFavori(film.id)}>
          <i className={film.favori ? "bi bi-star-fill" : "bi bi-star"}></i>{" "}
          {film.favori ? "Retirer" : "Favori"}
        </button>
        <button className="btn btn-outline-danger btn-sm" onClick={() => onSupprimer(film.id)}>
          <i className="bi bi-trash"></i> Supprimer
        </button>
      </div>
    </div>
  );
}
export default FilmCard;