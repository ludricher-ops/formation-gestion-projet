import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ prenom: '', nom: '', email: '', motDePasse: '', confirmation: '' });
  const [erreur, setErreur] = useState('');
  const [chargement, setChargement] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setErreur('');
    if (form.motDePasse !== form.confirmation) {
      setErreur('Les mots de passe ne correspondent pas.');
      return;
    }
    if (form.motDePasse.length < 8) {
      setErreur('Le mot de passe doit contenir au moins 8 caractères.');
      return;
    }
    setChargement(true);
    try {
      await register(form);
      navigate('/dashboard');
    } catch (err) {
      setErreur(err.message);
    } finally {
      setChargement(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card auth-card--large">
        <div className="auth-header">
          <Link to="/" className="logo">
            <span className="logo-icon">📋</span>
            <span className="logo-text">ProFormation</span>
          </Link>
          <h1>Créer un compte</h1>
          <p>Rejoignez +9 000 professionnels en formation.</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {erreur && <div className="alert alert--erreur">{erreur}</div>}

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="prenom">Prénom</label>
              <input
                id="prenom"
                type="text"
                name="prenom"
                value={form.prenom}
                onChange={handleChange}
                placeholder="Jean"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="nom">Nom</label>
              <input
                id="nom"
                type="text"
                name="nom"
                value={form.nom}
                onChange={handleChange}
                placeholder="Dupont"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">Adresse email</label>
            <input
              id="email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="vous@exemple.com"
              required
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="motDePasse">Mot de passe</label>
            <input
              id="motDePasse"
              type="password"
              name="motDePasse"
              value={form.motDePasse}
              onChange={handleChange}
              placeholder="Minimum 8 caractères"
              required
              autoComplete="new-password"
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmation">Confirmer le mot de passe</label>
            <input
              id="confirmation"
              type="password"
              name="confirmation"
              value={form.confirmation}
              onChange={handleChange}
              placeholder="Répétez votre mot de passe"
              required
              autoComplete="new-password"
            />
          </div>

          <p className="cgu-notice">
            En vous inscrivant, vous acceptez nos <a href="#">Conditions Générales</a> et notre <a href="#">Politique de confidentialité</a>.
          </p>

          <button type="submit" className="btn btn-primary btn-full" disabled={chargement}>
            {chargement ? 'Création du compte...' : 'Créer mon compte gratuitement'}
          </button>
        </form>

        <p className="auth-switch">
          Déjà un compte ? <Link to="/connexion">Se connecter</Link>
        </p>
      </div>
    </div>
  );
}
