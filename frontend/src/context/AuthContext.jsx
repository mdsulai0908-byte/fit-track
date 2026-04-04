import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';
import Cookies from 'js-cookie';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user info is stored
    const storedUser = localStorage.getItem('user');
    const token = Cookies.get('token') || localStorage.getItem('token');
    
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('user', JSON.stringify({ _id: data._id, name: data.name, email: data.email }));
    localStorage.setItem('token', data.token); // Store token
    Cookies.set('token', data.token, { expires: 30 }); // or also use Cookies
    setUser({ _id: data._id, name: data.name, email: data.email });
    return data;
  };

  const register = async (name, email, password) => {
    const { data } = await api.post('/auth/register', { name, email, password });
    localStorage.setItem('user', JSON.stringify({ _id: data._id, name: data.name, email: data.email }));
    localStorage.setItem('token', data.token);
    Cookies.set('token', data.token, { expires: 30 });
    setUser({ _id: data._id, name: data.name, email: data.email });
    return data;
  };

  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    Cookies.remove('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
