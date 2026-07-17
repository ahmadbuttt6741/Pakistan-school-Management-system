"use client";
import { useState, useEffect } from "react";
import type { User } from "@/app/page";

interface DashboardData {
  stats: {
    totalStudents: number;
    totalTeachers: number;
    totalClasses: number;
    attendanceRate: number;
    totalFees: number;
    collectedFees: number;
  };
  todayAttendance: { status: string; count: number }[];
  weeklyAttendance: { date: string; status: string; count: number }[];
  feeStats: { status: string; count: number; totalAmount: string; totalPaid: string }[];
  recentAnnouncements: { id: number; title: string; content: string; target: string; createdAt: string }[];
  genderStats: { gender: string; count: number }[];
}

const BOARDS = [
  "FBISE (Federal)", "BISE Lahore", "BISE Rawalpindi", "BISE Faisalabad",
  "BISE Multan", "BISE Gujranwala", "BISE Sargodha", "BISE Bahawalpur",
  "BISE DG Khan", "BISE Sahiwal", "BISE Karachi", "BISE Peshawar",
];

export default function Dashboard({ user }: { user: User }) {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/dashboard")
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="text-4xl animate-bounce mb-3">🏫</div>
          <p className="text-gray-500">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!data) return <div className="text-red-500">Failed to load dashboard</div>;

  const { stats, todayAttendance, weeklyAttendance, feeStats, recentAnnouncements, genderStats } = data;
  const maleCount = genderStats.find(g => g.gender === "male")?.count || 0;
  const femaleCount = genderStats.find(g => g.gender === "female")?.count || 0;

  // Weekly chart data
  const weekDays: Record<string, { present: number; absent: number; late: number; leave: number }> = {};
  for (const w of weeklyAttendance) {
    if (!weekDays[w.date]) weekDays[w.date] = { present: 0, absent: 0, late: 0, leave: 0 };
    const key = w.status as keyof typeof weekDays[string];
    weekDays[w.date][key] = w.count;
  }
  const weekEntries = Object.entries(weekDays).sort(([a], [b]) => a.localeCompare(b)).slice(-7);
  const maxWeekly = Math.max(...weekEntries.map(([, v]) => v.present + v.absent + v.late + v.leave), 1);

  // Today attendance pie
  const todayTotal = todayAttendance.reduce((s, a) => s + a.count, 0) || 1;
  const todayPresent = todayAttendance.find(a => a.status === "present")?.count || 0;
  const todayAbsent = todayAttendance.find(a => a.status === "absent")?.count || 0;
  const todayLate = todayAttendance.find(a => a.status === "late")?.count || 0;
  const todayLeave = todayAttendance.find(a => a.status === "leave")?.count || 0;

  const feeCollection = stats.collectedFees;
  const feePending = stats.totalFees - stats.collectedFees;
  const feePercent = stats.totalFees > 0 ? Math.round((feeCollection / stats.totalFees) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-500 text-sm">Welcome back, {user.fullName} 🇵🇰</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">{new Date().toLocaleDateString("en-PK", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-600 font-medium">Total Students</p>
              <p className="text-3xl font-bold text-blue-800 mt-1">{stats.totalStudents.toLocaleString()}</p>
              <p className="text-xs text-blue-500 mt-1">👦 {maleCount} Male · 👧 {femaleCount} Female</p>
            </div>
            <div className="w-14 h-14 bg-blue-200 rounded-xl flex items-center justify-center text-2xl">👨‍🎓</div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-600 font-medium">Total Teachers</p>
              <p className="text-3xl font-bold text-green-800 mt-1">{stats.totalTeachers}</p>
              <p className="text-xs text-green-500 mt-1">Faculty members</p>
            </div>
            <div className="w-14 h-14 bg-green-200 rounded-xl flex items-center justify-center text-2xl">👩‍🏫</div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-purple-600 font-medium">Total Classes</p>
              <p className="text-3xl font-bold text-purple-800 mt-1">{stats.totalClasses}</p>
              <p className="text-xs text-purple-500 mt-1">Active classes</p>
            </div>
            <div className="w-14 h-14 bg-purple-200 rounded-xl flex items-center justify-center text-2xl">🏛️</div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-amber-600 font-medium">Attendance Rate</p>
              <p className="text-3xl font-bold text-amber-800 mt-1">{stats.attendanceRate}%</p>
              <p className="text-xs text-amber-500 mt-1">Today&apos;s rate</p>
            </div>
            <div className="w-14 h-14 bg-amber-200 rounded-xl flex items-center justify-center text-2xl">✅</div>
          </div>
        </div>
      </div>

      {/* Fee Collection & Weekly Attendance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fee Collection */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">💰 Fee Collection (PKR)</h3>
          <div className="flex items-center gap-6">
            <div className="relative w-32 h-32">
              <svg viewBox="0 0 36 36" className="w-32 h-32 transform -rotate-90">
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#e5e7eb" strokeWidth="3" />
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#16a34a" strokeWidth="3" strokeDasharray={`${feePercent}, 100`} />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xl font-bold text-green-700">{feePercent}%</span>
              </div>
            </div>
            <div className="flex-1 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Total Fees</span>
                <span className="font-semibold">PKR {Math.round(stats.totalFees).toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-green-600">Collected</span>
                <span className="font-semibold text-green-700">PKR {Math.round(feeCollection).toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-red-600">Pending</span>
                <span className="font-semibold text-red-700">PKR {Math.round(feePending).toLocaleString()}</span>
              </div>
              <div className="flex gap-2 flex-wrap mt-2">
                {feeStats.map(fs => (
                  <span key={fs.status} className={`badge ${fs.status === "paid" ? "bg-green-100 text-green-800" : fs.status === "pending" ? "bg-red-100 text-red-800" : fs.status === "partial" ? "bg-yellow-100 text-yellow-800" : "bg-gray-100 text-gray-800"}`}>
                    {fs.status}: {fs.count}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Weekly Attendance Bar Chart */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">📊 Weekly Attendance</h3>
          <div className="flex items-end gap-2 h-40">
            {weekEntries.length > 0 ? weekEntries.map(([date, vals]) => {
              const total = vals.present + vals.absent + vals.late + vals.leave;
              const pHeight = (vals.present / maxWeekly) * 100;
              const aHeight = (vals.absent / maxWeekly) * 100;
              const day = new Date(date + "T00:00:00").toLocaleDateString("en-PK", { weekday: "short" });
              return (
                <div key={date} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex flex-col items-center" style={{ height: "120px" }}>
                    <div className="w-full flex flex-col justify-end h-full gap-0.5">
                      <div className="bg-green-500 rounded-t w-full" style={{ height: `${pHeight}%` }} title={`Present: ${vals.present}`} />
                      <div className="bg-red-400 w-full" style={{ height: `${aHeight}%` }} title={`Absent: ${vals.absent}`} />
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">{day}</span>
                  <span className="text-xs font-medium">{total}</span>
                </div>
              );
            }) : (
              <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">No attendance data yet</div>
            )}
          </div>
          <div className="flex gap-4 mt-3 justify-center">
            <span className="flex items-center gap-1 text-xs"><span className="w-3 h-3 bg-green-500 rounded" /> Present</span>
            <span className="flex items-center gap-1 text-xs"><span className="w-3 h-3 bg-red-400 rounded" /> Absent</span>
          </div>
        </div>
      </div>

      {/* Today's Attendance Pie + Announcements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Attendance Pie */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">📈 Today&apos;s Attendance</h3>
          {todayTotal > 1 ? (
            <div className="flex items-center gap-6">
              <div className="relative w-32 h-32">
                <svg viewBox="0 0 36 36" className="w-32 h-32 transform -rotate-90">
                  <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#e5e7eb" strokeWidth="3" />
                  <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#22c55e" strokeWidth="3" strokeDasharray={`${Math.round((todayPresent / todayTotal) * 100)}, 100`} />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-bold">{Math.round((todayPresent / todayTotal) * 100)}%</span>
                </div>
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-green-500" /><span className="text-sm">Present: {todayPresent}</span></div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-red-500" /><span className="text-sm">Absent: {todayAbsent}</span></div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-yellow-500" /><span className="text-sm">Late: {todayLate}</span></div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-500" /><span className="text-sm">Leave: {todayLeave}</span></div>
                <p className="text-xs text-gray-500 mt-2">Total marked: {todayTotal}</p>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-400">
              <p className="text-3xl mb-2">📋</p>
              <p>No attendance marked today yet</p>
            </div>
          )}
        </div>

        {/* Recent Announcements */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">📢 Recent Announcements</h3>
          <div className="space-y-3 max-h-60 overflow-y-auto">
            {recentAnnouncements.map(a => (
              <div key={a.id} className="p-3 bg-gray-50 rounded-lg border-l-4 border-green-500">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-medium text-sm">{a.title}</h4>
                  <span className="badge bg-green-100 text-green-800">{a.target}</span>
                </div>
                <p className="text-xs text-gray-600 line-clamp-2">{a.content}</p>
                <p className="text-xs text-gray-400 mt-1">{new Date(a.createdAt).toLocaleDateString("en-PK")}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">⚡ Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {[
            { icon: "👨‍🎓", label: "Add Student", color: "bg-blue-50 hover:bg-blue-100 text-blue-700" },
            { icon: "✅", label: "Mark Attendance", color: "bg-green-50 hover:bg-green-100 text-green-700" },
            { icon: "💰", label: "Collect Fee", color: "bg-amber-50 hover:bg-amber-100 text-amber-700" },
            { icon: "📝", label: "Add Exam", color: "bg-purple-50 hover:bg-purple-100 text-purple-700" },
            { icon: "📢", label: "Announcement", color: "bg-red-50 hover:bg-red-100 text-red-700" },
            { icon: "📊", label: "Reports", color: "bg-cyan-50 hover:bg-cyan-100 text-cyan-700" },
          ].map(action => (
            <button key={action.label} className={`${action.color} p-4 rounded-xl text-center transition-colors border border-transparent hover:border-gray-200`}>
              <div className="text-2xl mb-1">{action.icon}</div>
              <div className="text-xs font-medium">{action.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Pakistan Educational Boards */}
      <div className="card bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">🇵🇰 Pakistan Educational Boards</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {BOARDS.map(board => (
            <div key={board} className="flex items-center gap-2 p-2 bg-white rounded-lg text-sm border border-green-100">
              <span className="text-green-600">🏛️</span>
              <span className="text-gray-700 font-medium">{board}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
