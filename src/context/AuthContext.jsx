import { API_URL } from '../api';
import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useToast } from './ToastContext';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  useEffect(() => {
    // Check local storage for persistent login
    const storedUser = localStorage.getItem('ride_partner_user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      // Fetch latest user data from DB to stay in sync
      axios.get(`${API_URL}/api/${parsedUser.role === 'admin' ? 'users' : 'riders'}/${parsedUser.id}`)
        .then(res => {
           if (res.data.status === 'restricted') {
             logout();
             addToast('Your account has been restricted. Please contact admin.', 'error');
           } else {
             setUser(res.data);
             localStorage.setItem('ride_partner_user', JSON.stringify(res.data));
           }
        })
        .catch(err => {
           console.error("Failed to refresh user auth state", err);
           if (err.response && ([401, 403, 404].includes(err.response.status))) {
             logout();
             addToast('Your account has been restricted. Please contact admin.', 'error');
           }
        });
    }
    setLoading(false);
  }, []);

  const refreshUser = async () => {
    if (user?.id) {
       try {
         const res = await axios.get(`${API_URL}/api/${user.role === 'admin' ? 'users' : 'riders'}/${user.id}`);
         if (res.data.status === 'restricted') {
           logout();
           addToast('Your account has been restricted. Please contact admin.', 'error');
         } else {
           setUser(res.data);
           localStorage.setItem('ride_partner_user', JSON.stringify(res.data));
         }
       } catch (err) {
         console.error("Failed to refresh user", err);
         if (err.response && ([401, 403, 404].includes(err.response.status))) {
           logout();
           addToast('Your account has been restricted. Please contact admin.', 'error');
         }
       }
    }
  };

  const login = async (email, password) => {
    try {
      const res = await axios.post(`${API_URL}/api/riders/login`, { email, password });
      const userData = res.data.user;
      if (res.data.token) localStorage.setItem('food_session', res.data.token);
      
      // Ensure only valid drivers can log into this specific app
      if (userData.role !== 'delivery-partner' && userData.role !== 'admin') {
         throw new Error('Unauthorized. Only registered Delivery Partners can log in here.');
      }
      
      setUser(userData);
      localStorage.setItem('ride_partner_user', JSON.stringify(userData));
      return userData;
    } catch (err) {
      throw err.response?.data?.error || err.message || 'Login failed';
    }
  };

  const register = async (name, email, password) => {
    try {
      const res = await axios.post(`${API_URL}/api/riders/register`, {
        name,
        email,
        password,
        role: 'delivery-partner'
      });
      const userData = res.data.user;
      if (res.data.token) localStorage.setItem('food_session', res.data.token);
      setUser(userData);
      localStorage.setItem('ride_partner_user', JSON.stringify(userData));
      return userData;
    } catch (err) {
      throw err.response?.data?.error || err.message || 'Registration failed';
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('food_session');
    localStorage.removeItem('ride_partner_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};
