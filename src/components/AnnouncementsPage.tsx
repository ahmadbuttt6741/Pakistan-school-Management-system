"use client";
import { useState, useEffect, useCallback } from "react";

interface Announcement {
  id: number;
  title: string;
  content: string;
  target: string;
  isActive: boolean;
  createdAt: string;
}

export default function AnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");
  const [showAdd, setShowAdd] = useState(false);

  const fetchAnnouncements = useCallback(async () => {
    setLoading(true);
    const params = filter ? `?target=${filter}` : "";
    const res = await fetch(`/api/announcements${params}`);
    const data = await res.json();
    setAnnouncements(data.announcements || []);
    setLoading(false);
  }, [filter]);

  useEffect(() => { fetchAnnouncements(); }, [fetchAnnouncements]);

  const targetIcon = (t: string) => {
    const icons: Record<string, string> = { all: "🌐", students: "👨‍🎓", teachers: "👩‍🏫", parents: "👪" };
    return icons[t] || "📢";
  };

  const targetColor = (t: string) => {
    const colors: Record<string, string> = {
      all: "bg-blue-100 text-blue-800 border-blue-300",
      students: "bg-green-100 text-green-800 border-green-300",
      teachers: "bg-purple-100 text-purple-800 border-purple-300",
      parents: "bg-amber-100 text-amber-800 border-amber-300",
    };
    return colors[t] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">📢 Announcements</h1>
          <p className="text-gray-500 text-sm">School-wide and targeted announcements</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="btn-primary">➕ New Announcement</button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {[
          { value: "", label: "All", icon: "🌐" },
          { value: "students", label: "Students", icon: "👨‍🎓" },
          { value: "teachers", label: "Teachers", icon: "👩‍🏫" },
          { value: "parents", label: "Parents", icon: "👪" },
        ].map(f => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${filter === f.value ? "bg-green-700 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
          >
            {f.icon} {f.label}
          </button>
        ))}
      </div>

      {/* Announcements List */}
      <div className="space-y-4">
        {loading ? (
          <div className="text-center py-8 text-gray-400">Loading...</div>
        ) : announcements.length === 0 ? (
          <div className="text-center py-8 text-gray-400">No announcements found</div>
        ) : announcements.map(a => (
          <div key={a.id} className={`card border-l-4 ${targetColor(a.target)}`}>
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xl">{targetIcon(a.target)}</span>
                <h3 className="font-semibold text-gray-800">{a.title}</h3>
              </div>
              <div className="flex items-center gap-2">
                <span className={`badge ${targetColor(a.target)}`}>{a.target}</span>
                <span className="text-xs text-gray-400">{new Date(a.createdAt).toLocaleDateString("en-PK", { year: "numeric", month: "short", day: "numeric" })}</span>
              </div>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">{a.content}</p>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowAdd(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">📢 New Announcement</h2>
              <button onClick={() => setShowAdd(false)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
            </div>
            <AddAnnouncementForm onClose={() => setShowAdd(false)} onSuccess={() => { setShowAdd(false); fetchAnnouncements(); }} />
          </div>
        </div>
      )}
    </div>
  );
}

function AddAnnouncementForm({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [form, setForm] = useState({ title: "", content: "", target: "all" });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await fetch("/api/announcements", {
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
        <label className="text-xs font-medium text-gray-600">Title *</label>
        <input required className="input-field" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
      </div>
      <div>
        <label className="text-xs font-medium text-gray-600">Content *</label>
        <textarea required rows={4} className="input-field" value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} />
      </div>
      <div>
        <label className="text-xs font-medium text-gray-600">Target Audience</label>
        <select className="input-field" value={form.target} onChange={e => setForm({ ...form, target: e.target.value })}>
          <option value="all">🌐 All</option>
          <option value="students">👨‍🎓 Students</option>
          <option value="teachers">👩‍🏫 Teachers</option>
          <option value="parents">👪 Parents</option>
        </select>
      </div>
      <div className="flex gap-3 pt-3">
        <button type="button" onClick={onClose} className="btn-secondary flex-1">Cancel</button>
        <button type="submit" disabled={saving} className="btn-primary flex-1">{saving ? "Posting..." : "Post Announcement"}</button>
      </div>
    </form>
  );
}
