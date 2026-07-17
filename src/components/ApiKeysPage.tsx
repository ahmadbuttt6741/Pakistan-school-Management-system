"use client";
import { useState, useEffect, useCallback } from "react";

interface ApiKey {
  id: number;
  keyValue: string;
  name: string;
  permission: string;
  isActive: boolean;
  expiresAt: string | null;
  createdAt: string;
}

export default function ApiKeysPage() {
  const [keys, setKeys] = useState<ApiKey[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [copied, setCopied] = useState<number | null>(null);

  const fetchKeys = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/api-keys");
    const data = await res.json();
    setKeys(data.apiKeys || []);
    setLoading(false);
  }, []);

  useEffect(() => { fetchKeys(); }, [fetchKeys]);

  const revokeKey = async (id: number) => {
    if (!confirm("Are you sure you want to revoke this API key?")) return;
    await fetch(`/api/api-keys?id=${id}`, { method: "DELETE" });
    fetchKeys();
  };

  const copyKey = (id: number, key: string) => {
    navigator.clipboard.writeText(key);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const permColor = (p: string) => {
    const colors: Record<string, string> = {
      read: "bg-blue-100 text-blue-800",
      write: "bg-yellow-100 text-yellow-800",
      admin: "bg-red-100 text-red-800",
    };
    return colors[p] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">🔑 API Key Management</h1>
          <p className="text-gray-500 text-sm">Generate and manage REST API keys</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="btn-primary">🔑 Generate New Key</button>
      </div>

      {/* REST API Documentation */}
      <div className="card bg-gray-900 text-green-400">
        <h3 className="text-sm font-semibold text-white mb-3">📖 REST API Documentation</h3>
        <div className="space-y-2 text-xs font-mono">
          <p className="text-gray-400"># Available Endpoints</p>
          <p><span className="text-blue-400">GET</span>  /api/students     <span className="text-gray-500">- List all students (paginated)</span></p>
          <p><span className="text-green-400">POST</span> /api/students     <span className="text-gray-500">- Create new student</span></p>
          <p><span className="text-blue-400">GET</span>  /api/teachers     <span className="text-gray-500">- List all teachers</span></p>
          <p><span className="text-blue-400">GET</span>  /api/classes      <span className="text-gray-500">- List all classes</span></p>
          <p><span className="text-blue-400">GET</span>  /api/attendance   <span className="text-gray-500">- Get attendance records</span></p>
          <p><span className="text-green-400">POST</span> /api/attendance   <span className="text-gray-500">- Mark attendance</span></p>
          <p><span className="text-blue-400">GET</span>  /api/fees         <span className="text-gray-500">- List fee records</span></p>
          <p><span className="text-blue-400">GET</span>  /api/exams        <span className="text-gray-500">- List examinations</span></p>
          <p><span className="text-blue-400">GET</span>  /api/subjects     <span className="text-gray-500">- List subjects</span></p>
          <p><span className="text-blue-400">GET</span>  /api/announcements<span className="text-gray-500">- List announcements</span></p>
          <p><span className="text-blue-400">GET</span>  /api/dashboard    <span className="text-gray-500">- Dashboard KPIs</span></p>
          <p className="mt-2 text-gray-400"># Key Prefixes</p>
          <p>pk_read_*   <span className="text-gray-500">- Read-only access</span></p>
          <p>pk_write_*  <span className="text-gray-500">- Read + Write access</span></p>
          <p>pk_admin_*  <span className="text-gray-500">- Full admin access</span></p>
        </div>
      </div>

      {/* Keys Table */}
      <div className="card overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Name</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Key</th>
              <th className="text-center px-4 py-3 font-medium text-gray-600">Permission</th>
              <th className="text-center px-4 py-3 font-medium text-gray-600">Status</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Expires</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Created</th>
              <th className="text-center px-4 py-3 font-medium text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {loading ? (
              <tr><td colSpan={7} className="text-center py-8 text-gray-400">Loading...</td></tr>
            ) : keys.length === 0 ? (
              <tr><td colSpan={7} className="text-center py-8 text-gray-400">No API keys generated yet</td></tr>
            ) : keys.map(k => (
              <tr key={k.id} className={`hover:bg-gray-50 ${!k.isActive ? "opacity-50" : ""}`}>
                <td className="px-4 py-3 font-medium">{k.name}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono">
                      {k.keyValue.slice(0, 20)}...
                    </code>
                    <button onClick={() => copyKey(k.id, k.keyValue)} className="text-xs text-blue-600 hover:text-blue-800">
                      {copied === k.id ? "✅ Copied!" : "📋 Copy"}
                    </button>
                  </div>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className={`badge ${permColor(k.permission)}`}>{k.permission}</span>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className={`badge ${k.isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                    {k.isActive ? "Active" : "Revoked"}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-600 text-xs">{k.expiresAt ? new Date(k.expiresAt).toLocaleDateString() : "Never"}</td>
                <td className="px-4 py-3 text-gray-600 text-xs">{new Date(k.createdAt).toLocaleDateString()}</td>
                <td className="px-4 py-3 text-center">
                  {k.isActive && (
                    <button onClick={() => revokeKey(k.id)} className="text-red-600 hover:text-red-800 text-xs font-medium">Revoke</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Key Modal */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowAdd(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">🔑 Generate API Key</h2>
              <button onClick={() => setShowAdd(false)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
            </div>
            <GenerateKeyForm onClose={() => setShowAdd(false)} onSuccess={() => { setShowAdd(false); fetchKeys(); }} />
          </div>
        </div>
      )}
    </div>
  );
}

function GenerateKeyForm({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [form, setForm] = useState({ name: "", permission: "read", expiresInDays: 30 });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await fetch("/api/api-keys", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSaving(false);
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label className="text-xs font-medium text-gray-600">Key Name *</label>
        <input required className="input-field" placeholder="e.g., Mobile App Key" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
      </div>
      <div>
        <label className="text-xs font-medium text-gray-600">Permission</label>
        <select className="input-field" value={form.permission} onChange={e => setForm({ ...form, permission: e.target.value })}>
          <option value="read">📖 Read Only (pk_read_*)</option>
          <option value="write">✏️ Read + Write (pk_write_*)</option>
          <option value="admin">🔒 Admin (pk_admin_*)</option>
        </select>
      </div>
      <div>
        <label className="text-xs font-medium text-gray-600">Expires In (days)</label>
        <input type="number" className="input-field" value={form.expiresInDays} onChange={e => setForm({ ...form, expiresInDays: parseInt(e.target.value) || 30 })} />
      </div>
      <div className="flex gap-3 pt-3">
        <button type="button" onClick={onClose} className="btn-secondary flex-1">Cancel</button>
        <button type="submit" disabled={saving} className="btn-primary flex-1">{saving ? "Generating..." : "Generate Key"}</button>
      </div>
    </form>
  );
}
