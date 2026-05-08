import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [dropdownOuvert, setDropdownOuvert] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setDropdownOuvert(false);
  };

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          <span className="logo-icon">📋</span>
          <span className="logo-text">ProFormation</span>
        </Link>

        <nav className={`nav ${menuOuvert ? 'nav--ouvert' : ''}`}>
          <NavLink to="/formations" className={({ isActive }) => `nav-lien ${isActive ? 'actif' : ''}`} onClick={() => setMenuOuvert(false)}>
            Formations
          </NavLink>
          {user && (
            <NavLink to="/dashboard" className={({ isActive }) => `nav-lien ${isActive ? 'actif' : ''}`} onClick={() => setMenuOuvert(false)}>
              Mon espace
            </NavLink>
          )}
        </nav>

        <div className="header-actions">
          {user ? (
            <div className="user-menu">
              <button className="user-menu-btn" onClick={() => setDropdownOuvert(!dropdownOuvert)}>
                <div className="user-avatar">
                  {user.prenom?.charAt(0)}{user.nom?.charAt(0)}
                </div>
                <span className="user-name">{user.prenom}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              {dropdownOuvert && (
                <div className="dropdown">
                  <Link to="/dashboard" className="dropdown-item" onClick={() => setDropdownOuvert(false)}>
                    Mon tableau de bord
                  </Link>
                  <Link to="/dashboard/formations" className="dropdown-item" onClick={() => setDropdownOuvert(false)}>
                    Mes formations
                  </Link>
                  <hr className="dropdown-sep" />
                  <button className="dropdown-item dropdown-item--danger" onClick={handleLogout}>
                    Se déconnecter
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/connexion" className="btn btn-ghost">Se connecter</Link>
              <Link to="/inscription" className="btn btn-primary">S'inscrire</Link>
            </div>
          )}

          <button className="burger" onClick={() => setMenuOuvert(!menuOuvert)} aria-label="Menu">
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
