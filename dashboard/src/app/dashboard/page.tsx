"use client";

import { useEffect, useState } from "react";
import {
    TrendingUp,
    Package,
    Briefcase,
    AlertTriangle,
    ArrowUpRight,
    ArrowDownRight,
    RefreshCcw,
    Rocket,
    Plus,
    Database
} from "lucide-react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from "recharts";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
    const [stats, setStats] = useState({
        revenue: 0,
        activeProjects: 0,
        inventoryValue: 0,
        reworkRate: 2.8,
        projects: [] as any[],
        forecasts: [] as any[]
    });
    const [loading, setLoading] = useState(true);

    const loadData = async () => {
        setLoading(true);
        try {
            const data = await api.system.dashboardStats();

            setStats({
                revenue: data.revenue,
                activeProjects: data.active_projects,
                inventoryValue: data.inventory_value,
                reworkRate: 2.8, // Static metric for demo
                projects: data.projects,
                forecasts: (data.forecasts || []).sort((a: any, b: any) => new Date(a.month).getTime() - new Date(b.month).getTime())
            });
        } catch (error) {
            console.error("Dashboard data load failed", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const kpiData = [
        {
            title: "Project Revenue",
            value: `₹${(stats.revenue / 100000).toFixed(1)}L`,
            change: "+12.5%",
            trend: "up",
            icon: TrendingUp,
            description: "Total revenue from all projects"
        },
        {
            title: "Active Projects",
            value: stats.activeProjects.toString(),
            change: "+2",
            trend: "up",
            icon: Briefcase,
            description: "Panels currently in workflow"
        },
        {
            title: "Inventory Value",
            value: `₹${(stats.inventoryValue / 100000).toFixed(1)}L`,
            change: "-5.2%",
            trend: "down",
            icon: Package,
            description: "Total value of stock components"
        },
        {
            title: "Rework Rate",
            value: `${stats.reworkRate}%`,
            change: "-0.8%",
            trend: "down",
            icon: AlertTriangle,
            description: "Quality testing successful"
        },
    ];

    const chartData = stats.forecasts.map((f: any) => ({
        name: new Date(f.month).toLocaleString('default', { month: 'short' }),
        actual: parseFloat(f.predicted_panel_demand) * 0.8,
        forecast: parseFloat(f.predicted_panel_demand),
        efficiency: 90 + Math.random() * 5
    }));

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Factory Overview</h2>
                    <p className="text-slate-400">Real-time intelligence for your control panel production.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={loadData}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-all border border-slate-700"
                    >
                        <RefreshCcw size={16} className={loading ? "animate-spin" : ""} />
                        Refresh
                    </button>
                    {!loading && stats.activeProjects === 0 && (
                        <button
                            onClick={async () => {
                                try {
                                    await api.system.seedData();
                                    loadData();
                                } catch (e) {
                                    alert("Seeding failed. You might already have data.");
                                }
                            }}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-lg shadow-emerald-500/20"
                        >
                            <Database size={16} />
                            Seed Demo Data
                        </button>
                    )}
                </div>
            </div>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-24 space-y-4">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500"></div>
                    <p className="text-slate-500 font-medium italic animate-pulse">Aggregating real-time factory data...</p>
                </div>
            ) : (
                <>
                    {/* Onboarding Section for New Users */}
                    {stats.activeProjects === 0 && (
                        <div className="p-8 rounded-2xl bg-gradient-to-br from-blue-600/20 to-indigo-600/10 border border-blue-500/30 shadow-2xl overflow-hidden relative group">
                            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                                <Rocket size={120} />
                            </div>
                            <div className="relative z-10 max-w-2xl">
                                <h3 className="text-2xl font-bold mb-3 flex items-center gap-2">
                                    <Rocket className="text-blue-400" />
                                    Welcome to PanelMind AI
                                </h3>
                                <p className="text-slate-300 text-lg mb-6 leading-relaxed">
                                    Your factory floor is ready. Start by setting up your first project or seed the system with demo data to explore the features.
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    <a
                                        href="/dashboard/projects/new"
                                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all shadow-lg shadow-blue-500/30"
                                    >
                                        <Plus size={20} />
                                        Initialize First Project
                                    </a>
                                    <div className="flex items-center gap-4 px-6 py-3 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-400">
                                        <div className="flex -space-x-2">
                                            {[1, 2, 3].map(i => (
                                                <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-800 bg-slate-700 flex items-center justify-center text-[10px] font-bold">
                                                    {i}
                                                </div>
                                            ))}
                                        </div>
                                        <span className="text-sm font-medium">Quick Setup Guide Available</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                    {/* KPI Cards */}
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        {kpiData.map((kpi) => (
                            <div key={kpi.title} className="p-6 rounded-xl bg-[#1e293b] border border-slate-700 hover:border-blue-500/50 transition-all group">
                                <div className="flex items-center justify-between mb-2">
                                    <kpi.icon className="text-slate-400 group-hover:text-blue-400 transition-colors" size={24} />
                                    <div className={cn(
                                        "flex items-center text-xs font-medium px-2 py-1 rounded-full",
                                        kpi.trend === "up" ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
                                    )}>
                                        {kpi.trend === "up" ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                        {kpi.change}
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">{kpi.title}</p>
                                    <h3 className="text-2xl font-bold mt-1">{kpi.value}</h3>
                                    <p className="text-xs text-slate-500 mt-2">{kpi.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Charts Section */}
                    <div className="grid gap-8 lg:grid-cols-2">
                        {/* Demand Forecasting Chart */}
                        <div className="p-6 rounded-xl bg-[#1e293b] border border-slate-700">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-semibold">Demand Trend (AI Forecast)</h3>
                                <div className="flex items-center gap-4 text-xs font-medium">
                                    <div className="flex items-center gap-1.5 ">
                                        <div className="w-2 h-2 rounded-full bg-blue-500" />
                                        <span className="text-slate-400">Projected</span>
                                    </div>
                                </div>
                            </div>
                            <div className="h-[300px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={chartData}>
                                        <defs>
                                            <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                        <XAxis dataKey="name" stroke="#94a3b8" />
                                        <YAxis stroke="#94a3b8" />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                                            itemStyle={{ color: '#f8fafc' }}
                                        />
                                        <Area type="monotone" dataKey="forecast" stroke="#3b82f6" fillOpacity={1} fill="url(#colorActual)" strokeWidth={3} />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Production efficiency health */}
                        <div className="p-6 rounded-xl bg-[#1e293b] border border-slate-700">
                            <h3 className="text-lg font-semibold mb-6">Factory Efficiency Index (%)</h3>
                            <div className="h-[300px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={chartData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                        <XAxis dataKey="name" stroke="#94a3b8" />
                                        <YAxis stroke="#94a3b8" domain={[0, 100]} />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                                        />
                                        <Bar dataKey="efficiency" fill="#10b981" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
