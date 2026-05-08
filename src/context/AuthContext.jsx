import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('pfgp_user');
    if (saved) {
      setUser(JSON.parse(saved));
    }
    setLoading(false);
  }, []);

  const register = async ({ prenom, nom, email, motDePasse }) => {
    // En production : appel API vers votre backend
    const users = JSON.parse(localStorage.getItem('pfgp_users') || '[]');
    if (users.find(u => u.email === email)) {
      throw new Error('Un compte existe déjà avec cet email.');
    }
    const newUser = {
      id: Date.now(),
      prenom,
      nom,
      email,
      coursAchetes: [],
      progression: {},
      dateInscription: new Date().toISOString()
    };
    users.push({ ...newUser, motDePasse });
    localStorage.setItem('pfgp_users', JSON.stringify(users));
    localStorage.setItem('pfgp_user', JSON.stringify(newUser));
    setUser(newUser);
    return newUser;
  };

  const login = async ({ email, motDePasse }) => {
    // En production : appel API vers votre backend avec JWT
    const users = JSON.parse(localStorage.getItem('pfgp_users') || '[]');
    const found = users.find(u => u.email === email && u.motDePasse === motDePasse);
    if (!found) {
      throw new Error('Email ou mot de passe incorrect.');
    }
    const { motDePasse: _, ...userData } = found;
    localStorage.setItem('pfgp_user', JSON.stringify(userData));
    setUser(userData);
    return userData;
  };

  const logout = () => {
    localStorage.removeItem('pfgp_user');
    setUser(null);
  };

  const acheterCours = (courseId) => {
    const updated = {
      ...user,
      coursAchetes: [...(user.coursAchetes || []), courseId]
    };
    const users = JSON.parse(localStorage.getItem('pfgp_users') || '[]');
    const idx = users.findIndex(u => u.id === user.id);
    if (idx !== -1) {
      users[idx] = { ...users[idx], coursAchetes: updated.coursAchetes };
      localStorage.setItem('pfgp_users', JSON.stringify(users));
    }
    localStorage.setItem('pfgp_user', JSON.stringify(updated));
    setUser(updated);
  };

  const mettreAJourProgression = (courseId, moduleId) => {
    const progression = { ...(user.progression || {}) };
    if (!progression[courseId]) progression[courseId] = [];
    if (!progression[courseId].includes(moduleId)) {
      progression[courseId] = [...progression[courseId], moduleId];
    }
    const updated = { ...user, progression };
    const users = JSON.parse(localStorage.getItem('pfgp_users') || '[]');
    const idx = users.findIndex(u => u.id === user.id);
    if (idx !== -1) {
      users[idx] = { ...users[idx], progression };
      localStorage.setItem('pfgp_users', JSON.stringify(users));
    }
    localStorage.setItem('pfgp_user', JSON.stringify(updated));
    setUser(updated);
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      register,
      login,
      logout,
      acheterCours,
      mettreAJourProgression
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth doit être utilisé dans AuthProvider');
  return ctx;
}
