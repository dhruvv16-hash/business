import { Factory } from 'lucide-react';
import ClientOnly from '@/components/utils/ClientOnly';

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-[#0f172a]" suppressHydrationWarning={true}>
            {/* Left Pane - Branding & Visuals */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-slate-900 border-r border-slate-800">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-transparent to-purple-600/10" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(15,23,42,0.5),rgba(15,23,42,1))]" />

                {/* Animated Background Mesh/Grid */}
                <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem]" />

                <div className="relative z-10 flex flex-col items-center justify-center h-full p-12 text-center">
                    <div className="mb-8 p-6 bg-blue-600/10 rounded-3xl border border-blue-500/20 backdrop-blur-xl shadow-2xl shadow-blue-500/10">
                        <ClientOnly>
                            <Factory className="text-blue-500" size={64} />
                        </ClientOnly>
                    </div>
                    <h1 className="text-5xl font-bold text-white tracking-tight mb-4">
                        PANELMIND AI
                    </h1>
                    <p className="text-xl text-slate-400 max-w-md leading-relaxed">
                        Industry-leading ERP & Demand Forecasting tailored for Control Panel Factories.
                    </p>

                    <div className="mt-12 grid grid-cols-2 gap-4 max-w-sm">
                        <div className="p-5 bg-slate-800/40 rounded-2xl border border-slate-700/50 backdrop-blur-md">
                            <p className="text-blue-400 font-bold text-3xl mb-1">99.9%</p>
                            <p className="text-slate-500 text-xs uppercase tracking-widest font-semibold">Uptime Status</p>
                        </div>
                        <div className="p-5 bg-slate-800/40 rounded-2xl border border-slate-700/50 backdrop-blur-md">
                            <p className="text-indigo-400 font-bold text-3xl mb-1">24/7</p>
                            <p className="text-slate-500 text-xs uppercase tracking-widest font-semibold">AI Monitoring</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Pane - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-[#0f172a]">
                <div className="w-full max-w-md space-y-8">
                    <div className="lg:hidden text-center mb-8">
                        <div className="flex justify-center mb-4">
                            <div className="p-3 bg-blue-600/10 rounded-2xl border border-blue-500/20">
                                <ClientOnly>
                                    <Factory className="text-blue-500" size={32} />
                                </ClientOnly>
                            </div>
                        </div>
                        <h1 className="text-3xl font-bold text-white tracking-tight">PANELMIND AI</h1>
                        <p className="text-slate-400">Factory Intelligence</p>
                    </div>
                    <div className="bg-[#1e293b]/50 rounded-[2.5rem] border border-slate-800/50 shadow-2xl p-10 backdrop-blur-2xl ring-1 ring-white/5">
                        {children}
                    </div>
                    <p className="text-center text-slate-600 text-xs font-medium uppercase tracking-[0.2em]">
                        &copy; 2026 PanelMind AI. Secure Protocol v4.2
                    </p>
                </div>
            </div>
        </div>
    );
}
