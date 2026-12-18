
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const API = axios.create({
    baseURL: API_BASE_URL
});

API.interceptors.request.use((config) => {
    const token = localStorage.getItem("devtrack_token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401 && localStorage.getItem("devtrack_token")) {
            localStorage.removeItem("devtrack_token");
            window.dispatchEvent(new Event("devtrack:unauthorized"));
        }
        return Promise.reject(error);
    }
);

// Get all tasks
export const getTasks = () => API.get("/tasks");

// Create a task
export const createTask = (task) => API.post("/tasks", task);

// Update a task
export const updateTask = (id, task) =>
    API.put(`/tasks/${id}`, task);

// Delete a task
export const deleteTask = (id) =>
    API.delete(`/tasks/${id}`);

export const registerUser = (user) => API.post("/auth/register", user);
export const loginUser = (credentials) => API.post("/auth/login", credentials);
export const getCurrentUser = () => API.get("/auth/me");
    
export default API;
