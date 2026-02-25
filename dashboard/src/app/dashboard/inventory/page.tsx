"use client";

import { useEffect, useState } from "react";
import { Package, AlertCircle, RefreshCcw } from "lucide-react";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

export default function InventoryPage() {
    const [components, setComponents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const loadComponents = async () => {
        setLoading(true);
        try {
            const data = await api.components.list();
            setComponents(data);
        } catch (error) {
            console.error("Failed to load components", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadComponents();
    }, []);

    const lowStockCount = components.filter(c => parseFloat(c.current_stock) <= parseFloat(c.reorder_level)).length;

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Inventory Management</h2>
                    <p className="text-slate-400">Real-time stock levels and supplier lead times.</p>
                </div>
                <button
                    onClick={loadComponents}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-all"
                >
                    <RefreshCcw size={16} className={loading ? "animate-spin" : ""} />
                    Refresh
                </button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <div className="p-6 rounded-xl bg-[#1e293b] border border-slate-700">
                    <p className="text-sm font-medium text-slate-400 mb-1">Total SKU</p>
                    <p className="text-2xl font-bold">{components.length}</p>
                </div>
                <div className="p-6 rounded-xl bg-[#1e293b] border border-slate-700">
                    <p className="text-sm font-medium text-slate-400 mb-1">Low Stock Alerts</p>
                    <p className="text-2xl font-bold text-rose-400">{lowStockCount}</p>
                </div>
                <div className="p-6 rounded-xl bg-[#1e293b] border border-slate-700">
                    <p className="text-sm font-medium text-slate-400 mb-1">Inbound Orders</p>
                    <p className="text-2xl font-bold text-blue-400">0</p>
                </div>
                <div className="p-6 rounded-xl bg-[#1e293b] border border-slate-700">
                    <p className="text-sm font-medium text-slate-400 mb-1">Unit of Measure</p>
                    <p className="text-2xl font-bold">Diverse</p>
                </div>
            </div>

            <div className="p-6 rounded-xl bg-[#1e293b] border border-slate-700">
                <h3 className="text-lg font-semibold mb-6">Stock Levels</h3>
                {loading ? (
                    <div className="flex items-center justify-center py-12 text-blue-500">
                        <RefreshCcw className="animate-spin" size={32} />
                    </div>
                ) : (
                    <div className="overflow-hidden border border-slate-700 rounded-lg">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-800 text-slate-400 uppercase text-xs">
                                <tr>
                                    <th className="px-4 py-3 font-medium">Component</th>
                                    <th className="px-4 py-3 font-medium">Category</th>
                                    <th className="px-4 py-3 font-medium text-right">Current Stock</th>
                                    <th className="px-4 py-3 font-medium">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-700">
                                {components.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-4 py-12 text-center">
                                            <div className="flex flex-col items-center justify-center text-slate-500">
                                                <Package size={48} className="mb-4 opacity-20" />
                                                <p className="text-lg font-medium">No components in inventory</p>
                                                <p className="text-sm">Seed demo data or add components manually to get started.</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    components.map((item) => {
                                        const isLow = parseFloat(item.current_stock) <= parseFloat(item.reorder_level);
                                        return (
                                            <tr key={item.id} className="hover:bg-slate-800/50 transition-colors">
                                                <td className="px-4 py-3 font-medium">{item.name}</td>
                                                <td className="px-4 py-3 text-slate-400">{item.category}</td>
                                                <td className="px-4 py-3 text-right">
                                                    {parseFloat(item.current_stock)} {item.unit}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className={cn(
                                                        "px-2 py-0.5 rounded-full text-xs font-medium",
                                                        isLow ? "bg-rose-500/10 text-rose-400" : "bg-emerald-500/10 text-emerald-400"
                                                    )}>
                                                        {isLow ? "Low Stock" : "Healthy"}
                                                    </span>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

