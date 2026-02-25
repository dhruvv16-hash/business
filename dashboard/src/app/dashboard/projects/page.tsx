"use client";

import { useEffect, useState } from "react";
import { Briefcase, Clock, CheckCircle2, RefreshCcw, Plus } from "lucide-react";
import Link from "next/link";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

export default function ProjectsPage() {
    const [projects, setProjects] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const loadProjects = async () => {
        setLoading(true);
        try {
            const data = await api.projects.list();
            setProjects(data);
        } catch (error) {
            console.error("Failed to load projects", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadProjects();
    }, []);

    const projectStats = {
        design: projects.filter(p => p.status === 'Design').length,
        assembly: projects.filter(p => ['Assembly', 'Wiring'].includes(p.status)).length,
        completed: projects.filter(p => p.status === 'Dispatch' || p.status === 'Installation').length
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Project Tracking</h2>
                    <p className="text-slate-400">Monitor panel assembly from Design to Installation.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={loadProjects}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-all border border-slate-700"
                    >
                        <RefreshCcw size={16} className={loading ? "animate-spin" : ""} />
                        Refresh
                    </button>
                    <Link
                        href="/dashboard/projects/new"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-lg shadow-blue-500/20"
                    >
                        <Plus size={16} />
                        New Project
                    </Link>
                </div>
            </div>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-24 space-y-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                    <p className="text-slate-500 italic text-sm">Synchronizing project pipeline...</p>
                </div>
            ) : projects.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 px-6 rounded-2xl bg-[#1e293b] border border-dashed border-slate-700 text-center">
                    <div className="p-4 rounded-full bg-blue-500/10 text-blue-400 mb-6">
                        <Briefcase size={48} />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-slate-100">No Projects Initialized</h3>
                    <p className="text-slate-400 max-w-md mb-8">
                        You haven't initialized any projects yet. Start by creating your first control panel project to begin tracking production.
                    </p>
                    <Link
                        href="/dashboard/projects/new"
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-lg shadow-blue-500/30"
                    >
                        <Plus size={20} />
                        Create Your First Project
                    </Link>
                </div>
            ) : (
                <>
                    <div className="grid gap-6 md:grid-cols-3">
                        <div className="p-6 rounded-xl bg-[#1e293b] border border-slate-700">
                            <div className="flex items-center gap-3 mb-4 text-blue-400">
                                <Clock size={20} />
                                <h3 className="font-semibold">In Design / BOM</h3>
                            </div>
                            <p className="text-2xl font-bold">{projectStats.design} Projects</p>
                        </div>
                        <div className="p-6 rounded-xl bg-[#1e293b] border border-slate-700">
                            <div className="flex items-center gap-3 mb-4 text-amber-400">
                                <Briefcase size={20} />
                                <h3 className="font-semibold">In Assembly / Wiring</h3>
                            </div>
                            <p className="text-2xl font-bold">{projectStats.assembly} Projects</p>
                        </div>
                        <div className="p-6 rounded-xl bg-[#1e293b] border border-slate-700">
                            <div className="flex items-center gap-3 mb-4 text-emerald-400">
                                <CheckCircle2 size={20} />
                                <h3 className="font-semibold">Completed</h3>
                            </div>
                            <p className="text-2xl font-bold">{projectStats.completed} Projects</p>
                        </div>
                    </div>

                    <div className="p-6 rounded-xl bg-[#1e293b] border border-slate-700">
                        <h3 className="text-lg font-semibold mb-6">Active Project Pipeline</h3>
                        <div className="space-y-4">
                            {projects.map((project) => (
                                <Link
                                    href={`/dashboard/projects/${project.id}`}
                                    key={project.id}
                                    className="flex items-center justify-between p-4 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-blue-500/50 hover:bg-slate-800 transition-all group cursor-pointer"
                                >
                                    <div>
                                        <h4 className="font-medium text-slate-100 italic group-hover:text-blue-400 transition-colors uppercase tracking-tight">{project.client_name} - {project.name}</h4>
                                        <p className="text-[10px] text-slate-500 mt-1 font-mono uppercase">
                                            Type: {project.panel_type} | Value: ₹{parseFloat(project.project_value).toLocaleString()}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className={cn(
                                            "px-2 py-1 rounded text-[10px] font-extrabold uppercase",
                                            project.status === 'Design' && "bg-blue-500/10 text-blue-400",
                                            (project.status === 'Assembly' || project.status === 'Wiring') && "bg-amber-500/10 text-amber-400",
                                            (project.status === 'Dispatch' || project.status === 'Installation') && "bg-emerald-500/10 text-emerald-400",
                                            !['Design', 'Assembly', 'Wiring', 'Dispatch', 'Installation'].includes(project.status) && "bg-slate-500/10 text-slate-400"
                                        )}>
                                            {project.status}
                                        </span>
                                        <Plus size={14} className="text-slate-600 group-hover:text-blue-400 transition-transform group-hover:rotate-90" />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
