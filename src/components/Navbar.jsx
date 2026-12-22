import { Link } from "react-router-dom";

function Navbar({ nombreFavoris }) {
  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">CINÉ+</Link>
        <div className="d-flex gap-3">
          <Link className="nav-link text-white" to="/">Accueil</Link>
          <Link className="nav-link text-white" to="/films">Films</Link>
          <Link className="nav-link text-white" to="/ajouter">Ajouter</Link>
          <Link className="nav-link text-white" to="/favoris">
            Favoris <span className="badge bg-warning text-dark">{nombreFavoris}</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
export default Navbar;