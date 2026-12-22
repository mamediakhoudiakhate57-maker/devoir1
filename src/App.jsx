import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Accueil from "./pages/Accueil";
import Films from "./pages/Films";
import AjouterFilm from "./pages/AjouterFilm";
import Favoris from "./pages/Favoris";

const filmsdepart = [
  { id: 1, titre: "Inception", realisateur: "Christopher Nolan", annee: 2010, genre: "Science-fiction", note: 9, image: "https://placehold.co/300x400?text=Inception" },
  { id: 2, titre: "Titanic", realisateur: "James Cameron", annee: 1997, genre: "Romance", note: 8, image: "https://placehold.co/300x400?text=Titanic" },
  { id: 3, titre: "Avatar", realisateur: "James Cameron", annee: 2009, genre: "Science-fiction", note: 9, image: "https://placehold.co/300x400?text=Avatar" },
  { id: 4, titre: "The Dark Knight", realisateur: "Christopher Nolan", annee: 2008, genre: "Action", note: 10, image: "https://placehold.co/300x400?text=Dark+Knight" },
  { id: 5, titre: "Gladiator", realisateur: "Ridley Scott", annee: 2000, genre: "Action", note: 8, image: "https://placehold.co/300x400?text=Gladiator" },
];

export default function App(){
  const[films,setFilms]=useState(filmsdepart);
const ajouterFilm =(film)=>{
setFilms([...films, { ...film, id: Date.now() }]);
};
const supprimerFilm=(id)=>{const position =films.findIndex((f)=>f.id===id);
  setFilms([...films.slice(0,position),... films.slice(position +1)]);
};
const changerFavori=(id)=>{setFilms(films.map((f)=>(f.id===id?{...f,favori:!f.favori}:f)));
};
const favoris=films.filter((f)=>f.favori);
return(
<BrowserRouter>
<Navbar nbFavoris={favoris.lenght}></Navbar>
<div className="container my-4">

<Routes>
          <Route path="/" element={<Accueil />} />
          <Route
            path="/films"
            element={<Films films={films} onFavori={changerFavori} onSupprimer={supprimerFilm} />}
          />
          <Route path="/ajouter" element={<AjouterFilm onAjouter={ajouterFilm} />} />
          <Route
            path="/favoris"
            element={<Favoris films={favoris} onFavori={changerFavori} onSupprimer={supprimerFilm} />}
          />
        </Routes>
  
</div>
</BrowserRouter>
);
}