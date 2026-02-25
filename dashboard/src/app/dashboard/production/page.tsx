"use client";

import { useEffect, useState } from "react";
import { Factory, Zap, ShieldAlert, Cpu, RefreshCcw } from "lucide-react";
import { api } from "@/lib/api";

export default function ProductionPage() {
    const [templates, setTemplates] = useState<any[]>([]);
    const [projects, setProjects] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const loadData = async () => {
        setLoading(true);
        try {
            const [templateData, projectData] = await Promise.all([
                api.fetchWithAuth('/bom-templates/'),
                api.projects.list()
            ]);
            setTemplates(templateData);
            setProjects(projectData);
        } catch (error) {
            console.error("Failed to load production data", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const activeAssemblyCount = projects.filter(p => p.status === 'Assembly' || p.status === 'Wiring').length;

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Production & BOM</h2>
                    <p className="text-slate-400">Optimize assembly lines and manage bill of materials.</p>
                </div>
                <button
                    onClick={loadData}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-all"
                >
                    <RefreshCcw size={16} className={loading ? "animate-spin" : ""} />
                    Refresh
                </button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <div className="p-6 rounded-xl bg-[#1e293b] border border-slate-700">
                    <div className="flex items-center gap-2 text-slate-400 mb-2">
                        <Zap size={16} />
                        <span className="text-xs uppercase tracking-wider font-semibold">Efficiency</span>
                    </div>
                    <p className="text-2xl font-bold">94%</p>
                </div>
                <div className="p-6 rounded-xl bg-[#1e293b] border border-slate-700">
                    <div className="flex items-center gap-2 text-slate-400 mb-2">
                        <ShieldAlert size={16} />
                        <span className="text-xs uppercase tracking-wider font-semibold">Active BOMs</span>
                    </div>
                    <p className="text-2xl font-bold">{templates.length || "0"}</p>
                </div>
                <div className="p-6 rounded-xl bg-[#1e293b] border border-slate-700">
                    <div className="flex items-center gap-2 text-slate-400 mb-2">
                        <Cpu size={16} />
                        <span className="text-xs uppercase tracking-wider font-semibold">Active Stations</span>
                    </div>
                    <p className="text-2xl font-bold">{activeAssemblyCount} / 16</p>
                </div>
                <div className="p-6 rounded-xl bg-[#1e293b] border border-slate-700">
                    <div className="flex items-center gap-2 text-slate-400 mb-2">
                        <Factory size={16} />
                        <span className="text-xs uppercase tracking-wider font-semibold">Panels Dispatched</span>
                    </div>
                    <p className="text-2xl font-bold">{projects.filter(p => p.status === 'Dispatch').length}</p>
                </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2 p-6 rounded-xl bg-[#1e293b] border border-slate-700">
                    <h3 className="text-lg font-semibold mb-6">Standardized BOM Templates</h3>
                    {loading ? (
                        <div className="flex justify-center py-12"><RefreshCcw className="animate-spin text-blue-500" /></div>
                    ) : templates.length === 0 ? (
                        <div className="text-center py-12 text-slate-500 italic border border-dashed border-slate-700 rounded-lg">
                            No BOM templates defined.
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {templates.map((template) => (
                                <div key={template.id} className="flex items-center justify-between p-4 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors cursor-pointer group">
                                    <div>
                                        <h4 className="font-medium">{template.panel_type}</h4>
                                        <p className="text-xs text-slate-500">{template.description || "No description provided."}</p>
                                    </div>
                                    <span className="text-blue-400 group-hover:underline text-sm font-medium">Edit BOM</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="p-6 rounded-xl bg-[#1e293b] border border-blue-500/30 bg-blue-500/5">
                    <h3 className="text-lg font-semibold mb-4 text-blue-400">Copper Optimization</h3>
                    <p className="text-sm text-slate-400 leading-relaxed mb-6">
                        AI suggests increasing busbar pre-cutting for <b>HV Panels</b> to save material waste based on last month's production flow.
                    </p>
                    <div className="flex items-center justify-between p-3 rounded bg-blue-500/10 border border-blue-500/20">
                        <span className="text-xs font-bold text-blue-400 uppercase">Saving Potential</span>
                        <span className="text-lg font-bold">4.2%</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
