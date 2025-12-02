const API_BASE_URL = import.meta.env.PROD 
  ? 'https://app.powerfolio.in/shootingzone_be'
  : 'http://localhost:3001';

export const API_URL = API_BASE_URL;
