
//Comunicação via HTTP/JSON

import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001',
});

export default api;
