"use client";
import { useState, useEffect } from "react";

interface ClassOption { id: number; name: string; section: string | null; studentCount: number }
interface StudentAttendance { id: number; fullName: string; rollNo: string; admissionNo: string; status: string | null }

export default function AttendancePage() {
  const [classes, setClasses] = useState<ClassOption[]>([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [students, setStudents] = useState<StudentAttendance[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [summary, setSummary] = useState<{ date: string; status: string; count: number }[]>([]);

  useEffect(() => {
    fetch("/api/classes").then(r => r.json()).then(d => setClasses(d.classes || []));
    fetch("/api/attendance").then(r => r.json()).then(d => setSummary(d.summary || []));
  }, []);

  useEffect(() => {
    if (!selectedClass) return;
    setLoading(true);
    setSaved(false);
    fetch(`/api/attendance?classId=${selectedClass}&date=${date}`)
      .then(r => r.json())
      .then(d => { setStudents(d.students || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, [selectedClass, date]);

  const setStatus = (studentId: number, status: string) => {
    setStudents(prev => prev.map(s => s.id === studentId ? { ...s, status } : s));
    setSaved(false);
  };

  const markAll = (status: string) => {
    setStudents(prev => prev.map(s => ({ ...s, status })));
    setSaved(false);
  };

  const saveAttendance = async () => {
    setSaving(true);
    const records = students.filter(s => s.status).map(s => ({ studentId: s.id, status: s.status }));
    await fetch("/api/attendance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ classId: parseInt(selectedClass), date, records }),
    });
    setSaving(false);
    setSaved(true);
  };

  // Chart data from summary
  const chartDays: Record<string, Record<string, number>> = {};
  for (const s of summary) {
    if (!chartDays[s.date]) chartDays[s.date] = {};
    chartDays[s.date][s.status] = s.count;
  }
  const chartEntries = Object.entries(chartDays).sort(([a], [b]) => a.localeCompare(b)).slice(-10);
  const maxChart = Math.max(...chartEntries.map(([, v]) => Object.values(v).reduce((s, c) => s + c, 0)), 1);

  const presentCount = students.filter(s => s.status === "present").length;
  const absentCount = students.filter(s => s.status === "absent").length;
  const lateCount = students.filter(s => s.status === "late").length;
  const leaveCount = students.filter(s => s.status === "leave").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">✅ Attendance Management</h1>
        <p className="text-gray-500 text-sm">Mark daily class-wise attendance</p>
      </div>

      {/* Controls */}
      <div className="card">
        <div className="flex flex-wrap gap-4 items-end">
          <div>
            <label className="text-xs font-medium text-gray-600 block mb-1">Select Class</label>
            <select value={selectedClass} onChange={e => setSelectedClass(e.target.value)} className="input-field w-48">
              <option value="">-- Select Class --</option>
              {classes.map(c => (
                <option key={c.id} value={c.id}>{c.name} {c.section} ({c.studentCount} students)</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-gray-600 block mb-1">Date</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} className="input-field w-44" />
          </div>
          {selectedClass && students.length > 0 && (
            <>
              <div className="flex gap-2">
                <button onClick={() => markAll("present")} className="px-3 py-2 bg-green-100 text-green-700 rounded-lg text-xs font-medium hover:bg-green-200">✅ Mark All Present</button>
                <button onClick={() => markAll("absent")} className="px-3 py-2 bg-red-100 text-red-700 rounded-lg text-xs font-medium hover:bg-red-200">❌ Mark All Absent</button>
              </div>
              <button onClick={saveAttendance} disabled={saving} className="btn-primary ml-auto">
                {saving ? "Saving..." : saved ? "✅ Saved!" : "💾 Save Attendance"}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Stats */}
      {selectedClass && students.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="card bg-green-50 border-green-200 text-center p-4">
            <p className="text-2xl font-bold text-green-700">{presentCount}</p>
            <p className="text-xs text-green-600">Present</p>
          </div>
          <div className="card bg-red-50 border-red-200 text-center p-4">
            <p className="text-2xl font-bold text-red-700">{absentCount}</p>
            <p className="text-xs text-red-600">Absent</p>
          </div>
          <div className="card bg-yellow-50 border-yellow-200 text-center p-4">
            <p className="text-2xl font-bold text-yellow-700">{lateCount}</p>
            <p className="text-xs text-yellow-600">Late</p>
          </div>
          <div className="card bg-blue-50 border-blue-200 text-center p-4">
            <p className="text-2xl font-bold text-blue-700">{leaveCount}</p>
            <p className="text-xs text-blue-600">Leave</p>
          </div>
        </div>
      )}

      {/* Attendance Table */}
      {selectedClass && (
        <div className="card overflow-x-auto p-0">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-gray-600">#</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Roll No</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Student Name</th>
                <th className="text-center px-4 py-3 font-medium text-gray-600">Present</th>
                <th className="text-center px-4 py-3 font-medium text-gray-600">Absent</th>
                <th className="text-center px-4 py-3 font-medium text-gray-600">Late</th>
                <th className="text-center px-4 py-3 font-medium text-gray-600">Leave</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {loading ? (
                <tr><td colSpan={7} className="text-center py-8 text-gray-400">Loading...</td></tr>
              ) : students.length === 0 ? (
                <tr><td colSpan={7} className="text-center py-8 text-gray-400">No students in this class</td></tr>
              ) : students.map((s, i) => (
                <tr key={s.id} className={`hover:bg-gray-50 ${s.status === "present" ? "bg-green-50/30" : s.status === "absent" ? "bg-red-50/30" : ""}`}>
                  <td className="px-4 py-2 text-gray-400">{i + 1}</td>
                  <td className="px-4 py-2 font-mono text-xs">{s.rollNo}</td>
                  <td className="px-4 py-2 font-medium">{s.fullName}</td>
                  {["present", "absent", "late", "leave"].map(status => (
                    <td key={status} className="text-center px-4 py-2">
                      <input
                        type="radio"
                        name={`att-${s.id}`}
                        checked={s.status === status}
                        onChange={() => setStatus(s.id, status)}
                        className="w-4 h-4 accent-green-600"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Attendance Trend Chart */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">📊 Attendance Trend (Last 10 Days)</h3>
        <div className="flex items-end gap-2 h-40">
          {chartEntries.length > 0 ? chartEntries.map(([d, vals]) => {
            const total = Object.values(vals).reduce((s, c) => s + c, 0);
            const pct = Math.round(((vals["present"] || 0) / total) * 100);
            const h = (total / maxChart) * 100;
            const day = new Date(d + "T00:00:00").toLocaleDateString("en-PK", { month: "short", day: "numeric" });
            return (
              <div key={d} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-xs font-medium text-green-700">{pct}%</span>
                <div className="w-full bg-gray-100 rounded-t relative" style={{ height: `${h}%` }}>
                  <div className="absolute bottom-0 w-full bg-green-500 rounded-t" style={{ height: `${pct}%` }} />
                </div>
                <span className="text-xs text-gray-500">{day}</span>
              </div>
            );
          }) : (
            <div className="flex-1 flex items-center justify-center text-gray-400">No data</div>
          )}
        </div>
      </div>
    </div>
  );
}
