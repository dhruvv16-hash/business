"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import Link from "next/link";
import { api } from "@/lib/api";

export default function NewProjectPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [clients, setClients] = useState<any[]>([]);
    const [templates, setTemplates] = useState<any[]>([]);
    const [formData, setFormData] = useState({
        name: "",
        client: "",
        panel_type: "",
        project_value: "",
        expected_delivery_date: "",
        status: "Design"
    });

    useEffect(() => {
        const loadInitialData = async () => {
            try {
                const [clientsData, templatesData] = await Promise.all([
                    api.clients.list(),
                    api.projects.templates()
                ]);
                setClients(clientsData);
                setTemplates(templatesData);
            } catch (error) {
                console.error("Failed to load form data", error);
            }
        };
        loadInitialData();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.projects.create({
                ...formData,
                project_value: parseFloat(formData.project_value)
            });
            router.push("/dashboard/projects");
        } catch (error) {
            console.error("Failed to create project", error);
            alert("Error creating project. Please check if all fields are filled.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link
                        href="/dashboard/projects"
                        className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 transition-all border border-slate-700"
                    >
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight">Create New Project</h2>
                        <p className="text-slate-400">Initialize a new panel assembly project with auto-generated BOM.</p>
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="p-8 rounded-xl bg-[#1e293b] border border-slate-700 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Project Name</label>
                        <input
                            required
                            type="text"
                            placeholder="e.g. 11kV Substation Panel"
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Client</label>
                        <select
                            required
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                            value={formData.client}
                            onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                        >
                            <option value="">Select a client</option>
                            {clients.map(client => (
                                <option key={client.id} value={client.id}>{client.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Panel Type (Template)</label>
                        <select
                            required
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                            value={formData.panel_type}
                            onChange={(e) => setFormData({ ...formData, panel_type: e.target.value })}
                        >
                            <option value="">Select a template</option>
                            {templates.map(template => (
                                <option key={template.id} value={template.panel_type}>{template.panel_type}</option>
                            ))}
                        </select>
                        <p className="text-[10px] text-slate-500 italic">BOM items will be automatically populated based on this selection.</p>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Project Value (₹)</label>
                        <input
                            required
                            type="number"
                            placeholder="Revenue amount"
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                            value={formData.project_value}
                            onChange={(e) => setFormData({ ...formData, project_value: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Expected Delivery</label>
                        <input
                            required
                            type="date"
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                            value={formData.expected_delivery_date}
                            onChange={(e) => setFormData({ ...formData, expected_delivery_date: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Initial Status</label>
                        <select
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                            value={formData.status}
                            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        >
                            <option value="Design">Design</option>
                            <option value="BOM">BOM</option>
                            <option value="Procurement">Procurement</option>
                        </select>
                    </div>
                </div>

                <div className="pt-6 border-t border-slate-700 flex justify-end">
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 disabled:text-slate-400 text-white font-semibold transition-all shadow-lg shadow-blue-500/20"
                    >
                        {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                        {loading ? "Initializing Project..." : "Create Project"}
                    </button>
                </div>
            </form>
        </div>
    );
}
