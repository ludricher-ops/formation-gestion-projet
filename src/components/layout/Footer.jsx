import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Link to="/" className="logo">
            <span className="logo-icon">📋</span>
            <span className="logo-text">ProFormation</span>
          </Link>
          <p className="footer-tagline">
            La plateforme de référence pour les chefs de projet francophones.
          </p>
          <div className="footer-social">
            <a href="#" aria-label="LinkedIn" className="social-link">in</a>
            <a href="#" aria-label="Twitter" className="social-link">𝕏</a>
            <a href="#" aria-label="YouTube" className="social-link">▶</a>
          </div>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <h4>Formations</h4>
            <Link to="/formations">Toutes les formations</Link>
            <Link to="/formations?categorie=Fondamentaux">Fondamentaux</Link>
            <Link to="/formations?categorie=Agile">Agile & Scrum</Link>
            <Link to="/formations?categorie=Certification">Certifications</Link>
          </div>
          <div className="footer-col">
            <h4>Plateforme</h4>
            <Link to="/inscription">S'inscrire</Link>
            <Link to="/connexion">Se connecter</Link>
            <Link to="/dashboard">Mon espace</Link>
          </div>
          <div className="footer-col">
            <h4>Informations</h4>
            <a href="#">À propos</a>
            <a href="#">Mentions légales</a>
            <a href="#">Politique de confidentialité</a>
            <a href="#">CGV</a>
            <a href="#">Contact</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>© {new Date().getFullYear()} ProFormation. Tous droits réservés.</p>
          <p>Paiements sécurisés par <strong>Stripe</strong> 🔒</p>
        </div>
      </div>
    </footer>
  );
}
