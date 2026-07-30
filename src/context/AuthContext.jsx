import { createContext, useContext, useState, useEffect } from 'react';

const Ctx = createContext(null);
const API = import.meta.env.VITE_API_URL || '/api';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('dm_token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      fetch(`${API}/auth/me`, { headers: { Authorization: `Bearer ${token}` } })
        .then(r => r.ok ? r.json() : null)
        .then(u => { setUser(u); setLoading(false); })
        .catch(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [token]);

  function login(tok, userData) {
    localStorage.setItem('dm_token', tok);
    setToken(tok);
    setUser(userData);
  }

  function logout() {
    localStorage.removeItem('dm_token');
    setToken(null);
    setUser(null);
  }

  function refreshSubscription(newToken) {
    if (newToken) {
      localStorage.setItem('dm_token', newToken);
      setToken(newToken);
    }
    setUser(u => u ? { ...u, isSubscribed: true } : u);
  }

  return (
    <Ctx.Provider value={{ user, token, loading, login, logout, refreshSubscription, API }}>
      {children}
    </Ctx.Provider>
  );
}

export const useAuth = () => useContext(Ctx);
