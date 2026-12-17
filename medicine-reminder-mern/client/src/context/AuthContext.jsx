import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const token = localStorage.getItem('medtime_token');
    if (!token) { setLoading(false); return; }
    api.get('/auth/me').then(({ data }) => setUser(data.user)).catch(() => { localStorage.removeItem('medtime_token'); }).finally(() => setLoading(false));
  }, []);
  const authenticate = async (path, values) => {
    const { data } = await api.post(path, values);
    localStorage.setItem('medtime_token', data.token);
    setUser(data.user);
  };
  const logout = () => { localStorage.removeItem('medtime_token'); setUser(null); };
  return <AuthContext.Provider value={{ user, loading, login: values => authenticate('/auth/login', values), register: values => authenticate('/auth/register', values), logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
