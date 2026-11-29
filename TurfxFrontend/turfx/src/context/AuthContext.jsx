/**
 * Holds the logged-in user's NON-SENSITIVE profile ({ userId, fullName, role }) for the current tab.
 *
 * The backend currently returns no JWT, so this is only a UI convenience (to pick the right dashboard
 * and show the user's name). It is NOT a security boundary: the backend must authorise every request.
 * Passwords and OTPs are never stored. When JWT is added, keep the token in memory (or an httpOnly
 * cookie set by the backend) and attach it in services/api.js.
 */
import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { isKnownRole } from '../config/routes';

const STORAGE_KEY = 'turfx.session';
const AuthContext = createContext(null);

function readStoredUser() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const u = JSON.parse(raw);
    return u && u.userId != null && typeof u.fullName === 'string' && isKnownRole(u.role) ? u : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);

  const login = useCallback(({ userId, fullName, role }) => {
    const profile = { userId, fullName, role };
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      /* storage unavailable: keep the session in memory only */
    }
    setUser(profile);
  }, []);

  const logout = useCallback(() => {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, login, logout }), [user, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>.');
  return ctx;
}
