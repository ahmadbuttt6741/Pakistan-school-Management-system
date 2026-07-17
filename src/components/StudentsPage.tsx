"use client";
import { useState, useEffect, useCallback } from "react";

interface Student {
  id: number;
  admissionNo: string;
  rollNo: string;
  fullName: string;
  fatherName: string;
  gender: string;
  dateOfBirth: string | null;
  bformNo: string | null;
  cnic: string | null;
  religion: string | null;
  bloodGroup: string | null;
  address: string | null;
  city: string | null;
  phone: string | null;
  emergencyContact: string | null;
  classId: number | null;
  className: string | null;
  classSection: string | null;
  admissionDate: string | null;
}

interface ClassOption {
  id: number;
  name: string;
  section: string | null;
}

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [genderStats, setGenderStats] = useState<{gender: string; count: number}[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [showView, setShowView] = useState<Student | null>(null);
  const [classes, setClasses] = useState<ClassOption[]>([]);

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({ page: String(page), limit: "20" });
    if (search) params.set("search", search);
    const res = await fetch(`/api/students?${params}`);
    const data = await res.json();
    setStudents(data.students);
    setTotal(data.total);
    setTotalPages(data.totalPages);
    setGenderStats(data.genderStats);
    setLoading(false);
  }, [page, search]);

  useEffect(() => { fetchStudents(); }, [fetchStudents]);

  useEffect(() => {
    fetch("/api/classes").then(r => r.json()).then(d => setClasses(d.classes || []));
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchStudents();
  };

  const maleCount = genderStats.find(g => g.gender === "male")?.count || 0;
  const femaleCount = genderStats.find(g => g.gender === "female")?.count || 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">👨‍🎓 Student Management</h1>
          <p className="text-gray-500 text-sm">Manage all student records</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="btn-primary flex items-center gap-2">
          ➕ Add Student
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card bg-blue-50 border-blue-200">
          <p className="text-sm text-blue-600">Total Students</p>
          <p className="text-2xl font-bold text-blue-800">{total.toLocaleString()}</p>
        </div>
        <div className="card bg-green-50 border-green-200">
          <p className="text-sm text-green-600">👦 Male Students</p>
          <p className="text-2xl font-bold text-green-800">{maleCount}</p>
        </div>
        <div className="card bg-pink-50 border-pink-200">
          <p className="text-sm text-pink-600">👧 Female Students</p>
          <p className="text-2xl font-bold text-pink-800">{femaleCount}</p>
        </div>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} className="flex gap-3">
        <input
          type="text"
          placeholder="Search by name, admission no, father name..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="input-field flex-1"
        />
        <button type="submit" className="btn-primary">🔍 Search</button>
        {search && <button type="button" onClick={() => { setSearch(""); setPage(1); }} className="btn-secondary">Clear</button>}
      </form>

      {/* Table */}
      <div className="card overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Adm No</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Student Name</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Father Name</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Gender</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Class</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">City</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Phone</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {loading ? (
              <tr><td colSpan={8} className="text-center py-8 text-gray-400">Loading...</td></tr>
            ) : students.length === 0 ? (
              <tr><td colSpan={8} className="text-center py-8 text-gray-400">No students found</td></tr>
            ) : students.map(s => (
              <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">{s.admissionNo}</td>
                <td className="px-4 py-3 font-medium">{s.fullName}</td>
                <td className="px-4 py-3 text-gray-600">{s.fatherName}</td>
                <td className="px-4 py-3">
                  <span className={`badge ${s.gender === "male" ? "bg-blue-100 text-blue-800" : "bg-pink-100 text-pink-800"}`}>
                    {s.gender === "male" ? "👦" : "👧"} {s.gender}
                  </span>
                </td>
                <td className="px-4 py-3">{s.className} {s.classSection}</td>
                <td className="px-4 py-3 text-gray-600">{s.city}</td>
                <td className="px-4 py-3 text-gray-600 font-mono text-xs">{s.phone}</td>
                <td className="px-4 py-3">
                  <button onClick={() => setShowView(s)} className="text-blue-600 hover:text-blue-800 text-xs font-medium">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">Showing page {page} of {totalPages} ({total} records)</p>
          <div className="flex gap-2">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn-secondary disabled:opacity-50">← Previous</button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const p = page <= 3 ? i + 1 : page + i - 2;
              if (p < 1 || p > totalPages) return null;
              return (
                <button key={p} onClick={() => setPage(p)} className={`px-3 py-2 rounded-lg text-sm font-medium ${p === page ? "bg-green-700 text-white" : "bg-gray-100 hover:bg-gray-200 text-gray-700"}`}>
                  {p}
                </button>
              );
            })}
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="btn-secondary disabled:opacity-50">Next →</button>
          </div>
        </div>
      )}

      {/* View Student Modal */}
      {showView && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowView(null)}>
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[80vh] overflow-y-auto p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">Student Profile</h2>
              <button onClick={() => setShowView(null)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
            </div>
            <div className="text-center mb-4">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-3xl mx-auto mb-2">
                {showView.gender === "male" ? "👦" : "👧"}
              </div>
              <h3 className="text-xl font-bold">{showView.fullName}</h3>
              <p className="text-gray-500 text-sm">{showView.admissionNo}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <Detail label="Father Name" value={showView.fatherName} />
              <Detail label="Roll No" value={showView.rollNo} />
              <Detail label="Class" value={`${showView.className || ""} ${showView.classSection || ""}`} />
              <Detail label="Gender" value={showView.gender} />
              <Detail label="Date of Birth" value={showView.dateOfBirth} />
              <Detail label="B-Form No" value={showView.bformNo} />
              <Detail label="CNIC" value={showView.cnic} />
              <Detail label="Religion" value={showView.religion} />
              <Detail label="Blood Group" value={showView.bloodGroup} />
              <Detail label="City" value={showView.city} />
              <Detail label="Phone" value={showView.phone} />
              <Detail label="Emergency" value={showView.emergencyContact} />
              <Detail label="Admission Date" value={showView.admissionDate} />
            </div>
            {showView.address && (
              <div className="mt-3">
                <p className="text-xs text-gray-500">Address</p>
                <p className="text-sm">{showView.address}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Add Student Modal */}
      {showAdd && (
        <AddStudentModal classes={classes} onClose={() => setShowAdd(false)} onSuccess={() => { setShowAdd(false); fetchStudents(); }} />
      )}
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string | null | undefined }) {
  return (
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="font-medium">{value || "-"}</p>
    </div>
  );
}

