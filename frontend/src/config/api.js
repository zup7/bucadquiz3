// API Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

export const API_ENDPOINTS = {
  // Services
  SERVICES: `${API_BASE_URL}/services`,
  SERVICE_DETAIL: (id) => `${API_BASE_URL}/service/${id}`,
  
  // Users
  USERS: `${API_BASE_URL}/users`,
  USER_PROFILE: `${API_BASE_URL}/users/profile`,
  
  // Auth
  TOKEN: `${API_BASE_URL}/token/`,
  TOKEN_REFRESH: `${API_BASE_URL}/token/refresh/`,
};

export default API_BASE_URL;
