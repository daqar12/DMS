import { Table } from "@/components/DashboardComponents";
import { fetchData } from "@/lib/api";

export default async function TransactionsPage() {
  const transactions = await fetchData("/transactions");

  const headers = ["ID", "Sender", "Receiver", "Amount"];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Financial Transactions</h1>
        <p className="text-slate-500 mt-2 font-medium">Real-time log of all money transfers occurring on the platform.</p>
      </div>

      <Table 
        headers={headers} 
        data={transactions || []} 
        renderRow={(tx) => (
          <>
            <td className="px-6 py-4 text-sm font-semibold text-primary">#{tx.id}</td>
            <td className="px-6 py-4 text-sm text-slate-700 font-medium">
              <span className="p-1 px-2 rounded bg-slate-100 text-slate-500 mr-2 text-xs">FROM</span> {tx.sender}
            </td>
            <td className="px-6 py-4 text-sm text-slate-700 font-medium">
              <span className="p-1 px-2 rounded bg-slate-100 text-slate-500 mr-2 text-xs">TO</span> {tx.receiver}
            </td>
            <td className="px-6 py-4 text-sm font-bold text-accent">
              ${tx.amount?.toLocaleString()}
            </td>
          </>
        )}
      />

       {!transactions && (
        <div className="p-4 bg-orange-50 text-orange-600 rounded-xl border border-orange-100 flex items-center gap-3">
           ℹ️ No transaction history found or backend is offline.
        </div>
      )}
    </div>
  );
}
