import React from 'react';
import { Link } from 'react-router-dom';

export default function CourseCard({ cours }) {
  const niveauCouleur = {
    'Débutant': 'badge--vert',
    'Intermédiaire': 'badge--orange',
    'Avancé': 'badge--rouge'
  };

  return (
    <Link to={`/formations/${cours.slug}`} className="course-card">
      <div className="course-card-image">
        <img src={cours.image} alt={cours.titre} loading="lazy" />
        <span className={`badge ${niveauCouleur[cours.niveau] || ''}`}>{cours.niveau}</span>
      </div>
      <div className="course-card-body">
        <span className="course-categorie">{cours.categorie}</span>
        <h3 className="course-titre">{cours.titre}</h3>
        <p className="course-desc">{cours.descriptionCourte}</p>
        <div className="course-meta">
          <span>⏱ {cours.duree}</span>
          <span>★ {cours.noteGlobale}</span>
          <span>👥 {cours.nombreInscrits.toLocaleString('fr-FR')}</span>
        </div>
        <div className="course-footer">
          <div className="course-instructeur">
            <img src={cours.instructeur.avatar} alt={cours.instructeur.nom} />
            <span>{cours.instructeur.nom}</span>
          </div>
          <span className="course-prix">{cours.prix} €</span>
        </div>
      </div>
    </Link>
  );
}
