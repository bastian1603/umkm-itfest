import axios from "axios";


export const api_general = axios.create({
    baseURL: 'http://localhost:5000',
    withCredentials: true
});

api_general.interceptors.request.use((config) => {
    return config;
})