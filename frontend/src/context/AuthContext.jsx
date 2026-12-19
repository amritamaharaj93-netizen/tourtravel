import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('wanderly_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem('wanderly_token')));

  const persistSession = useCallback((userData, token) => {
    if (token) localStorage.setItem('wanderly_token', token);
    if (userData) localStorage.setItem('wanderly_user', JSON.stringify(userData));
    setUser(userData);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('wanderly_token');
    localStorage.removeItem('wanderly_user');
    setUser(null);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('wanderly_token');
    if (!token) {
      setLoading(false);
      return;
    }

    authService
      .getMe()
      .then((freshUser) => {
        localStorage.setItem('wanderly_user', JSON.stringify(freshUser));
        setUser(freshUser);
      })
      .catch(() => {
        logout();
      })
      .finally(() => {
        setLoading(false);
      });
  }, [logout]);

  const login = useCallback(
    async (credentials) => {
      const data = await authService.login(credentials);
      persistSession(data.user, data.token);
      return data.user;
    },
    [persistSession]
  );

  const register = useCallback(
    async (payload) => {
      const data = await authService.register(payload);
      persistSession(data.user, data.token);
      return data.user;
    },
    [persistSession]
  );

  const refreshUser = useCallback((updatedUser) => {
    localStorage.setItem('wanderly_user', JSON.stringify(updatedUser));
    setUser(updatedUser);
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === 'admin',
      login,
      register,
      logout,
      refreshUser,
    }),
    [user, loading, login, register, logout, refreshUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
