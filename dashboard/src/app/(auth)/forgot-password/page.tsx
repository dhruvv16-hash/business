"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { api } from '@/lib/api';
import ClientOnly from '@/components/utils/ClientOnly';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            await api.fetchWithAuth('/auth/forgot-password/', {
                method: 'POST',
                body: JSON.stringify({ email })
            });
            setIsSubmitted(true);
        } catch (error) {
            console.error("Recovery failed", error);
            // We treat even failure as success to prevent email enumeration in UI
            setIsSubmitted(true);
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
                    <div className="p-4 bg-green-500/10 rounded-3xl border border-green-500/30 backdrop-blur-md shadow-2xl shadow-green-500/10">
                        <ClientOnly>
                            <CheckCircle2 className="text-green-500" size={48} />
                        </ClientOnly>
                    </div>
                </div>
                <h2 className="text-3xl font-bold text-white mb-3">Check Inbox</h2>
                <p className="text-slate-400 text-sm mb-10 leading-relaxed max-w-xs mx-auto">
                    A recovery link has been dispatched to <span className="text-white font-bold">{email}</span>.
                </p>
                <Link
                    href="/login"
                    className="inline-flex items-center gap-3 text-blue-500 hover:text-blue-400 font-bold transition-all transform hover:-translate-x-1"
                >
                    <ClientOnly>
                        <ArrowLeft size={18} />
                    </ClientOnly>
                    Return to Login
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
                <h2 className="text-3xl font-bold text-white tracking-tight">Recovery Access</h2>
                <p className="text-slate-400 text-sm mt-2 font-medium leading-relaxed">System will dispatch a secure reset link</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-2.5">
                    <label className="text-sm font-semibold text-slate-300 ml-1">Registered Email</label>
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

                <div className="space-y-4">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-4.5 rounded-2xl transition-all duration-300 shadow-2xl shadow-blue-600/30 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-[0.98]"
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 className="animate-spin" size={20} />
                                <span className="tracking-wide">Processing...</span>
                            </>
                        ) : (
                            <span className="tracking-wide text-lg">Send Link</span>
                        )}
                    </button>

                    <Link
                        href="/login"
                        className="flex items-center justify-center gap-2 text-sm text-slate-500 hover:text-white transition-all font-medium py-2"
                    >
                        <ClientOnly>
                            <ArrowLeft size={16} />
                        </ClientOnly>
                        Back to Authentication
                    </Link>
                </div>
            </form>
        </motion.div>
    );
}
