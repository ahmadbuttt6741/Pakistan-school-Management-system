import { NextRequest, NextResponse } from "next/server";
import { loadDb } from "@/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const examId = url.searchParams.get("examId");

    const db = loadDb();

    if (examId) {
      const exam = db.exams.find((e: any) => e.id === parseInt(examId));
      if (!exam) {
        return NextResponse.json({ error: "Exam not found" }, { status: 404 });
      }

      const cls = db.classes.find((c: any) => c.id === exam.classId);
      const subject = db.subjects.find((s: any) => s.id === exam.subjectId);

      const examWithInfo = {
        ...exam,
        className: cls?.name || null,
        classSection: cls?.section || null,
        subjectName: subject?.name || null,
      };

      const results = db.examResults
        .filter((r: any) => r.examId === parseInt(examId))
        .map((r: any) => {
          const student = db.students.find((s: any) => s.id === r.studentId);
          return {
            ...r,
            studentName: student?.fullName || null,
            admissionNo: student?.admissionNo || null,
          };
        })
        .sort((a: any, b: any) => (a.rank || 999) - (b.rank || 999));

      return NextResponse.json({ exam: examWithInfo, results });
    }

    const examsWithInfo = db.exams.map((e: any) => {
      const cls = db.classes.find((c: any) => c.id === e.classId);
      const subject = db.subjects.find((s: any) => s.id === e.subjectId);
      const resultCount = db.examResults.filter((r: any) => r.examId === e.id).length;
      return {
        ...e,
        className: cls?.name || null,
        classSection: cls?.section || null,
        subjectName: subject?.name || null,
        resultCount,
      };
    });

    examsWithInfo.sort((a: any, b: any) => (b.examDate || "").localeCompare(a.examDate || ""));

    return NextResponse.json({ exams: examsWithInfo });
  } catch (err) {
    console.error("Exams error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
