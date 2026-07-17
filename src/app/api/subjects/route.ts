import { NextResponse } from "next/server";
import { loadDb } from "@/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = loadDb();

    const subjectsWithInfo = db.subjects
      .filter((s: any) => s.isActive)
      .map((s: any) => {
        const cls = db.classes.find((c: any) => c.id === s.classId);
        const teacher = db.teachers.find((t: any) => t.id === s.teacherId);
        return {
          ...s,
          className: cls?.name || null,
          teacherName: teacher?.fullName || null,
        };
      })
      .sort((a: any, b: any) => a.name.localeCompare(b.name));

    return NextResponse.json({ subjects: subjectsWithInfo });
  } catch (err) {
    console.error("Subjects error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
