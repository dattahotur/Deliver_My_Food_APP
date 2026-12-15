import axios from 'axios';
import { API_URL } from './api';
const origin = new URL(API_URL || '/', location.href).origin;
function authorization(url) {
  const target = new URL(url, location.href);
  if (target.origin !== origin || !target.pathname.startsWith('/api/')) return null;
  const token = localStorage.getItem('food_session');
  return token ? 'Bearer ' + token : null;
}
axios.interceptors.request.use(config => {
  const value = authorization(config.url);
  if (value) config.headers.Authorization = value;
  return config;
});
