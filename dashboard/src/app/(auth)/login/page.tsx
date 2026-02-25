"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Mail, Lock, Loader2, AlertCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import ClientOnly from '@/components/utils/ClientOnly';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { login } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsSubmitting(true);

        try {
            await login(email, password);
        } catch (err: any) {
            setError(err.message || 'Login failed. Please check your credentials.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            suppressHydrationWarning={true}
        >
            <div className="mb-10">
                <h2 className="text-3xl font-bold text-white tracking-tight text-center lg:text-left">Welcome Back</h2>
                <p className="text-slate-400 text-sm mt-2 font-medium text-center lg:text-left leading-relaxed">Please sign in to your enterprise terminal</p>
            </div>

            {error && (
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-sm flex items-center gap-3 backdrop-blur-md"
                >
                    <ClientOnly>
                        <AlertCircle size={18} />
                    </ClientOnly>
                    <span className="font-medium">{error}</span>
                </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2.5">
                    <label className="text-sm font-semibold text-slate-300 ml-1">Email Connection</label>
                    <div className="relative group">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors duration-300">
                            <ClientOnly>
                                <Mail size={18} />
                            </ClientOnly>
                        </div>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-[#0f172a]/40 border border-slate-700/50 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/40 transition-all duration-300 shadow-xl"
                            placeholder="admin@panelmind.ai"
                        />
                    </div>
                </div>

                <div className="space-y-2.5">
                    <div className="flex items-center justify-between ml-1">
                        <label className="text-sm font-semibold text-slate-300">Access Key</label>
                        <Link href="/forgot-password" size="sm" className="text-xs text-blue-500 hover:text-blue-400 font-bold transition-colors">
                            Forgot?
                        </Link>
                    </div>
                    <div className="relative group">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors duration-300">
                            <ClientOnly>
                                <Lock size={18} />
                            </ClientOnly>
                        </div>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-[#0f172a]/40 border border-slate-700/50 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/40 transition-all duration-300 shadow-xl"
                            placeholder="••••••••"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-4.5 rounded-2xl transition-all duration-300 shadow-2xl shadow-blue-600/30 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group active:scale-[0.98] transform mt-8"
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="animate-spin" size={20} />
                            <span className="tracking-wide">Authenticating...</span>
                        </>
                    ) : (
                        <>
                            <span className="tracking-wide text-lg">Initialize Access</span>
                            <ClientOnly>
                                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </ClientOnly>
                        </>
                    )}
                </button>
            </form>

            <div className="mt-12 pt-8 border-t border-slate-800/60 text-center text-sm">
                <span className="text-slate-500 font-medium">New terminal access? </span>
                <Link href="/register" className="text-blue-500 hover:text-blue-400 font-bold ml-1 transition-colors">
                    Request Credentials
                </Link>
            </div>
        </motion.div>
    );
}
