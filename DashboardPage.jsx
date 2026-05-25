import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem('ncei_user')); } catch { return null; }
  });

  const signIn = (userData) => {
    const u = { ...userData, role: userData.email === 'admin@ncei.lb' ? 'admin' : 'member' };
    sessionStorage.setItem('ncei_user', JSON.stringify(u));
    setUser(u);
  };

  const signOut = () => {
    sessionStorage.removeItem('ncei_user');
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, signIn, signOut }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
