"use client";
import { useState, useEffect, useCallback } from "react";

interface Fee {
  id: number;
  studentId: number;
  studentName: string | null;
  studentAdmissionNo: string | null;
  receiptNo: string | null;
  month: string;
  year: number;
  amount: string;
  discount: string | null;
  fine: string | null;
  paidAmount: string | null;
  status: string;
  paymentMethod: string | null;
  paymentDate: string | null;
}

interface StatusStat { status: string; count: number; totalAmount: string; totalPaid: string }

export default function FeesPage() {
  const [fees, setFees] = useState<Fee[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [statusFilter, setStatusFilter] = useState("");
  const [statusStats, setStatusStats] = useState<StatusStat[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);

  const fetchFees = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({ page: String(page), limit: "20" });
    if (statusFilter) params.set("status", statusFilter);
    const res = await fetch(`/api/fees?${params}`);
    const data = await res.json();
    setFees(data.fees);
    setTotal(data.total);
    setTotalPages(data.totalPages);
    setStatusStats(data.statusStats);
    setLoading(false);
  }, [page, statusFilter]);

  useEffect(() => { fetchFees(); }, [fetchFees]);

  const totalCollected = statusStats.reduce((s, st) => s + parseFloat(st.totalPaid || "0"), 0);
  const totalAmount = statusStats.reduce((s, st) => s + parseFloat(st.totalAmount || "0"), 0);

  const methodIcon = (m: string | null) => {
    if (!m) return "💵";
    const icons: Record<string, string> = { cash: "💵", easypaisa: "📱", jazzcash: "📲", bank_transfer: "🏦" };
    return icons[m] || "💵";
  };

  const statusBadge = (s: string) => {
    const colors: Record<string, string> = { paid: "bg-green-100 text-green-800", pending: "bg-red-100 text-red-800", partial: "bg-yellow-100 text-yellow-800", waived: "bg-gray-100 text-gray-800" };
    return colors[s] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">💰 Fee Management</h1>
          <p className="text-gray-500 text-sm">Track fee collection in PKR</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="btn-primary">➕ Add Fee Record</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card bg-green-50 border-green-200">
          <p className="text-sm text-green-600">Total Collected</p>
          <p className="text-xl font-bold text-green-800">PKR {Math.round(totalCollected).toLocaleString()}</p>
        </div>
        <div className="card bg-red-50 border-red-200">
          <p className="text-sm text-red-600">Total Pending</p>
          <p className="text-xl font-bold text-red-800">PKR {Math.round(totalAmount - totalCollected).toLocaleString()}</p>
        </div>
        {statusStats.map(ss => (
          <div key={ss.status} className="card">
            <p className="text-sm text-gray-600 capitalize">{ss.status}</p>
            <p className="text-xl font-bold">{ss.count} records</p>
          </div>
        ))}
      </div>

      {/* Payment Methods */}
      <div className="card">
        <h3 className="text-sm font-semibold text-gray-600 mb-3">Supported Payment Methods</h3>
        <div className="flex gap-3 flex-wrap">
          <span className="badge bg-green-100 text-green-800">💵 Cash</span>
          <span className="badge bg-blue-100 text-blue-800">📱 EasyPaisa</span>
          <span className="badge bg-red-100 text-red-800">📲 JazzCash</span>
          <span className="badge bg-purple-100 text-purple-800">🏦 Bank Transfer</span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        <button onClick={() => { setStatusFilter(""); setPage(1); }} className={`px-3 py-1.5 rounded-lg text-sm font-medium ${!statusFilter ? "bg-green-700 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>All</button>
        {["paid", "pending", "partial", "waived"].map(s => (
          <button key={s} onClick={() => { setStatusFilter(s); setPage(1); }} className={`px-3 py-1.5 rounded-lg text-sm font-medium capitalize ${statusFilter === s ? "bg-green-700 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>{s}</button>
        ))}
      </div>

      {/* Table */}
      <div className="card overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Receipt</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Student</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Month</th>
              <th className="text-right px-4 py-3 font-medium text-gray-600">Amount</th>
              <th className="text-right px-4 py-3 font-medium text-gray-600">Discount</th>
              <th className="text-right px-4 py-3 font-medium text-gray-600">Fine</th>
              <th className="text-right px-4 py-3 font-medium text-gray-600">Paid</th>
              <th className="text-center px-4 py-3 font-medium text-gray-600">Method</th>
              <th className="text-center px-4 py-3 font-medium text-gray-600">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {loading ? (
              <tr><td colSpan={9} className="text-center py-8 text-gray-400">Loading...</td></tr>
            ) : fees.map(f => (
              <tr key={f.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-mono text-xs">{f.receiptNo}</td>
                <td className="px-4 py-3">
                  <p className="font-medium">{f.studentName}</p>
                  <p className="text-xs text-gray-500">{f.studentAdmissionNo}</p>
                </td>
                <td className="px-4 py-3">{f.month} {f.year}</td>
                <td className="px-4 py-3 text-right font-medium">PKR {parseInt(f.amount).toLocaleString()}</td>
                <td className="px-4 py-3 text-right text-green-600">{f.discount && parseInt(f.discount) > 0 ? `-${parseInt(f.discount).toLocaleString()}` : "-"}</td>
                <td className="px-4 py-3 text-right text-red-600">{f.fine && parseInt(f.fine) > 0 ? `+${parseInt(f.fine).toLocaleString()}` : "-"}</td>
                <td className="px-4 py-3 text-right font-medium text-green-700">{f.paidAmount ? `PKR ${parseInt(f.paidAmount).toLocaleString()}` : "-"}</td>
                <td className="px-4 py-3 text-center">{methodIcon(f.paymentMethod)}</td>
                <td className="px-4 py-3 text-center">
                  <span className={`badge ${statusBadge(f.status)} capitalize`}>{f.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">Page {page} of {totalPages} ({total} records)</p>
          <div className="flex gap-2">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn-secondary disabled:opacity-50">← Prev</button>
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="btn-secondary disabled:opacity-50">Next →</button>
          </div>
        </div>
      )}

      {showAdd && <AddFeeModal onClose={() => setShowAdd(false)} onSuccess={() => { setShowAdd(false); fetchFees(); }} />}
    </div>
  );
}

function AddFeeModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [form, setForm] = useState({
    studentId: "", month: "January", year: 2025, amount: "5000", discount: "0", fine: "0",
    paidAmount: "0", status: "pending", paymentMethod: "cash",
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await fetch("/api/fees", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, studentId: parseInt(form.studentId) }),
    });
    setSaving(false);
    onSuccess();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-md w-full p-6" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">💰 Add Fee Record</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-xs font-medium text-gray-600">Student ID *</label><input required type="number" className="input-field" value={form.studentId} onChange={e => setForm({ ...form, studentId: e.target.value })} /></div>
            <div><label className="text-xs font-medium text-gray-600">Month</label>
              <select className="input-field" value={form.month} onChange={e => setForm({ ...form, month: e.target.value })}>
                {["January","February","March","April","May","June","July","August","September","October","November","December"].map(m => <option key={m}>{m}</option>)}
              </select>
            </div>
            <div><label className="text-xs font-medium text-gray-600">Amount (PKR)</label><input type="number" className="input-field" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} /></div>
            <div><label className="text-xs font-medium text-gray-600">Discount</label><input type="number" className="input-field" value={form.discount} onChange={e => setForm({ ...form, discount: e.target.value })} /></div>
            <div><label className="text-xs font-medium text-gray-600">Fine</label><input type="number" className="input-field" value={form.fine} onChange={e => setForm({ ...form, fine: e.target.value })} /></div>
            <div><label className="text-xs font-medium text-gray-600">Paid Amount</label><input type="number" className="input-field" value={form.paidAmount} onChange={e => setForm({ ...form, paidAmount: e.target.value })} /></div>
            <div><label className="text-xs font-medium text-gray-600">Status</label>
              <select className="input-field" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                <option value="pending">Pending</option><option value="paid">Paid</option><option value="partial">Partial</option><option value="waived">Waived</option>
              </select>
            </div>
            <div><label className="text-xs font-medium text-gray-600">Payment Method</label>
              <select className="input-field" value={form.paymentMethod} onChange={e => setForm({ ...form, paymentMethod: e.target.value })}>
                <option value="cash">💵 Cash</option><option value="easypaisa">📱 EasyPaisa</option><option value="jazzcash">📲 JazzCash</option><option value="bank_transfer">🏦 Bank Transfer</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3 pt-3">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" disabled={saving} className="btn-primary flex-1">{saving ? "Saving..." : "Save"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
