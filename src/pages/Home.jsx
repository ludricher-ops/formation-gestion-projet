import React from 'react';
import { Link } from 'react-router-dom';
import { courses } from '../data/courses';
import CourseCard from '../components/courses/CourseCard';

const stats = [
  { valeur: '9 000+', label: 'Apprenants actifs' },
  { valeur: '6', label: 'Formations disponibles' },
  { valeur: '4.8/5', label: 'Note moyenne' },
  { valeur: '100%', label: 'En ligne & à votre rythme' },
];

const temoignages = [
  {
    nom: 'Sarah K.',
    poste: 'Chef de projet IT, Paris',
    avatar: 'https://randomuser.me/api/portraits/women/12.jpg',
    texte: 'La formation Agile & Scrum a transformé ma façon de travailler. En 3 semaines, j\'ai pu mettre en place les sprints dans mon équipe avec des résultats immédiats.'
  },
  {
    nom: 'Marc L.',
    poste: 'PMO Manager, Lyon',
    avatar: 'https://randomuser.me/api/portraits/men/43.jpg',
    texte: 'J\'ai obtenu ma certification PMP grâce à la préparation ProFormation. Les examens blancs sont excellents et l\'instructeur Alexandre répond à toutes les questions.'
  },
  {
    nom: 'Fatima B.',
    poste: 'Consultante, Marseille',
    avatar: 'https://randomuser.me/api/portraits/women/65.jpg',
    texte: 'Contenu de très haute qualité, vraiment adapté au marché français. Je recommande ProFormation à tous mes collègues qui veulent progresser en gestion de projet.'
  }
];

export default function Home() {
  const coursVedette = courses.slice(0, 3);

  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-content">
            <span className="hero-badge">🏆 Plateforme n°1 en gestion de projet</span>
            <h1 className="hero-titre">
              Devenez un chef de projet<br />
              <span className="gradient-text">reconnu et performant</span>
            </h1>
            <p className="hero-sous-titre">
              Formations 100% en ligne, en français, dispensées par des experts certifiés.
              Avancez à votre rythme, obtenez vos certifications.
            </p>
            <div className="hero-cta">
              <Link to="/formations" className="btn btn-primary btn-lg">
                Découvrir les formations
              </Link>
              <Link to="/inscription" className="btn btn-ghost btn-lg">
                Essayer gratuitement
              </Link>
            </div>
            <div className="hero-preuves">
              <div className="preuve">
                <img src="https://randomuser.me/api/portraits/women/12.jpg" alt="" />
                <img src="https://randomuser.me/api/portraits/men/43.jpg" alt="" />
                <img src="https://randomuser.me/api/portraits/women/65.jpg" alt="" />
              </div>
              <p>Rejoignez <strong>9 000+ professionnels</strong> déjà en formation</p>
            </div>
          </div>
          <div className="hero-visuel">
            <div className="hero-card flottant">
              <div className="hero-card-header">
                <span>📊</span>
                <span>Votre progression</span>
              </div>
              <div className="hero-progress-list">
                <div className="hero-progress-item">
                  <span>Fondamentaux</span>
                  <div className="progress-bar"><div className="progress-fill" style={{width:'85%'}}/></div>
                  <span>85%</span>
                </div>
                <div className="hero-progress-item">
                  <span>Agile & Scrum</span>
                  <div className="progress-bar"><div className="progress-fill" style={{width:'60%'}}/></div>
                  <span>60%</span>
                </div>
                <div className="hero-progress-item">
                  <span>Leadership</span>
                  <div className="progress-bar"><div className="progress-fill" style={{width:'30%'}}/></div>
                  <span>30%</span>
                </div>
              </div>
              <div className="hero-card-badge">🎓 Certification PMP en cours</div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-section">
        <div className="container stats-grid">
          {stats.map((s, i) => (
            <div key={i} className="stat-item">
              <span className="stat-valeur">{s.valeur}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FORMATIONS VEDETTES */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Nos formations les plus populaires</h2>
            <p>Choisies par des milliers de professionnels francophones</p>
          </div>
          <div className="courses-grid">
            {coursVedette.map(cours => (
              <CourseCard key={cours.id} cours={cours} />
            ))}
          </div>
          <div className="section-cta">
            <Link to="/formations" className="btn btn-outline">
              Voir toutes les formations →
            </Link>
          </div>
        </div>
      </section>

      {/* POURQUOI NOUS */}
      <section className="section section--gris">
        <div className="container">
          <div className="section-header">
            <h2>Pourquoi choisir ProFormation ?</h2>
          </div>
          <div className="avantages-grid">
            {[
              { icon: '🎥', titre: 'Vidéos HD + articles', desc: 'Contenu riche combinant vidéos professionnelles et articles de référence.' },
              { icon: '⏰', titre: 'À votre rythme', desc: 'Apprenez quand vous voulez, depuis n\'importe quel appareil.' },
              { icon: '🏆', titre: 'Certifications reconnues', desc: 'Préparez PMP, Prince2, Scrum Master avec nos experts.' },
              { icon: '🇫🇷', titre: '100% en français', desc: 'Contenu pensé pour le marché francophone, sans barrière linguistique.' },
              { icon: '💬', titre: 'Support réactif', desc: 'Posez vos questions directement aux instructeurs via notre forum.' },
              { icon: '♾️', titre: 'Accès à vie', desc: 'Achetez une fois, accédez pour toujours avec toutes les mises à jour.' },
            ].map((a, i) => (
              <div key={i} className="avantage-item">
                <span className="avantage-icon">{a.icon}</span>
                <h3>{a.titre}</h3>
                <p>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEMOIGNAGES */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Ce que disent nos apprenants</h2>
          </div>
          <div className="temoignages-grid">
            {temoignages.map((t, i) => (
              <div key={i} className="temoignage-card">
                <div className="temoignage-etoiles">★★★★★</div>
                <p className="temoignage-texte">"{t.texte}"</p>
                <div className="temoignage-auteur">
                  <img src={t.avatar} alt={t.nom} />
                  <div>
                    <strong>{t.nom}</strong>
                    <span>{t.poste}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="section cta-final">
        <div className="container cta-final-inner">
          <h2>Prêt à faire progresser votre carrière ?</h2>
          <p>Rejoignez des milliers de professionnels qui ont transformé leur pratique de la gestion de projet.</p>
          <div className="hero-cta">
            <Link to="/formations" className="btn btn-primary btn-lg">
              Commencer maintenant
            </Link>
            <Link to="/inscription" className="btn btn-outline-blanc btn-lg">
              Créer un compte gratuit
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
