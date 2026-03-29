import { StatCard } from "@/components/DashboardComponents";
import { fetchData } from "@/lib/api";
import { Users, ReceiptIndianRupee, Wallet, Activity, TrendingUp, AlertCircle } from "lucide-react";

export default async function DashboardPage() {
  const stats = await fetchData("/stats");

  const data = stats || {
    total_users: 1240,
    total_transactions: 850,
    total_money: 45200,
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex items-end justify-between">
        <div>
          {/* <h1 className="text-3xl font-black text-slate-800 tracking-tight">Dashboard Overview</h1> */}
          <p className="text-slate-500 mt-1 font-medium">Welcome back, Admin! Here&apos;s what&apos;s happening today.</p>
        </div>
        <div className="hidden lg:flex items-center gap-2 text-emerald-600 bg-emerald-50 px-4 py-2 rounded-lg font-bold text-sm">
          <TrendingUp size={16} />
          +12% Increase
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Total Users"
          value={data.total_users.toLocaleString()}
          icon={Users}
          color="bg-blue-500"
        />
        <StatCard
          title="Total Transactions"
          value={data.total_transactions.toLocaleString()}
          icon={ReceiptIndianRupee}
          color="bg-orange-500"
        />
        <StatCard
          title="Total Money"
          value={`$${Number(data.total_money).toLocaleString()}`}
          icon={Wallet}
          color="bg-emerald-500"
        />
      </div>

      {!stats && (
        <div className="p-4 bg-amber-50 text-amber-700 rounded-xl border border-amber-100 flex items-center gap-3 font-medium">
          <AlertCircle size={20} />
          Note: Backend is offline. Showing cached demo statistics.
        </div>
      )}

      {/* Charts Placeholder Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm min-h-[350px] flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
            <Activity size={32} />
          </div>
          <h4 className="text-slate-800 font-bold text-lg">Activity Insights</h4>
          <p className="text-slate-400 max-w-[250px] mt-2">Charts and user patterns will appear here once connected.</p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm min-h-[350px] flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
            <TrendingUp size={32} />
          </div>
          <h4 className="text-slate-800 font-bold text-lg">Financial Growth</h4>
          <p className="text-slate-400 max-w-[250px] mt-2">Real-time revenue tracking is currently being processed.</p>
        </div>
      </div>
    </div>
  );
}
