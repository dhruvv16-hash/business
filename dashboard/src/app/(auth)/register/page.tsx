"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Mail, Lock, User as UserIcon, Loader2, AlertCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import ClientOnly from '@/components/utils/ClientOnly';

export default function RegisterPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { register } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsSubmitting(true);

        try {
            await register(name, email, password);
        } catch (err: any) {
            setError(err.message || 'Registration failed. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            suppressHydrationWarning={true}
        >
            <div className="mb-10 text-center lg:text-left">
                <h2 className="text-3xl font-bold text-white tracking-tight">Create Account</h2>
                <p className="text-slate-400 text-sm mt-2 font-medium leading-relaxed">Join the industrial intelligence ecosystem</p>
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
                    <label className="text-sm font-semibold text-slate-300 ml-1">Full Identity</label>
                    <div className="relative group">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors duration-300">
                            <ClientOnly>
                                <UserIcon size={18} />
                            </ClientOnly>
                        </div>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-[#0f172a]/40 border border-slate-700/50 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/40 transition-all duration-300 shadow-xl"
                            placeholder="Full Name"
                        />
                    </div>
                </div>

                <div className="space-y-2.5">
                    <label className="text-sm font-semibold text-slate-300 ml-1">Enterprise Email</label>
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
                            placeholder="john@example.com"
                        />
                    </div>
                </div>

                <div className="space-y-2.5">
                    <label className="text-sm font-semibold text-slate-300 ml-1">Secure Passkey</label>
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
                            <span className="tracking-wide">Registering...</span>
                        </>
                    ) : (
                        <>
                            <span className="tracking-wide text-lg">Create Account</span>
                            <ClientOnly>
                                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </ClientOnly>
                        </>
                    )}
                </button>
            </form>

            <div className="mt-12 pt-8 border-t border-slate-800/60 text-center text-sm">
                <span className="text-slate-500 font-medium">Already registered? </span>
                <Link href="/login" className="text-blue-500 hover:text-blue-400 font-bold ml-1 transition-colors">
                    Sign In instead
                </Link>
            </div>
        </motion.div>
    );
}
