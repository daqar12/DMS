"use client";
import { LogOut, User, Bell, ChevronDown } from "lucide-react";

export default function TopHeader() {
    return (
        <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-8 sticky top-0 z-40">
            {/* Search or Breadcrumb placeholder */}
            <div className="text-slate-400 text-sm font-medium">
                {/* System / <span className="text-slate-800">Overview</span> */}
            </div>

            <div className="flex items-center gap-6">
                {/* Notifications */}
                <button className="relative p-2 text-slate-400 hover:bg-slate-50 rounded-full transition-colors">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                {/* Vertical Divider */}
                <div className="h-8 w-[1px] bg-slate-100"></div>

                {/* User Profile & Logout */}
                <div className="flex items-center gap-3 group cursor-pointer">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-bold text-slate-800 leading-none">Admin User</p>
                        <p className="text-[11px] font-medium text-emerald-600 uppercase mt-1">Super Admin</p>
                    </div>

                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
                        <User size={20} />
                    </div>

                    <button
                        className="flex items-center gap-2 ml-2 p-2 px-3 text-red-500 hover:bg-red-50 rounded-lg transition-all font-bold text-sm"
                        onClick={() => {
                            localStorage.removeItem("isLoggedIn");
                            localStorage.removeItem("adminId");
                            window.location.href = "/login";
                        }}
                    >
                        <LogOut size={18} />
                        <span className="hidden md:block">Logout</span>
                    </button>
                </div>
            </div>
        </header>
    );
}