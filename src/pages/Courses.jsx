import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { courses, categories, niveaux } from '../data/courses';
import CourseCard from '../components/courses/CourseCard';

export default function Courses() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [recherche, setRecherche] = useState('');
  const [categorieActive, setCategorieActive] = useState(searchParams.get('categorie') || 'Tous');
  const [niveauActif, setNiveauActif] = useState('Tous les niveaux');
  const [tri, setTri] = useState('popularite');

  const coursFiltres = useMemo(() => {
    let result = [...courses];

    if (recherche.trim()) {
      const q = recherche.toLowerCase();
      result = result.filter(c =>
        c.titre.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.categorie.toLowerCase().includes(q)
      );
    }

    if (categorieActive !== 'Tous') {
      result = result.filter(c => c.categorie === categorieActive);
    }

    if (niveauActif !== 'Tous les niveaux') {
      result = result.filter(c => c.niveau === niveauActif);
    }

    switch (tri) {
      case 'prix-asc': result.sort((a, b) => a.prix - b.prix); break;
      case 'prix-desc': result.sort((a, b) => b.prix - a.prix); break;
      case 'note': result.sort((a, b) => b.noteGlobale - a.noteGlobale); break;
      case 'popularite':
      default: result.sort((a, b) => b.nombreInscrits - a.nombreInscrits);
    }

    return result;
  }, [recherche, categorieActive, niveauActif, tri]);

  const handleCategorie = (cat) => {
    setCategorieActive(cat);
    if (cat !== 'Tous') setSearchParams({ categorie: cat });
    else setSearchParams({});
  };

  return (
    <main className="courses-page">
      <div className="courses-hero">
        <div className="container">
          <h1>Toutes nos formations</h1>
          <p>Développez vos compétences en gestion de projet avec nos experts certifiés</p>
          <div className="recherche-wrapper">
            <span className="recherche-icon">🔍</span>
            <input
              type="search"
              placeholder="Rechercher une formation..."
              value={recherche}
              onChange={e => setRecherche(e.target.value)}
              className="recherche-input"
            />
          </div>
        </div>
      </div>

      <div className="container courses-layout">
        {/* FILTRES SIDEBAR */}
        <aside className="filtres-sidebar">
          <div className="filtre-groupe">
            <h3>Catégorie</h3>
            {categories.map(cat => (
              <button
                key={cat}
                className={`filtre-btn ${categorieActive === cat ? 'actif' : ''}`}
                onClick={() => handleCategorie(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="filtre-groupe">
            <h3>Niveau</h3>
            {niveaux.map(niv => (
              <button
                key={niv}
                className={`filtre-btn ${niveauActif === niv ? 'actif' : ''}`}
                onClick={() => setNiveauActif(niv)}
              >
                {niv}
              </button>
            ))}
          </div>
        </aside>

        {/* LISTE DES COURS */}
        <div className="courses-main">
          <div className="courses-toolbar">
            <p className="courses-count">
              <strong>{coursFiltres.length}</strong> formation{coursFiltres.length !== 1 ? 's' : ''} trouvée{coursFiltres.length !== 1 ? 's' : ''}
            </p>
            <div className="tri-wrapper">
              <label htmlFor="tri">Trier par :</label>
              <select id="tri" value={tri} onChange={e => setTri(e.target.value)}>
                <option value="popularite">Popularité</option>
                <option value="note">Note</option>
                <option value="prix-asc">Prix croissant</option>
                <option value="prix-desc">Prix décroissant</option>
              </select>
            </div>
          </div>

          {coursFiltres.length > 0 ? (
            <div className="courses-grid">
              {coursFiltres.map(cours => (
                <CourseCard key={cours.id} cours={cours} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <span>🔍</span>
              <h3>Aucune formation trouvée</h3>
              <p>Essayez d'autres mots-clés ou filtres.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
