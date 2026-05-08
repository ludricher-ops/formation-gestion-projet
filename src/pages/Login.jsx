import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/dashboard';

  const [form, setForm] = useState({ email: '', motDePasse: '' });
  const [erreur, setErreur] = useState('');
  const [chargement, setChargement] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setErreur('');
    setChargement(true);
    try {
      await login(form);
      navigate(from, { replace: true });
    } catch (err) {
      setErreur(err.message);
    } finally {
      setChargement(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <Link to="/" className="logo">
            <span className="logo-icon">📋</span>
            <span className="logo-text">ProFormation</span>
          </Link>
          <h1>Connexion</h1>
          <p>Bon retour ! Accédez à vos formations.</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {erreur && <div className="alert alert--erreur">{erreur}</div>}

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
            <label htmlFor="motDePasse">
              Mot de passe
              <a href="#" className="lien-oublie">Mot de passe oublié ?</a>
            </label>
            <input
              id="motDePasse"
              type="password"
              name="motDePasse"
              value={form.motDePasse}
              onChange={handleChange}
              placeholder="Votre mot de passe"
              required
              autoComplete="current-password"
            />
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={chargement}>
            {chargement ? 'Connexion en cours...' : 'Se connecter'}
          </button>
        </form>

        <p className="auth-switch">
          Pas encore de compte ? <Link to="/inscription">S'inscrire gratuitement</Link>
        </p>
      </div>
    </div>
  );
}
