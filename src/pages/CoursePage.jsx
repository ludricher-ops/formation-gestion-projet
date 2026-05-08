import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { courses } from '../data/courses';
import { useAuth } from '../context/AuthContext';

export default function CoursePage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user, mettreAJourProgression } = useAuth();
  const [moduleActif, setModuleActif] = useState(null);

  const cours = courses.find(c => c.slug === slug);

  if (!cours) {
    return (
      <div className="not-found container">
        <h1>Formation introuvable</h1>
        <Link to="/formations" className="btn btn-primary">Voir toutes les formations</Link>
      </div>
    );
  }

  const aAchete = user?.coursAchetes?.includes(cours.id);
  const progression = user?.progression?.[cours.id] || [];
  const pctProgression = cours.modules.length > 0
    ? Math.round((progression.length / cours.modules.length) * 100)
    : 0;

  const handleAcheter = () => {
    if (!user) navigate('/inscription', { state: { from: `/formations/${slug}` } });
    else navigate(`/paiement/${cours.id}`);
  };

  const handleModuleClick = (module) => {
    if (!module.gratuit && !aAchete) {
      navigate(`/paiement/${cours.id}`);
      return;
    }
    setModuleActif(module);
    if (user && aAchete) mettreAJourProgression(cours.id, module.id);
  };

  return (
    <main className="course-detail">
      {/* EN-TETE DE LA FORMATION */}
      <div className="course-detail-hero">
        <div className="container course-detail-hero-inner">
          <div className="course-detail-info">
            <div className="breadcrumb">
              <Link to="/formations">Formations</Link> / {cours.categorie}
            </div>
            <h1>{cours.titre}</h1>
            <p className="course-detail-desc">{cours.description}</p>
            <div className="course-detail-meta">
              <span className={`badge ${cours.niveau === 'Débutant' ? 'badge--vert' : cours.niveau === 'Intermédiaire' ? 'badge--orange' : 'badge--rouge'}`}>
                {cours.niveau}
              </span>
              <span>⏱ {cours.duree}</span>
              <span>★ {cours.noteGlobale} ({cours.nombreInscrits.toLocaleString('fr-FR')} apprenants)</span>
              <span>📚 {cours.modules.length} modules</span>
            </div>
            <div className="course-instructeur-info">
              <img src={cours.instructeur.avatar} alt={cours.instructeur.nom} />
              <div>
                <strong>{cours.instructeur.nom}</strong>
                <span>{cours.instructeur.titre}</span>
              </div>
            </div>
          </div>

          {/* CARTE D'ACHAT */}
          <div className="achat-card">
            <img src={cours.image} alt={cours.titre} className="achat-card-img" />
            <div className="achat-card-body">
              {aAchete ? (
                <>
                  <div className="progression-info">
                    <div className="progress-bar">
                      <div className="progress-fill" style={{width: `${pctProgression}%`}} />
                    </div>
                    <span>{pctProgression}% complété</span>
                  </div>
                  <button className="btn btn-primary btn-full" onClick={() => {
                    const premier = cours.modules.find(m => !progression.includes(m.id)) || cours.modules[0];
                    setModuleActif(premier);
                  }}>
                    {pctProgression === 0 ? 'Commencer la formation' : 'Continuer la formation'}
                  </button>
                </>
              ) : (
                <>
                  <div className="achat-prix">
                    <span className="prix-montant">{cours.prix} €</span>
                    <span className="prix-note">Accès à vie · Certificat inclus</span>
                  </div>
                  <button className="btn btn-primary btn-full" onClick={handleAcheter}>
                    Acheter cette formation
                  </button>
                  <button className="btn btn-outline btn-full" onClick={handleAcheter}>
                    Essayer gratuitement
                  </button>
                  <ul className="achat-avantages">
                    <li>✅ Accès illimité et à vie</li>
                    <li>✅ Vidéos HD + articles</li>
                    <li>✅ Certificat de réussite</li>
                    <li>✅ Support de l'instructeur</li>
                    <li>✅ Satisfait ou remboursé 30 jours</li>
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container course-detail-body">
        {/* LECTEUR SI MODULE ACTIF */}
        {moduleActif && (
          <div className="module-lecteur">
            <div className="module-lecteur-header">
              <h2>
                {moduleActif.type === 'video' ? '🎥' : '📄'} {moduleActif.titre}
              </h2>
              <button className="btn btn-ghost btn-sm" onClick={() => setModuleActif(null)}>✕ Fermer</button>
            </div>
            {moduleActif.type === 'video' ? (
              <div className="video-wrapper">
                <iframe
                  src={moduleActif.videoUrl}
                  title={moduleActif.titre}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="article-wrapper">
                <p>{moduleActif.contenu}</p>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
                <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
              </div>
            )}
          </div>
        )}

        <div className="course-detail-columns">
          {/* PROGRAMME */}
          <div className="programme">
            <h2>Programme de la formation</h2>
            <div className="modules-liste">
              {cours.modules.map((module, idx) => {
                const estComplete = progression.includes(module.id);
                const estVerrouille = !module.gratuit && !aAchete;
                return (
                  <button
                    key={module.id}
                    className={`module-item ${moduleActif?.id === module.id ? 'actif' : ''} ${estComplete ? 'complete' : ''}`}
                    onClick={() => handleModuleClick(module)}
                  >
                    <span className="module-numero">
                      {estComplete ? '✅' : estVerrouille ? '🔒' : idx + 1}
                    </span>
                    <div className="module-info">
                      <span className="module-type-badge">
                        {module.type === 'video' ? '🎥 Vidéo' : '📄 Article'}
                      </span>
                      <strong>{module.titre}</strong>
                      <span className="module-duree">{module.duree}</span>
                    </div>
                    {module.gratuit && <span className="badge-gratuit">Gratuit</span>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* OBJECTIFS & PREREQUIS */}
          <div className="course-sidebar-info">
            <div className="info-bloc">
              <h3>Ce que vous apprendrez</h3>
              <ul>
                {cours.objectifs.map((obj, i) => (
                  <li key={i}>✓ {obj}</li>
                ))}
              </ul>
            </div>
            <div className="info-bloc">
              <h3>Prérequis</h3>
              <ul>
                {cours.prerequis.map((p, i) => (
                  <li key={i}>• {p}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