function AddStudentModal({ classes, onClose, onSuccess }: { classes: { id: number; name: string; section: string | null }[]; onClose: () => void; onSuccess: () => void }) {
  const [form, setForm] = useState({
    admissionNo: `ADM-${String(Date.now()).slice(-5)}`,
    rollNo: "",
    fullName: "",
    fatherName: "",
    gender: "male",
    dateOfBirth: "",
    bformNo: "",
    religion: "Islam",
    city: "Islamabad",
    phone: "",
    classId: "",
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await fetch("/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSaving(false);
    onSuccess();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[80vh] overflow-y-auto p-6" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">➕ Add New Student</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-600">Full Name *</label>
              <input required className="input-field" value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600">Father Name *</label>
              <input required className="input-field" value={form.fatherName} onChange={e => setForm({ ...form, fatherName: e.target.value })} />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600">Gender *</label>
              <select className="input-field" value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })}>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600">Class</label>
              <select className="input-field" value={form.classId} onChange={e => setForm({ ...form, classId: e.target.value })}>
                <option value="">Select Class</option>
                {classes.map(c => <option key={c.id} value={c.id}>{c.name} {c.section}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600">Date of Birth</label>
              <input type="date" className="input-field" value={form.dateOfBirth} onChange={e => setForm({ ...form, dateOfBirth: e.target.value })} />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600">B-Form No</label>
              <input className="input-field" placeholder="XXXXX-XXXXXXX-X" value={form.bformNo} onChange={e => setForm({ ...form, bformNo: e.target.value })} />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600">Religion</label>
              <input className="input-field" value={form.religion} onChange={e => setForm({ ...form, religion: e.target.value })} />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600">City</label>
              <input className="input-field" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600">Phone</label>
              <input className="input-field" placeholder="03XX-XXXXXXX" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600">Roll No</label>
              <input className="input-field" value={form.rollNo} onChange={e => setForm({ ...form, rollNo: e.target.value })} />
            </div>
          </div>
          <div className="flex gap-3 pt-3">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" disabled={saving} className="btn-primary flex-1">{saving ? "Saving..." : "Save Student"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
