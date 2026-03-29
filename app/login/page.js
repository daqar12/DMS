"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, User, Eye, EyeOff, Loader2, ShieldCheck } from "lucide-react";

export default function LoginPage() {
    const router = useRouter();
    const [userId, setUserId] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        const SAMPLE_USER_ID = "612747828";
        const SAMPLE_PASSWORD = "daqar123";

        setTimeout(() => {
            if (userId === SAMPLE_USER_ID && password === SAMPLE_PASSWORD) {
                localStorage.setItem("isLoggedIn", "true");
                localStorage.setItem("adminId", SAMPLE_USER_ID);
                router.push("/");
            } else {
                setError("Invalid credentials. Please verify your ID and password.");
                setIsLoading(false);
            }
        }, 1200);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background decorative elements - Changed Emerald to Blue/Indigo */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-[30%] -left-[10%] w-[60%] h-[60%] bg-blue-100/40 rounded-full blur-[120px]" />
                <div className="absolute -bottom-[30%] -right-[10%] w-[60%] h-[60%] bg-indigo-100/40 rounded-full blur-[120px]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-slate-200/20 rounded-full blur-[100px]" />
            </div>

            {/* Grid pattern overlay */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2760%27 height=%2760%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cdefs%3E%3Cpattern id=%27grid%27 width=%2760%27 height=%2760%27 patternUnits=%27userSpaceOnUse%27%3E%3Cpath d=%27M 60 0 L 0 0 0 60%27 fill=%27none%27 stroke=%27%23e2e8f0%27 stroke-width=%271%27/%3E%3C/pattern%3E%3C/defs%3E%3Crect width=%27100%25%27 height=%27100%25%27 fill=%27url(%23grid)%27/%3E%3C/svg%3E')] opacity-30 pointer-events-none" />

            <div className="w-full max-w-[460px] relative z-10">
                <div className="text-center mb-8">
                    {/* Icon Container - Now Blue/Slate */}
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white shadow-xl shadow-blue-200/40 mb-5 border border-blue-100 text-blue-600 backdrop-blur-sm">
                        <ShieldCheck size={40} strokeWidth={1.5} />
                    </div>
                    <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                        Admin Console
                    </h1>
                    <p className="text-slate-500 font-medium mt-2">Secure Management Portal</p>
                </div>

                <div className="bg-white/90 backdrop-blur-xl p-8 md:p-10 rounded-3xl shadow-2xl shadow-slate-200/60 border border-white/50">
                    <form className="space-y-6" onSubmit={handleLogin}>
                        {error && (
                            <div className="bg-red-50/80 backdrop-blur-sm border border-red-200 text-red-700 p-4 rounded-2xl text-sm font-medium flex items-center gap-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                                <span>{error}</span>
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 ml-1 flex items-center gap-2">
                                <User size={12} />
                                Account ID
                            </label>
                            <div className="relative group">
                                <input
                                    required
                                    type="text"
                                    value={userId}
                                    onChange={(e) => setUserId(e.target.value)}
                                    placeholder="Enter your ID"
                                    className="w-full pl-12 pr-4 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-blue-400 focus:ring-4 focus:ring-blue-400/20 outline-none transition-all duration-200 font-medium text-slate-800 placeholder:text-slate-400"
                                />
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 ml-1 flex items-center gap-2">
                                <Lock size={12} />
                                Security Key
                            </label>
                            <div className="relative group">
                                <input
                                    required
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full pl-12 pr-12 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-blue-400 focus:ring-4 focus:ring-blue-400/20 outline-none transition-all duration-200 font-medium text-slate-800 placeholder:text-slate-400"
                                />
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600 transition-colors"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2 cursor-pointer group">
                                <input
                                    type="checkbox"
                                    className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                                />
                                <span className="text-sm font-medium text-slate-600 group-hover:text-slate-800 transition-colors">
                                    Keep me signed in
                                </span>
                            </label>
                            <button type="button" className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors">
                                Recover Access
                            </button>
                        </div>

                        <button
                            disabled={isLoading}
                            type="submit"
                            className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-xl font-semibold transition-all duration-200 shadow-lg shadow-slate-300/40 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed active:scale-[0.98]"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="animate-spin" size={20} />
                                    <span>Verifying...</span>
                                </>
                            ) : (
                                "Sign In to Dashboard"
                            )}
                        </button>
                    </form>
                </div>

                <p className="text-center mt-8 text-slate-400 text-xs font-medium">
                    Authorized Personnel Only. © 2026 Admin System v3.0
                </p>
            </div>
        </div>
    );
}