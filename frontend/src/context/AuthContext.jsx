import React, { createContext, useState, useEffect, useContext } from 'react';
import axiosInstance from '../api/axios';
import Cookies from 'js-cookie';
import { toast } from 'react-toastify';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const token = Cookies.get('token');
      if (token) {
        try {
          // fetch user profile
          const res = await axiosInstance.get('/auth/me');
          setUser(res.data.user); // Contains user details and role
        } catch (error) {
          console.error("Auth context error:", error);
          Cookies.remove('token');
          setUser(null);
        }
      }
      setLoading(false);
    };

    fetchUser();
  }, []);

  const login = (userData, token) => {
    Cookies.set('token', token, { expires: 30 }); // 30 days
    setUser(userData);
  };

  const logout = () => {
    Cookies.remove('token');
    setUser(null);
    toast.info("Logged out successfully");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
