"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { fetchWithAuth } from '@/lib/api';

interface User {
    id: string;
    email: string;
    name: string;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();
    const pathname = usePathname();

    const checkAuth = async () => {
        try {
            const userData = await fetchWithAuth('/auth/me/');
            setUser(userData);
        } catch (error) {
            setUser(null);
            // Only redirect if we're not already on an auth page
            if (!['/login', '/register', '/forgot-password', '/reset-password'].includes(pathname)) {
                // router.push('/login'); // We'll handle this in middleware or ProtectedRoute
            }
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        checkAuth();
    }, [pathname]);

    const login = async (email: string, password: string) => {
        await fetchWithAuth('/auth/login/', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        });

        const userData = await fetchWithAuth('/auth/me/');
        setUser(userData);
        router.push('/dashboard');
    };

    const register = async (name: string, email: string, password: string) => {
        await fetchWithAuth('/auth/register/', {
            method: 'POST',
            body: JSON.stringify({ name, email, password }),
        });
        // Auto-login after successful registration
        await login(email, password);
    };

    const logout = async () => {
        try {
            await fetchWithAuth('/auth/logout/', { method: 'POST' });
        } catch (err) {
            console.error("Logout failed", err);
        } finally {
            setUser(null);
            router.push('/login');
        }
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
