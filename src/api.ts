// src/api.ts
import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5001/api/auth',
});

export default api;
