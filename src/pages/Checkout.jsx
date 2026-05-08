import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { courses } from '../data/courses';
import { useAuth } from '../context/AuthContext';

/*
 * INTEGRATION STRIPE
 * ------------------
 * Pour connecter Stripe en production :
 * 1. npm install @stripe/stripe-js @stripe/react-stripe-js
 * 2. Remplacer la clé ci-dessous par votre clé publique Stripe
 * 3. Créer un endpoint backend (Node.js/Python) qui crée un PaymentIntent
 * 4. Utiliser <Elements> + <PaymentElement> de @stripe/react-stripe-js
 *
 * const stripePromise = loadStripe('pk_live_VOTRE_CLE_PUBLIQUE');
 */

export default function Checkout() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { user, acheterCours } = useAuth();

  const cours = courses.find(c => c.id === parseInt(courseId));
  const [etape, setEtape] = useState('recap'); // 'recap' | 'paiement' | 'succes'
  const [chargement, setChargement] = useState(false);
  const [form, setForm] = useState({
    nomCarte: '',
    numeroCarte: '',
    expiration: '',
    cvv: ''
  });
  const [erreur, setErreur] = useState('');

  if (!cours) return (
    <div className="not-found container">
      <h1>Formation introuvable</h1>
      <Link to="/formations" className="btn btn-primary">Voir les formations</Link>
    </div>
  );

  if (!user) {
    navigate('/connexion', { state: { from: `/paiement/${courseId}` } });
    return null;
  }

  if (user.coursAchetes?.includes(cours.id)) {
    navigate(`/formations/${cours.slug}`);
    return null;
  }

  const handleChange = e => {
    let val = e.target.value;
    if (e.target.name === 'numeroCarte') {
      val = val.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19);
    }
    if (e.target.name === 'expiration') {
      val = val.replace(/\D/g, '').replace(/^(\d{2})(\d)/, '$1/$2').slice(0, 5);
    }
    if (e.target.name === 'cvv') {
      val = val.replace(/\D/g, '').slice(0, 3);
    }
    setForm({ ...form, [e.target.name]: val });
  };

  const handlePayer = async e => {
    e.preventDefault();
    setErreur('');

    // Validation basique
    if (form.numeroCarte.replace(/\s/g, '').length !== 16) {
      setErreur('Numéro de carte invalide.');
      return;
    }
    if (form.cvv.length !== 3) {
      setErreur('CVV invalide.');
      return;
    }

    setChargement(true);

    /*
     * ICI : En production, vous enverrez une requête à votre backend
     * qui créera un PaymentIntent Stripe et renverra le client_secret.
     * Puis vous utiliserez stripe.confirmCardPayment(clientSecret, ...).
     */

    // Simulation d'un paiement (2 secondes)
    await new Promise(r => setTimeout(r, 2000));

    acheterCours(cours.id);
    setEtape('succes');
    setChargement(false);
  };

  if (etape === 'succes') {
    return (
      <div className="checkout-succes">
        <div className="succes-card">
          <div className="succes-icon">🎉</div>
          <h1>Paiement confirmé !</h1>
          <p>Vous avez maintenant accès à <strong>"{cours.titre}"</strong>.</p>
          <p className="succes-email">Un reçu a été envoyé à <strong>{user.email}</strong>.</p>
          <div className="succes-actions">
            <Link to={`/formations/${cours.slug}`} className="btn btn-primary btn-lg">
              Commencer la formation →
            </Link>
            <Link to="/dashboard" className="btn btn-ghost">
              Mon tableau de bord
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className="checkout-page">
      <div className="container checkout-inner">
        {/* FORMULAIRE PAIEMENT */}
        <div className="checkout-form-wrapper">
          <div className="checkout-steps">
            <span className={etape === 'recap' ? 'step actif' : 'step complete'}>1. Récapitulatif</span>
            <span className="step-sep">›</span>
            <span className={etape === 'paiement' ? 'step actif' : 'step'}>2. Paiement</span>
          </div>

          {etape === 'recap' && (
            <div className="checkout-recap">
              <h2>Récapitulatif de votre commande</h2>
              <div className="recap-cours">
                <img src={cours.image} alt={cours.titre} />
                <div>
                  <h3>{cours.titre}</h3>
                  <p>Par {cours.instructeur.nom}</p>
                  <p>⏱ {cours.duree} · {cours.modules.length} modules</p>
                </div>
              </div>
              <div className="recap-total">
                <div className="recap-ligne">
                  <span>Sous-total</span>
                  <span>{cours.prix} €</span>
                </div>
                <div className="recap-ligne recap-ligne--total">
                  <strong>Total TTC</strong>
                  <strong>{cours.prix} €</strong>
                </div>
              </div>
              <div className="garantie-notice">
                🛡️ Satisfait ou remboursé sous 30 jours, sans conditions.
              </div>
              <button className="btn btn-primary btn-full btn-lg" onClick={() => setEtape('paiement')}>
                Procéder au paiement →
              </button>
            </div>
          )}

          {etape === 'paiement' && (
            <form onSubmit={handlePayer} className="paiement-form">
              <h2>Informations de paiement</h2>
              <div className="stripe-notice">
                <span>🔒</span>
                <span>Paiement sécurisé par <strong>Stripe</strong>. Vos données bancaires sont chiffrées.</span>
              </div>

              {erreur && <div className="alert alert--erreur">{erreur}</div>}

              <div className="form-group">
                <label>Nom sur la carte</label>
                <input
                  type="text"
                  name="nomCarte"
                  value={form.nomCarte}
                  onChange={handleChange}
                  placeholder="Jean Dupont"
                  required
                />
              </div>
              <div className="form-group">
                <label>Numéro de carte</label>
                <input
                  type="text"
                  name="numeroCarte"
                  value={form.numeroCarte}
                  onChange={handleChange}
                  placeholder="1234 5678 9012 3456"
                  required
                  inputMode="numeric"
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Date d'expiration</label>
                  <input
                    type="text"
                    name="expiration"
                    value={form.expiration}
                    onChange={handleChange}
                    placeholder="MM/AA"
                    required
                    inputMode="numeric"
                  />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input
                    type="text"
                    name="cvv"
                    value={form.cvv}
                    onChange={handleChange}
                    placeholder="123"
                    required
                    inputMode="numeric"
                  />
                </div>
              </div>

              <div className="paiement-actions">
                <button type="button" className="btn btn-ghost" onClick={() => setEtape('recap')}>
                  ← Retour
                </button>
                <button type="submit" className="btn btn-primary btn-lg" disabled={chargement}>
                  {chargement ? '⏳ Traitement...' : `Payer ${cours.prix} €`}
                </button>
              </div>

              <div className="cartes-acceptees">
                <span>Cartes acceptées :</span>
                <span>💳 Visa · Mastercard · American Express</span>
              </div>
            </form>
          )}
        </div>

        {/* RECAPITULATIF LATERAL */}
        <div className="checkout-sidebar">
          <div className="checkout-sidebar-card">
            <img src={cours.image} alt={cours.titre} />
            <h3>{cours.titre}</h3>
            <p>Par {cours.instructeur.nom}</p>
            <hr />
            <div className="sidebar-total">
              <strong>Total</strong>
              <strong className="sidebar-prix">{cours.prix} €</strong>
            </div>
            <ul className="achat-avantages">
              <li>✅ Accès illimité et à vie</li>
              <li>✅ Certificat de réussite</li>
              <li>✅ Remboursé sous 30 jours</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
