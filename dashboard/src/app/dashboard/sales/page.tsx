"use client";

import { useEffect, useState } from "react";
import { Users, TrendingUp, History, RefreshCcw } from "lucide-react";
import { api } from "@/lib/api";

export default function SalesPage() {
    const [clients, setClients] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const loadData = async () => {
        setLoading(true);
        try {
            const clientData = await api.clients.list();
            setClients(clientData);
        } catch (error) {
            console.error("Failed to load sales data", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const totalCreditLimit = clients.reduce((acc, c) => acc + parseFloat(c.credit_limit), 0);
    const avgRiskScore = clients.length ? (clients.reduce((acc, c) => acc + parseFloat(c.risk_score), 0) / clients.length).toFixed(1) : 0;

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">CRM & Sales</h2>
                    <p className="text-slate-400">Manage clients, credit limits, and sales history.</p>
                </div>
                <button
                    onClick={loadData}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-all"
                >
                    <RefreshCcw size={16} className={loading ? "animate-spin" : ""} />
                    Refresh
                </button>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <div className="p-6 rounded-xl bg-[#1e293b] border border-slate-700 shadow-lg">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
                            <Users size={24} />
                        </div>
                        <h3 className="text-lg font-semibold">Total Clients</h3>
                    </div>
                    <p className="text-3xl font-bold">{clients.length}</p>
                </div>

                <div className="p-6 rounded-xl bg-[#1e293b] border border-slate-700 shadow-lg">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                            <TrendingUp size={24} />
                        </div>
                        <h3 className="text-lg font-semibold">Total Credit Exposure</h3>
                    </div>
                    <p className="text-3xl font-bold">₹{(totalCreditLimit / 100000).toFixed(1)}L</p>
                </div>

                <div className="p-6 rounded-xl bg-[#1e293b] border border-slate-700 shadow-lg">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400">
                            <History size={24} />
                        </div>
                        <h3 className="text-lg font-semibold">Avg Risk Score</h3>
                    </div>
                    <p className="text-3xl font-bold">{avgRiskScore}</p>
                </div>
            </div>

            <div className="p-6 rounded-xl bg-[#1e293b] border border-slate-700">
                <h3 className="text-lg font-semibold mb-6">Client List</h3>
                {loading ? (
                    <div className="flex justify-center py-12">
                        <RefreshCcw className="animate-spin text-blue-500" size={32} />
                    </div>
                ) : (
                    <div className="space-y-4">
                        {clients.map((client) => (
                            <div key={client.id} className="flex items-center justify-between p-4 rounded-lg bg-slate-800/50 border border-slate-700">
                                <div>
                                    <h4 className="font-medium text-slate-100">{client.name}</h4>
                                    <p className="text-xs text-slate-400">{client.industry} | Credit: ₹{parseFloat(client.credit_limit).toLocaleString()}</p>
                                </div>
                                <div className="text-right">
                                    <span className="text-xs font-bold text-slate-500 uppercase">Risk Level</span>
                                    <p className={`text-sm font-bold ${parseFloat(client.risk_score) > 7 ? 'text-rose-400' : 'text-emerald-400'}`}>
                                        {client.risk_score}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
