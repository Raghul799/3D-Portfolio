import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Create axios instance with default config
const api = axios.create({
    baseURL: `${API_BASE_URL}/api`,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor
api.interceptors.request.use(
    (config) => {
        // Add auth token if available
        const token = localStorage.getItem('authToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor
api.interceptors.response.use(
    (response) => response.data,
    (error) => {
        const message = error.response?.data?.message || error.message || 'Something went wrong';
        console.error('API Error:', message);
        return Promise.reject(new Error(message));
    }
);

/**
 * Fetch all projects
 */
export const getProjects = async () => {
    try {
        const response = await api.get('/projects');
        return response;
    } catch (error) {
        console.error('Error fetching projects:', error);
        throw error;
    }
};

/**
 * Fetch single project by ID
 */
export const getProjectById = async (id) => {
    try {
        const response = await api.get(`/projects/${id}`);
        return response;
    } catch (error) {
        console.error('Error fetching project:', error);
        throw error;
    }
};

/**
 * Submit contact form
 */
export const submitContact = async (data) => {
    try {
        const response = await api.post('/contact', data);
        return response;
    } catch (error) {
        console.error('Error submitting contact form:', error);
        throw error;
    }
};

/**
 * Admin login
 */
export const adminLogin = async (credentials) => {
    try {
        const response = await api.post('/auth/login', credentials);
        if (response.token) {
            localStorage.setItem('authToken', response.token);
        }
        return response;
    } catch (error) {
        console.error('Error logging in:', error);
        throw error;
    }
};

/**
 * Admin logout
 */
export const adminLogout = () => {
    localStorage.removeItem('authToken');
};

export default api;
