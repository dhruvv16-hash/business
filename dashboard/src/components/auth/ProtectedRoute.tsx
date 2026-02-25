"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Loader2 } from 'lucide-react';
import { ClientIcon } from '@/components/ui/ClientIcon';

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { isAuthenticated, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push('/login');
        }
    }, [isLoading, isAuthenticated, router]);

    if (isLoading) {
        return (
            <div className="h-screen flex items-center justify-center bg-[#0f172a]">
                <div className="text-center">
                    <ClientIcon>
                        <Loader2 className="animate-spin text-blue-500 mb-4 mx-auto" size={48} />
                    </ClientIcon>
                    <p className="text-slate-400">Authenticating...</p>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return null;
    }

    return <>{children}</>;
}
