import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { courses } from '../data/courses';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate('/connexion');
    return null;
  }

  const coursAchetes = courses.filter(c => user.coursAchetes?.includes(c.id));
  const totalModules = coursAchetes.reduce((sum, c) => sum + c.modules.length, 0);
  const modulesCompletes = coursAchetes.reduce((sum, c) => {
    return sum + (user.progression?.[c.id]?.length || 0);
  }, 0);

  const dateInscription = new Date(user.dateInscription).toLocaleDateString('fr-FR', {
    year: 'numeric', month: 'long', day: 'numeric'
  });

  return (
    <main className="dashboard">
      <div className="container">
        {/* EN-TETE */}
        <div className="dashboard-header">
          <div>
            <h1>Bonjour, {user.prenom} 👋</h1>
            <p>Membre depuis le {dateInscription}</p>
          </div>
          <Link to="/formations" className="btn btn-primary">
            + Nouvelle formation
          </Link>
        </div>

        {/* STATS */}
        <div className="dashboard-stats">
          <div className="dash-stat">
            <span className="dash-stat-val">{coursAchetes.length}</span>
            <span className="dash-stat-label">Formation{coursAchetes.length !== 1 ? 's' : ''} achetée{coursAchetes.length !== 1 ? 's' : ''}</span>
          </div>
          <div className="dash-stat">
            <span className="dash-stat-val">{modulesCompletes}</span>
            <span className="dash-stat-label">Module{modulesCompletes !== 1 ? 's' : ''} complété{modulesCompletes !== 1 ? 's' : ''}</span>
          </div>
          <div className="dash-stat">
            <span className="dash-stat-val">
              {totalModules > 0 ? Math.round((modulesCompletes / totalModules) * 100) : 0}%
            </span>
            <span className="dash-stat-label">Progression globale</span>
          </div>
          <div className="dash-stat">
            <span className="dash-stat-val">
              {coursAchetes.filter(c => {
                const modules = c.modules.length;
                const completes = user.progression?.[c.id]?.length || 0;
                return modules > 0 && completes === modules;
              }).length}
            </span>
            <span className="dash-stat-label">Formation{coursAchetes.length !== 1 ? 's' : ''} terminée{coursAchetes.length !== 1 ? 's' : ''}</span>
          </div>
        </div>

        {/* MES FORMATIONS */}
        <section className="dashboard-section">
          <h2>Mes formations</h2>
          {coursAchetes.length === 0 ? (
            <div className="dashboard-empty">
              <span>🎓</span>
              <h3>Vous n'avez pas encore de formation</h3>
              <p>Explorez notre catalogue et commencez votre premier cours dès aujourd'hui !</p>
              <Link to="/formations" className="btn btn-primary">Voir les formations</Link>
            </div>
          ) : (
            <div className="dashboard-courses">
              {coursAchetes.map(cours => {
                const completes = user.progression?.[cours.id]?.length || 0;
                const total = cours.modules.length;
                const pct = total > 0 ? Math.round((completes / total) * 100) : 0;
                const estTermine = total > 0 && completes === total;

                return (
                  <div key={cours.id} className="dashboard-course-card">
                    <img src={cours.image} alt={cours.titre} />
                    <div className="dashboard-course-info">
                      <div className="dashboard-course-top">
                        <span className="course-categorie">{cours.categorie}</span>
                        {estTermine && <span className="badge badge--vert">Terminé 🎓</span>}
                      </div>
                      <h3>{cours.titre}</h3>
                      <p>Par {cours.instructeur.nom}</p>
                      <div className="dashboard-progression">
                        <div className="progress-bar">
                          <div className="progress-fill" style={{width: `${pct}%`}} />
                        </div>
                        <span>{completes}/{total} modules · {pct}%</span>
                      </div>
                      <Link to={`/formations/${cours.slug}`} className="btn btn-outline btn-sm">
                        {pct === 0 ? 'Commencer' : estTermine ? 'Revoir' : 'Continuer →'}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* FORMATIONS RECOMMANDEES */}
        {coursAchetes.length < courses.length && (
          <section className="dashboard-section">
            <h2>Formations recommandées pour vous</h2>
            <div className="dashboard-recommandes">
              {courses
                .filter(c => !user.coursAchetes?.includes(c.id))
                .slice(0, 3)
                .map(cours => (
                  <Link to={`/formations/${cours.slug}`} key={cours.id} className="recommande-card">
                    <img src={cours.image} alt={cours.titre} />
                    <div className="recommande-info">
                      <strong>{cours.titre}</strong>
                      <span>{cours.niveau} · {cours.duree}</span>
                      <span className="recommande-prix">{cours.prix} €</span>
                    </div>
                  </Link>
                ))
              }
            </div>
          </section>
        )}

        {/* PROFIL */}
        <section className="dashboard-section">
          <h2>Mon profil</h2>
          <div className="profil-card">
            <div className="profil-avatar-large">
              {user.prenom?.charAt(0)}{user.nom?.charAt(0)}
            </div>
            <div className="profil-info">
              <p><strong>Nom :</strong> {user.prenom} {user.nom}</p>
              <p><strong>Email :</strong> {user.email}</p>
              <p><strong>Membre depuis :</strong> {dateInscription}</p>
            </div>
            <button className="btn btn-ghost btn-danger" onClick={() => { logout(); navigate('/'); }}>
              Se déconnecter
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
