"use client";
import { useState, useEffect, useCallback } from "react";

interface Teacher {
  id: number;
  employeeId: string;
  fullName: string;
  fatherName: string | null;
  gender: string;
  cnic: string | null;
  dateOfBirth: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  city: string | null;
  qualification: string | null;
  specialization: string | null;
  salary: string | null;
  joiningDate: string | null;
}

export default function TeachersPage() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [genderStats, setGenderStats] = useState<{gender: string; count: number}[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [showView, setShowView] = useState<Teacher | null>(null);

  const fetchTeachers = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({ page: String(page), limit: "20" });
    if (search) params.set("search", search);
    const res = await fetch(`/api/teachers?${params}`);
    const data = await res.json();
    setTeachers(data.teachers);
    setTotal(data.total);
    setTotalPages(data.totalPages);
    setGenderStats(data.genderStats);
    setLoading(false);
  }, [page, search]);

  useEffect(() => { fetchTeachers(); }, [fetchTeachers]);

  const maleCount = genderStats.find(g => g.gender === "male")?.count || 0;
  const femaleCount = genderStats.find(g => g.gender === "female")?.count || 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">👩‍🏫 Teacher Management</h1>
          <p className="text-gray-500 text-sm">Manage faculty members</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="btn-primary flex items-center gap-2">
          ➕ Add Teacher
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card bg-green-50 border-green-200">
          <p className="text-sm text-green-600">Total Faculty</p>
          <p className="text-2xl font-bold text-green-800">{total}</p>
        </div>
        <div className="card bg-blue-50 border-blue-200">
          <p className="text-sm text-blue-600">👨 Male Faculty</p>
          <p className="text-2xl font-bold text-blue-800">{maleCount}</p>
        </div>
        <div className="card bg-pink-50 border-pink-200">
          <p className="text-sm text-pink-600">👩 Female Faculty</p>
          <p className="text-2xl font-bold text-pink-800">{femaleCount}</p>
        </div>
      </div>

      {/* Search */}
      <div className="flex gap-3">
        <input type="text" placeholder="Search by name or employee ID..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} className="input-field flex-1" />
        {search && <button onClick={() => setSearch("")} className="btn-secondary">Clear</button>}
      </div>

      {/* Table */}
      <div className="card overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Employee ID</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Name</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Gender</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Qualification</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Specialization</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Salary (PKR)</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Joining Date</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {loading ? (
              <tr><td colSpan={8} className="text-center py-8 text-gray-400">Loading...</td></tr>
            ) : teachers.map(t => (
              <tr key={t.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">{t.employeeId}</td>
                <td className="px-4 py-3 font-medium">{t.fullName}</td>
                <td className="px-4 py-3">
                  <span className={`badge ${t.gender === "male" ? "bg-blue-100 text-blue-800" : "bg-pink-100 text-pink-800"}`}>
                    {t.gender}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-600">{t.qualification}</td>
                <td className="px-4 py-3 text-gray-600">{t.specialization}</td>
                <td className="px-4 py-3 font-medium">PKR {t.salary ? parseInt(t.salary).toLocaleString() : "-"}</td>
                <td className="px-4 py-3 text-gray-600">{t.joiningDate}</td>
                <td className="px-4 py-3">
                  <button onClick={() => setShowView(t)} className="text-blue-600 hover:text-blue-800 text-xs font-medium">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">Page {page} of {totalPages}</p>
          <div className="flex gap-2">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn-secondary disabled:opacity-50">← Prev</button>
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="btn-secondary disabled:opacity-50">Next →</button>
          </div>
        </div>
      )}

      {/* View Modal */}
      {showView && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowView(null)}>
          <div className="bg-white rounded-2xl max-w-lg w-full p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">Teacher Profile</h2>
              <button onClick={() => setShowView(null)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
            </div>
            <div className="text-center mb-4">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-3xl mx-auto mb-2">👩‍🏫</div>
              <h3 className="text-xl font-bold">{showView.fullName}</h3>
              <p className="text-gray-500 text-sm">{showView.employeeId}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <D label="Father Name" value={showView.fatherName} />
              <D label="Gender" value={showView.gender} />
              <D label="CNIC" value={showView.cnic} />
              <D label="Phone" value={showView.phone} />
              <D label="Email" value={showView.email} />
              <D label="Qualification" value={showView.qualification} />
              <D label="Specialization" value={showView.specialization} />
              <D label="Salary" value={showView.salary ? `PKR ${parseInt(showView.salary).toLocaleString()}` : null} />
              <D label="Joining Date" value={showView.joiningDate} />
              <D label="City" value={showView.city} />
            </div>
            {showView.address && <div className="mt-3"><p className="text-xs text-gray-500">Address</p><p className="text-sm">{showView.address}</p></div>}
          </div>
        </div>
      )}

      {/* Add Modal */}
      {showAdd && <AddTeacherModal onClose={() => setShowAdd(false)} onSuccess={() => { setShowAdd(false); fetchTeachers(); }} />}
    </div>
  );
}

function D({ label, value }: { label: string; value: string | null | undefined }) {
  return <div><p className="text-xs text-gray-500">{label}</p><p className="font-medium">{value || "-"}</p></div>;
}

function AddTeacherModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [form, setForm] = useState({
    employeeId: `EMP-${String(Date.now()).slice(-4)}`,
    fullName: "", fatherName: "", gender: "male", cnic: "", phone: "", email: "",
    qualification: "", specialization: "", salary: "50000", joiningDate: new Date().toISOString().split("T")[0],
    city: "Islamabad",
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await fetch("/api/teachers", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setSaving(false);
    onSuccess();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[80vh] overflow-y-auto p-6" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">➕ Add New Teacher</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-xs font-medium text-gray-600">Full Name *</label><input required className="input-field" value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} /></div>
            <div><label className="text-xs font-medium text-gray-600">Father Name</label><input className="input-field" value={form.fatherName} onChange={e => setForm({ ...form, fatherName: e.target.value })} /></div>
            <div><label className="text-xs font-medium text-gray-600">Gender</label>
              <select className="input-field" value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })}>
                <option value="male">Male</option><option value="female">Female</option>
              </select>
            </div>
            <div><label className="text-xs font-medium text-gray-600">CNIC</label><input className="input-field" value={form.cnic} onChange={e => setForm({ ...form, cnic: e.target.value })} /></div>
            <div><label className="text-xs font-medium text-gray-600">Phone</label><input className="input-field" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
            <div><label className="text-xs font-medium text-gray-600">Email</label><input className="input-field" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
            <div><label className="text-xs font-medium text-gray-600">Qualification</label><input className="input-field" value={form.qualification} onChange={e => setForm({ ...form, qualification: e.target.value })} /></div>
            <div><label className="text-xs font-medium text-gray-600">Specialization</label><input className="input-field" value={form.specialization} onChange={e => setForm({ ...form, specialization: e.target.value })} /></div>
            <div><label className="text-xs font-medium text-gray-600">Salary (PKR)</label><input type="number" className="input-field" value={form.salary} onChange={e => setForm({ ...form, salary: e.target.value })} /></div>
            <div><label className="text-xs font-medium text-gray-600">Joining Date</label><input type="date" className="input-field" value={form.joiningDate} onChange={e => setForm({ ...form, joiningDate: e.target.value })} /></div>
          </div>
          <div className="flex gap-3 pt-3">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" disabled={saving} className="btn-primary flex-1">{saving ? "Saving..." : "Save Teacher"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
