"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    BarChart3,
    LayoutDashboard,
    Users,
    Briefcase,
    Package,
    Settings,
    LogOut,
    Factory
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { User as UserIcon } from "lucide-react";

const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
    { name: "CRM & Sales", icon: Users, href: "/dashboard/sales" },
    { name: "Projects", icon: Briefcase, href: "/dashboard/projects" },
    { name: "Inventory", icon: Package, href: "/dashboard/inventory" },
    { name: "Production", icon: Factory, href: "/dashboard/production" },
    { name: "AI Analytics", icon: BarChart3, href: "/dashboard/analytics" },
];

export function Sidebar() {
    const pathname = usePathname();
    const { user, logout } = useAuth();

    return (
        <div className="flex flex-col h-screen w-64 bg-[#1e293b] text-slate-100 border-r border-slate-700" suppressHydrationWarning={true}>
            <div className="p-6">
                <h1 className="text-xl font-bold flex items-center gap-2">
                    <Factory className="text-blue-500" />
                    PANELMIND AI
                </h1>
                {user && (
                    <div className="mt-4 flex items-center gap-3 p-3 bg-slate-800/50 rounded-xl border border-slate-700">
                        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold">
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">{user.name}</p>
                            <p className="text-xs text-slate-400 truncate">{user.email}</p>
                        </div>
                    </div>
                )}
            </div>

            <nav className="flex-1 px-4 space-y-1 mt-2">
                {menuItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all hover:bg-slate-700/50 group",
                                isActive ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" : "text-slate-400"
                            )}
                        >
                            <item.icon size={20} className={cn(isActive ? "text-white" : "text-slate-500 group-hover:text-slate-300")} />
                            <span className="font-medium">{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-slate-700 space-y-2">
                <button className="flex items-center gap-3 px-3 py-2 rounded-xl text-slate-400 hover:bg-slate-700/50 w-full transition-all group">
                    <Settings size={20} className="text-slate-500 group-hover:text-slate-300" />
                    <span>Settings</span>
                </button>
                <button
                    onClick={() => logout()}
                    className="flex items-center gap-3 px-3 py-2 rounded-xl text-red-400 hover:bg-red-500/10 w-full transition-all group"
                >
                    <LogOut size={20} className="text-red-500/70 group-hover:text-red-500" />
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
}
