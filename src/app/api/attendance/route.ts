import { NextRequest, NextResponse } from "next/server";
import { loadDb, saveDb, getNextId } from "@/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const classId = url.searchParams.get("classId");
    const date = url.searchParams.get("date") || new Date().toISOString().split("T")[0];

    const db = loadDb();

    if (!classId) {
      // Return attendance summary
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      
      const recentAttendance = db.attendance.filter((a: any) => new Date(a.date) >= thirtyDaysAgo);
      
      const summaryMap: Record<string, Record<string, number>> = {};
      recentAttendance.forEach((a: any) => {
        if (!summaryMap[a.date]) summaryMap[a.date] = {};
        summaryMap[a.date][a.status] = (summaryMap[a.date][a.status] || 0) + 1;
      });
      
      const summary = Object.entries(summaryMap)
        .flatMap(([date, statuses]) =>
          Object.entries(statuses).map(([status, count]) => ({ date, status, count }))
        )
        .sort((a, b) => b.date.localeCompare(a.date));

      return NextResponse.json({ summary });
    }

    // Get students in class with their attendance for the date
    const classStudents = db.students
      .filter((s: any) => s.classId === parseInt(classId) && s.isActive)
      .map((s: any) => ({
        id: s.id,
        fullName: s.fullName,
        rollNo: s.rollNo,
        admissionNo: s.admissionNo,
      }))
      .sort((a: any, b: any) => (a.rollNo || "").localeCompare(b.rollNo || ""));

    const existingAttendance = db.attendance.filter(
      (a: any) => a.classId === parseInt(classId) && a.date === date
    );

    const attendanceMap = new Map<number, string>();
    existingAttendance.forEach((a: any) => {
      attendanceMap.set(a.studentId, a.status);
    });

    const studentsWithAttendance = classStudents.map((s: any) => ({
      ...s,
      status: attendanceMap.get(s.id) || null,
    }));

    return NextResponse.json({ students: studentsWithAttendance, date, classId: parseInt(classId) });
  } catch (err) {
    console.error("Attendance error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { classId, date, records } = await req.json();
    const db = loadDb();

    // Remove existing attendance for this class+date
    db.attendance = db.attendance.filter(
      (a: any) => !(a.classId === classId && a.date === date)
    );

    // Add new records
    if (records && records.length > 0) {
      records.forEach((r: { studentId: number; status: string }) => {
        db.attendance.push({
          id: getNextId(db.attendance),
          studentId: r.studentId,
          classId,
          date,
          status: r.status,
          createdAt: new Date().toISOString(),
        });
      });
    }

    saveDb(db);
    return NextResponse.json({ success: true, count: records?.length || 0 });
  } catch (err) {
    console.error("Save attendance error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
