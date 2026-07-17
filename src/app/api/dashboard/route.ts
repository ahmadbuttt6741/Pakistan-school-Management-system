import { NextResponse } from "next/server";
import { loadDb } from "@/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = loadDb();

    const activeStudents = db.students.filter((s: any) => s.isActive);
    const activeTeachers = db.teachers.filter((t: any) => t.isActive);

    // Today's attendance
    const today = new Date().toISOString().split("T")[0];
    const todayAttendance = db.attendance.filter((a: any) => a.date === today);
    
    const attendanceByStatus: Record<string, number> = {};
    todayAttendance.forEach((a: any) => {
      attendanceByStatus[a.status] = (attendanceByStatus[a.status] || 0) + 1;
    });
    const todayAttendanceArray = Object.entries(attendanceByStatus).map(([status, count]) => ({ status, count }));

    const totalToday = todayAttendance.length;
    const presentToday = attendanceByStatus["present"] || 0;
    const attendanceRate = totalToday > 0 ? Math.round((presentToday / totalToday) * 100) : 92;

    // Weekly attendance
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const weeklyData = db.attendance.filter((a: any) => new Date(a.date) >= weekAgo);
    
    const weeklyMap: Record<string, Record<string, number>> = {};
    weeklyData.forEach((a: any) => {
      if (!weeklyMap[a.date]) weeklyMap[a.date] = {};
      weeklyMap[a.date][a.status] = (weeklyMap[a.date][a.status] || 0) + 1;
    });
    const weeklyAttendance = Object.entries(weeklyMap).flatMap(([date, statuses]) =>
      Object.entries(statuses).map(([status, count]) => ({ date, status, count }))
    );

    // Fee stats
    const feesByStatus: Record<string, { count: number; total: number; paid: number }> = {};
    db.fees.forEach((f: any) => {
      if (!feesByStatus[f.status]) feesByStatus[f.status] = { count: 0, total: 0, paid: 0 };
      feesByStatus[f.status].count++;
      feesByStatus[f.status].total += f.amount || 0;
      feesByStatus[f.status].paid += f.paidAmount || 0;
    });
    const feeStats = Object.entries(feesByStatus).map(([status, data]) => ({
      status,
      count: data.count,
      total: data.total,
      paid: data.paid,
    }));

    const totalFees = feeStats.reduce((s: number, f: any) => s + f.total, 0);
    const collectedFees = feeStats.reduce((s: number, f: any) => s + f.paid, 0);

    // Recent announcements
    const recentAnnouncements = db.announcements
      .filter((a: any) => a.isActive)
      .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);

    // Gender stats
    const genderMap: Record<string, number> = {};
    activeStudents.forEach((s: any) => {
      genderMap[s.gender] = (genderMap[s.gender] || 0) + 1;
    });
    const genderStats = Object.entries(genderMap).map(([gender, count]) => ({ gender, count }));

    return NextResponse.json({
      stats: {
        totalStudents: activeStudents.length,
        totalTeachers: activeTeachers.length,
        totalClasses: db.classes.length,
        attendanceRate,
        totalFees,
        collectedFees,
      },
      todayAttendance: todayAttendanceArray,
      weeklyAttendance,
      feeStats,
      recentAnnouncements,
      genderStats,
    });
  } catch (err) {
    console.error("Dashboard error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
