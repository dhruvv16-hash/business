"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Lock, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { api } from '@/lib/api';
import ClientOnly from '@/components/utils/ClientOnly';

export default function ResetPasswordPage() {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== confirmPassword) return;

        setIsSubmitting(true);
        const urlParams = new URLSearchParams(window.location.search);
        const token = urlParams.get('token');

        try {
            await api.fetchWithAuth('/auth/reset-password/', {
                method: 'POST',
                body: JSON.stringify({ token, password })
            });
            setIsSubmitted(true);
        } catch (error) {
            console.error("Reset failed", error);
            alert("This link is invalid or expired.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSubmitted) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
            >
                <div className="flex justify-center mb-8">
                    <div className="p-4 bg-green-500/10 rounded-3xl border border-green-500/30 shadow-2xl shadow-green-500/10">
                        <ClientOnly>
                            <CheckCircle2 className="text-green-500" size={48} />
                        </ClientOnly>
                    </div>
                </div>
                <h2 className="text-3xl font-bold text-white mb-3">Sync Complete</h2>
                <p className="text-slate-400 text-sm mb-10 font-medium">
                    Your security credentials have been successfully updated.
                </p>
                <Link
                    href="/login"
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-4.5 rounded-2xl transition-all shadow-2xl shadow-blue-600/30 text-center block text-lg active:scale-[0.98] transform"
                >
                    Return to Terminal
                </Link>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            suppressHydrationWarning={true}
        >
            <div className="mb-10 text-center lg:text-left">
                <h2 className="text-3xl font-bold text-white tracking-tight">Set Passkey</h2>
                <p className="text-slate-400 text-sm mt-2 font-medium">Update your security access parameters</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2.5">
                    <label className="text-sm font-semibold text-slate-300 ml-1">New Terminal Key</label>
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

                <div className="space-y-2.5">
                    <label className="text-sm font-semibold text-slate-300 ml-1">Confirm Sync Key</label>
                    <div className="relative group">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors duration-300">
                            <ClientOnly>
                                <Lock size={18} />
                            </ClientOnly>
                        </div>
                        <input
                            type="password"
                            required
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full bg-[#0f172a]/40 border border-slate-700/50 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/40 transition-all duration-300 shadow-xl"
                            placeholder="••••••••"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting || password !== confirmPassword}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-4.5 rounded-2xl transition-all shadow-2xl shadow-blue-600/30 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-[0.98] mt-8"
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="animate-spin" size={20} />
                            <span className="tracking-wide">Syncing...</span>
                        </>
                    ) : (
                        <span className="tracking-wide text-lg">Update Credentials</span>
                    )}
                </button>

                <Link
                    href="/login"
                    className="flex items-center justify-center gap-2 text-sm text-slate-500 hover:text-white transition-all font-medium py-2"
                >
                    <ClientOnly>
                        <ArrowLeft size={16} />
                    </ClientOnly>
                    Return to Login
                </Link>
            </form>
        </motion.div>
    );
}
