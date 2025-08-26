import type { User } from './index';

export interface AuthResponse {
    token: string;
    user: User;
    message?: string;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegisterData extends Partial<User> {
    password: string;
    confirmPassword: string;
}
