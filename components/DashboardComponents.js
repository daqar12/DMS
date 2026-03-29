import { Users, ReceiptIndianRupee, Wallet, Activity, TrendingUp, AlertCircle } from "lucide-react";

// Export StatCard so it can be used in app/page.js
export const StatCard = ({ title, value, icon: Icon, color }) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow">
    <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center text-white shadow-lg`}>
      <Icon size={28} />
    </div>
    <div>
      <p className="text-slate-500 text-sm font-bold uppercase tracking-wider">{title}</p>
      <h3 className="text-2xl font-black text-slate-800">{value}</h3>
    </div>
  </div>
);

// Export Table so it can be used in app/transactions/page.js
export const Table = ({ headers, data, renderRow }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              {headers.map((header) => (
                <th key={header} className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {data.length > 0 ? (
              data.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  {renderRow(item)}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={headers.length} className="px-6 py-20 text-center">
                  <div className="flex flex-col items-center">
                     <AlertCircle className="text-slate-200 mb-2" size={40} />
                     <p className="text-slate-400 font-medium italic">No data available.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Re-add the LoadingSkeleton
export const LoadingSkeleton = ({ rows = 5 }) => {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-10 bg-slate-200 rounded-lg w-1/4"></div>
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
        <div className="h-12 bg-slate-50 border-b border-slate-100"></div>
        {[...Array(rows)].map((_, i) => (
          <div key={i} className="h-16 border-b border-slate-50 flex items-center px-6 gap-4">
            <div className="h-4 bg-slate-100 rounded w-1/12"></div>
            <div className="h-4 bg-slate-100 rounded w-3/12"></div>
            <div className="h-4 bg-slate-100 rounded w-4/12"></div>
            <div className="h-4 bg-slate-100 rounded w-2/12"></div>
          </div>
        ))}
      </div>
    </div>
  );
};