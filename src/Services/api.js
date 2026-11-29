import axios from 'axios';

const API = axios.create({
    baseURL: 'https://todo-list-backend-restart.onrender.com/api',
});

API.interceptors.request.use((req) => {
    const token = localStorage.getItem('token');

    if (token) {
        req.headers.Authorization = `Bearer ${token}`;
    }

    return req;
});

export default API;
//test32@gmail.com
//password1234