import axios from "axios";

export const api_auth = axios.create({
    baseURL: 'http://localhost:5000/api/auth',
    withCredentials: true
});

api_auth.interceptors.request.use((config) => {
    return config;
})