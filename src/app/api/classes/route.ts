import { NextResponse } from "next/server";
import { loadDb } from "@/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = loadDb();
    
    const classesWithInfo = db.classes.map((c: any) => {
      const teacher = db.teachers.find((t: any) => t.id === c.teacherId);
      const studentCount = db.students.filter((s: any) => s.classId === c.id && s.isActive).length;
      return {
        ...c,
        teacherName: teacher?.fullName || null,
        studentCount,
      };
    });

    classesWithInfo.sort((a: any, b: any) => {
      if (a.name !== b.name) return a.name.localeCompare(b.name);
      return (a.section || "").localeCompare(b.section || "");
    });

    return NextResponse.json({ classes: classesWithInfo });
  } catch (err) {
    console.error("Classes error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
