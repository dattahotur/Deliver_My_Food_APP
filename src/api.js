// Set VITE_API_URL to the ShareMyFood backend origin, without /api.
export const API_URL = (import.meta.env.VITE_LOCAL_API_URL || import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? 'http://localhost:5000' : 'https://api-gateway-g0a8.onrender.com')
).replace(/\/+$/, '');
