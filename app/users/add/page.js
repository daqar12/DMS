"use client";
import { useRouter } from "next/navigation";
import { X, Check, User, Phone } from "lucide-react";

export default function AddUserPage() {
    const router = useRouter();

    const handleSave = (e) => {
        e.preventDefault();
        // Logic for adding user would go here
        router.push('/users');
    };

    const handleClose = () => {
        router.back();
    };

    return (
        /* Overlay Backdrop */
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">

            /* Modal Container */
            <div className="relative w-full max-w-xl bg-white rounded-[32px] shadow-2xl shadow-slate-900/20 animate-in fade-in zoom-in duration-300">

                {/* Close Button (Top Right) */}
                <button
                    onClick={handleClose}
                    className="absolute top-6 right-6 p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-all"
                >
                    <X size={20} />
                </button>

                <div className="p-10">
                    <div className="mb-8">
                        <h2 className="text-2xl font-black text-slate-800 tracking-tight">Create New User</h2>
                        <p className="text-slate-500 text-sm mt-1">Fill in the profile information below.</p>
                    </div>

                    <form className="space-y-6" onSubmit={handleSave}>
                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                                <input
                                    required
                                    type="text"
                                    placeholder="John Doe"
                                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-emerald-500 outline-none transition-all placeholder:text-slate-300"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Phone Number</label>
                            <div className="relative">
                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                                <input
                                    required
                                    type="tel"
                                    placeholder="+1 (555) 000-0000"
                                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-emerald-500 outline-none transition-all placeholder:text-slate-300"
                                />
                            </div>
                        </div>

                        <div className="flex gap-4 pt-4">
                            <button
                                type="button"
                                onClick={handleClose}
                                className="flex-1 py-4 rounded-2xl font-bold text-slate-400 hover:bg-slate-50 transition-all active:scale-95"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="flex-1 bg-emerald-600 text-white py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 flex items-center justify-center gap-2 active:scale-95"
                            >
                                <Check size={20} strokeWidth={3} /> Save User
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}