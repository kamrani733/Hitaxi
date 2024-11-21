import { ITelegramUser, User } from '../common/types';
import api from './api';

export const LOCAL_STORAGE_USER_KEY = 'user';

export async function registerUserByEmail(email: string, password: string, rememberMe: boolean, isDriver: boolean = false): Promise<User> {
    try {
        const response = await api.post('/auth/register', {
            email,
            password,
            rememberMe,
            isDriver
        });

        saveUserToLocalStorage(response.data);
        return response.data;
    } catch (error: any) {
        throw new Error("Register Failed");
    }
}

export async function loginUserByEmail(email: string, password: string, rememberMe: boolean): Promise<User> {
    try {
        const response = await api.post('/auth/login', {
            email,
            password,
            rememberMe
        });
    
        saveUserToLocalStorage(response.data);
        return response.data;
    } catch (error: any) {
        throw new Error("Login Failed");
    }
}

export async function loginUserByTelegram(user: ITelegramUser, hash: string): Promise<User> {
    try {
        const response = await api.post('/auth/telegram', {
            id: user.id,
            firstName: user.first_name,
            lastName: user.last_name,
            userName: user.username,
            languageCode: user.language_code,
            allowsWriteToPm: user.allows_write_to_pm,
            photoUrl: user.photo_url,
            hash: hash,
        });
    
        saveUserToLocalStorage(response.data);
        return response.data;
    } catch (error: any) {
        throw new Error("Login Failed");
    }
}

export async function loginUserByGoogle(accessToken: string): Promise<User> {
    try {
        const response = await api.post('/auth/google', {
            accessToken,
        });
    
        saveUserToLocalStorage(response.data);
        return response.data;
    } catch (error: any) {
        throw new Error("Login Failed");
    }
}

export async function logoutUser(): Promise<void> {
    try {
        await api.post('/auth/logout');
        localStorage.removeItem(LOCAL_STORAGE_USER_KEY);
    } catch (error: any) {
        throw new Error("Logout Failed");
    }
}

export function getUser(): User | null {
    // First check local storage
    const storedUser = localStorage.getItem(LOCAL_STORAGE_USER_KEY);

    if (storedUser) {
        return JSON.parse(storedUser);
    }

    return null;
}

export function saveUserToLocalStorage(user: User): void {
    localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(user));
}
