import axios from 'axios';
import type { User, Product, Order, Quiz, Blog } from '../types';
import type { AuthResponse, LoginCredentials, RegisterData } from '../types/auth';

const API_URL = 'http://localhost:8080/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add token to requests if available
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Auth Services
export const authService = {
    login: (email: string, password: string) =>
        api.post<AuthResponse>('/auth/login', { email, password }),
    
    register: (userData: Partial<User>) =>
        api.post<AuthResponse>('/auth/register', userData),
    
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    }
};

// Product Services
export const productService = {
  getProducts: async (filters: any) => {
    const response = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(filters),
    });
    return response.json();
  },
};

// Order Services
export const orderService = {
    createOrder: (orderData: Partial<Order>) =>
        api.post<Order>('/orders', orderData),
    
    getOrders: () =>
        api.get<Order[]>('/orders'),
    
    getOrder: (id: number) =>
        api.get<Order>(`/orders/${id}`),
    
    updateOrderStatus: (id: number, status: string) =>
        api.patch(`/orders/${id}/status`, { status })
};

// Quiz Services
export const quizService = {
    getQuizzes: () =>
        api.get<Quiz[]>('/quizzes'),
    
    getQuiz: (id: number) =>
        api.get<Quiz>(`/quizzes/${id}`),
    
    submitQuiz: (id: number, answers: Record<number, number>) =>
        api.post(`/quizzes/${id}/submit`, { answers })
};

// Blog Services
export const blogService = {
    getBlogs: () =>
        api.get<Blog[]>('/blogs'),
    
    getBlog: (slug: string) =>
        api.get<Blog>(`/blogs/${slug}`),
    
    createBlog: (blogData: Partial<Blog>) =>
        api.post<Blog>('/blogs', blogData)
};

// User Services
export const userService = {
    getProfile: () =>
        api.get<User>('/users/profile'),
    
    updateProfile: (userData: Partial<User>) =>
        api.patch<User>('/users/profile', userData),
    
    getAddresses: () =>
        api.get('/users/addresses'),
    
    addAddress: (addressData: any) =>
        api.post('/users/addresses', addressData)
};
