import { createContext, useContext, useEffect, useState } from 'react';
import { storage, KEYS } from '../utils/storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [ready, setReady] = useState(false);

  // Restore session on mount so auth survives a page refresh
  useEffect(() => {
    const saved = storage.read(KEYS.CURRENT_USER, null);
    if (saved) setCurrentUser(saved);
    setReady(true);
  }, []);

  const register = ({ name, email, password }) => {
    const users = storage.read(KEYS.USERS, []);
    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { ok: false, message: 'An account with this email already exists.' };
    }
    const newUser = { name: name.trim(), email: email.trim().toLowerCase(), password };
    storage.write(KEYS.USERS, [...users, newUser]);
    const publicUser = { name: newUser.name, email: newUser.email };
    storage.write(KEYS.CURRENT_USER, publicUser);
    setCurrentUser(publicUser);
    return { ok: true };
  };

  const login = ({ email, password }) => {
    const users = storage.read(KEYS.USERS, []);
    const found = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!found || found.password !== password) {
      return { ok: false, message: 'Incorrect email or password.' };
    }
    const publicUser = { name: found.name, email: found.email };
    storage.write(KEYS.CURRENT_USER, publicUser);
    setCurrentUser(publicUser);
    return { ok: true };
  };

  const logout = () => {
    localStorage.removeItem(KEYS.CURRENT_USER);
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, ready, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
