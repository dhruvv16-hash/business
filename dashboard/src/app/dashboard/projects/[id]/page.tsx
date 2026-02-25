"use client";

import { useState, useEffect, use } from "react";
import { ArrowLeft, Package, Clock, ShieldCheck, CreditCard, RefreshCcw } from "lucide-react";
import Link from "next/link";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

export default function ProjectDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [project, setProject] = useState<any>(null);
    const [bomItems, setBomItems] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const loadData = async () => {
        setLoading(true);
        try {
            const data = await api.projects.get(id);
            setProject(data);
            // In a real app, we might have a specific endpoint for project BOM items
            // but the viewset provides them via related_name if configured correctly in serializer
            // Let's assume the project detail includes 'bom_items' as per my serializer plan
            if (data.bom_items) {
                setBomItems(data.bom_items);
            }
        } catch (error) {
            console.error("Failed to load project details", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, [id]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-24 space-y-4">
                <Loader2 className="animate-spin text-blue-500" size={48} />
                <p className="text-slate-400 italic">Retrieving project dossier...</p>
            </div>
        );
    }

    if (!project) return <div className="text-center py-12 text-rose-400">Project not found.</div>;

    const totalCost = bomItems.reduce((acc, item) => acc + (parseFloat(item.quantity) * parseFloat(item.unit_price)), 0);

    return (
        <div className="space-y-8 pb-12">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link
                        href="/dashboard/projects"
                        className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 transition-all border border-slate-700"
                    >
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <div className="flex items-center gap-3">
                            <h2 className="text-3xl font-bold tracking-tight">{project.name}</h2>
                            <span className={cn(
                                "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                                project.status === 'Design' && "bg-blue-500/10 text-blue-400",
                                (project.status === 'Assembly' || project.status === 'Wiring') && "bg-amber-500/10 text-amber-400",
                                (project.status === 'Dispatch' || project.status === 'Installation') && "bg-emerald-500/10 text-emerald-400",
                                !['Design', 'Assembly', 'Wiring', 'Dispatch', 'Installation'].includes(project.status) && "bg-slate-500/10 text-slate-400"
                            )}>
                                {project.status}
                            </span>
                        </div>
                        <p className="text-slate-400">{project.client_name} • ID: {project.id.split('-')[0].toUpperCase()}</p>
                    </div>
                </div>
                <button
                    onClick={loadData}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-all border border-slate-700"
                >
                    <RefreshCcw size={16} />
                    Refresh Data
                </button>
            </div>

            {/* Stats Overview */}
            <div className="grid gap-6 md:grid-cols-4">
                <div className="p-6 rounded-xl bg-[#1e293b] border border-slate-700">
                    <p className="text-xs font-medium text-slate-500 uppercase mb-2">Project Value</p>
                    <p className="text-xl font-bold">₹{parseFloat(project.project_value).toLocaleString()}</p>
                </div>
                <div className="p-6 rounded-xl bg-[#1e293b] border border-slate-700">
                    <p className="text-xs font-medium text-slate-500 uppercase mb-2">BOM Cost (Est.)</p>
                    <p className="text-xl font-bold text-blue-400">₹{totalCost.toLocaleString()}</p>
                </div>
                <div className="p-6 rounded-xl bg-[#1e293b] border border-slate-700">
                    <p className="text-xs font-medium text-slate-500 uppercase mb-2">Gross Margin</p>
                    <p className="text-xl font-bold text-emerald-400">
                        {project.project_value > 0 ? (((parseFloat(project.project_value) - totalCost) / parseFloat(project.project_value)) * 100).toFixed(1) : "0.0"}%
                    </p>
                </div>
                <div className="p-6 rounded-xl bg-[#1e293b] border border-slate-700">
                    <p className="text-xs font-medium text-slate-500 uppercase mb-2">Delivery Date</p>
                    <p className="text-xl font-bold">{new Date(project.expected_delivery_date).toLocaleDateString()}</p>
                </div>
            </div>

            {/* BOM Table */}
            <div className="p-8 rounded-xl bg-[#1e293b] border border-slate-700">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <Package className="text-blue-400" />
                        <h3 className="text-xl font-semibold text-slate-100">Bill of Materials</h3>
                    </div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-widest bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
                        Auto-Generated from Template: {project.panel_type}
                    </div>
                </div>

                <div className="overflow-hidden border border-slate-700 rounded-lg">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-800 text-slate-400 uppercase text-[10px] font-bold tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Component Name</th>
                                <th className="px-6 py-4 text-center">Quantity</th>
                                <th className="px-6 py-4 text-right">Unit Price (₹)</th>
                                <th className="px-6 py-4 text-right">Subtotal (₹)</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-700">
                            {bomItems.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-800/50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-slate-200">{item.component_name}</td>
                                    <td className="px-6 py-4 text-center text-slate-400">{parseFloat(item.quantity)}</td>
                                    <td className="px-6 py-4 text-right text-slate-400">₹{parseFloat(item.unit_price).toLocaleString()}</td>
                                    <td className="px-6 py-4 text-right font-semibold text-slate-200">₹{(parseFloat(item.quantity) * parseFloat(item.unit_price)).toLocaleString()}</td>
                                </tr>
                            ))}
                            {bomItems.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="px-6 py-12 text-center text-slate-500 italic">
                                        No BOM items initialized. Ensure a template exists for '{project.panel_type}'.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                        <tfoot className="bg-slate-800/30">
                            <tr>
                                <td colSpan={3} className="px-6 py-4 text-right font-bold text-slate-400">Total Material Cost</td>
                                <td className="px-6 py-4 text-right font-bold text-blue-400 text-lg">₹{totalCost.toLocaleString()}</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>
        </div>
    );
}

function Loader2({ className, size }: { className?: string, size?: number }) {
    return <RefreshCcw className={cn("animate-spin", className)} size={size} />;
}
