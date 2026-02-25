"use client";

import { useEffect, useState } from "react";
import { BarChart3, TrendingUp, BrainCircuit, Activity, RefreshCcw } from "lucide-react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar
} from "recharts";
import { api } from "@/lib/api";

export default function AnalyticsPage() {
    const [forecasts, setForecasts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const loadData = async () => {
        setLoading(true);
        try {
            const data = await api.analytics.forecasts();
            // Sort by date
            const sortedData = data.sort((a: any, b: any) => new Date(a.month).getTime() - new Date(b.month).getTime());

            // Format for charts
            const chartData = sortedData.map((f: any) => ({
                month: new Date(f.month).toLocaleString('default', { month: 'short' }),
                demand: parseFloat(f.predicted_panel_demand),
                revenue: parseFloat(f.predicted_revenue) / 100000, // Lakhs
            }));

            setForecasts(chartData);
        } catch (error) {
            console.error("Failed to load analytics data", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">AI Analytics</h2>
                    <p className="text-slate-400">Neural network forecasts for demand and resource planning.</p>
                </div>
                <div className="flex gap-4">
                    <button
                        onClick={loadData}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600/10 text-blue-400 hover:bg-blue-600/20 border border-blue-500/20 transition-all"
                    >
                        <RefreshCcw size={16} className={loading ? "animate-spin" : ""} />
                        Update Forecast
                    </button>
                    <div className="hidden md:flex gap-2">
                        <span className="px-3 py-1 bg-blue-600/20 text-blue-400 rounded-full text-xs font-bold border border-blue-500/30 flex items-center gap-2">
                            <BrainCircuit size={14} />
                            Model: PanelMind-v1.2
                        </span>
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-24 space-y-4">
                    <RefreshCcw className="animate-spin text-blue-500" size={48} />
                    <p className="text-slate-500 font-medium animate-pulse">Running Neural Inference...</p>
                </div>
            ) : forecasts.length === 0 ? (
                <div className="text-center py-12 text-slate-500 border-2 border-dashed border-slate-700 rounded-lg">
                    No forecast data available. Trigger a prediction to get started.
                </div>
            ) : (
                <div className="grid gap-8 lg:grid-cols-2">
                    <div className="p-6 rounded-xl bg-[#1e293b] border border-slate-700">
                        <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                            <TrendingUp size={20} className="text-blue-400" />
                            Predicted Demand (Panel Units)
                        </h3>
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={forecasts}>
                                    <defs>
                                        <linearGradient id="colorDemand" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                    <XAxis dataKey="month" stroke="#94a3b8" />
                                    <YAxis stroke="#94a3b8" />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                                        itemStyle={{ color: '#f8fafc' }}
                                    />
                                    <Area type="monotone" dataKey="demand" stroke="#3b82f6" fillOpacity={1} fill="url(#colorDemand)" strokeWidth={3} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="p-6 rounded-xl bg-[#1e293b] border border-slate-700">
                        <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                            <BarChart3 size={20} className="text-emerald-400" />
                            Revenue Forecast (₹ Lakhs)
                        </h3>
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={forecasts}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                    <XAxis dataKey="month" stroke="#94a3b8" />
                                    <YAxis stroke="#94a3b8" />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                                    />
                                    <Bar dataKey="revenue" fill="#10b981" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
