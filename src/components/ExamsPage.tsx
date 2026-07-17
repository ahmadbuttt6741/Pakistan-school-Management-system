"use client";
import { useState, useEffect } from "react";

interface Exam {
  id: number;
  name: string;
  examType: string;
  className: string | null;
  classSection: string | null;
  subjectName: string | null;
  examDate: string | null;
  totalMarks: number | null;
  status: string;
  resultCount: number;
}

interface ExamResult {
  id: number;
  studentId: number;
  studentName: string | null;
  admissionNo: string | null;
  obtainedMarks: string | null;
  grade: string | null;
  rank: number | null;
}

export default function ExamsPage() {
  const [exams, setExams] = useState<Exam[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedExam, setSelectedExam] = useState<number | null>(null);
  const [examDetail, setExamDetail] = useState<{ exam: Exam; results: ExamResult[] } | null>(null);

  useEffect(() => {
    fetch("/api/exams").then(r => r.json()).then(d => { setExams(d.exams || []); setLoading(false); });
  }, []);

  const viewResults = async (examId: number) => {
    setSelectedExam(examId);
    const res = await fetch(`/api/exams?examId=${examId}`);
    const data = await res.json();
    setExamDetail(data);
  };

  const typeColor = (t: string) => {
    const colors: Record<string, string> = {
      monthly: "bg-blue-100 text-blue-800", mid_term: "bg-purple-100 text-purple-800",
      final: "bg-red-100 text-red-800", quiz: "bg-yellow-100 text-yellow-800",
      assignment: "bg-green-100 text-green-800",
    };
    return colors[t] || "bg-gray-100 text-gray-800";
  };

  const gradeColor = (g: string | null) => {
    if (!g) return "";
    const colors: Record<string, string> = {
      "A+": "text-green-700 font-bold", "A": "text-green-600 font-bold",
      "B": "text-blue-600 font-semibold", "C": "text-yellow-600",
      "D": "text-orange-600", "F": "text-red-600 font-bold",
    };
    return colors[g] || "";
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">📝 Examinations</h1>
        <p className="text-gray-500 text-sm">BISE-compatible grading system</p>
      </div>

      {/* Grading Scale */}
      <div className="card bg-green-50 border-green-200">
        <h3 className="text-sm font-semibold text-green-800 mb-2">🇵🇰 BISE Grading Scale</h3>
        <div className="flex gap-3 flex-wrap">
          {[
            { grade: "A+", range: "90-100%", color: "bg-green-200 text-green-800" },
            { grade: "A", range: "80-89%", color: "bg-green-100 text-green-700" },
            { grade: "B", range: "70-79%", color: "bg-blue-100 text-blue-700" },
            { grade: "C", range: "60-69%", color: "bg-yellow-100 text-yellow-700" },
            { grade: "D", range: "50-59%", color: "bg-orange-100 text-orange-700" },
            { grade: "F", range: "Below 50%", color: "bg-red-100 text-red-700" },
          ].map(g => (
            <span key={g.grade} className={`badge ${g.color}`}>{g.grade}: {g.range}</span>
          ))}
        </div>
      </div>

      {/* Exam Types */}
      <div className="flex gap-2 flex-wrap">
        {["Monthly", "Mid-Term", "Final", "Quiz", "Assignment"].map(t => (
          <span key={t} className="badge bg-gray-100 text-gray-700">{t}</span>
        ))}
      </div>

      {/* Exams Table */}
      <div className="card overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Exam Name</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Type</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Class</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Subject</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Date</th>
              <th className="text-center px-4 py-3 font-medium text-gray-600">Marks</th>
              <th className="text-center px-4 py-3 font-medium text-gray-600">Status</th>
              <th className="text-center px-4 py-3 font-medium text-gray-600">Results</th>
              <th className="text-center px-4 py-3 font-medium text-gray-600">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {loading ? (
              <tr><td colSpan={9} className="text-center py-8 text-gray-400">Loading...</td></tr>
            ) : exams.map(e => (
              <tr key={e.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{e.name}</td>
                <td className="px-4 py-3"><span className={`badge ${typeColor(e.examType)}`}>{e.examType.replace("_", " ")}</span></td>
                <td className="px-4 py-3">{e.className} {e.classSection}</td>
                <td className="px-4 py-3 text-gray-600">{e.subjectName}</td>
                <td className="px-4 py-3 text-gray-600">{e.examDate}</td>
                <td className="px-4 py-3 text-center font-medium">{e.totalMarks}</td>
                <td className="px-4 py-3 text-center">
                  <span className={`badge ${e.status === "published" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-600"}`}>
                    {e.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">{e.resultCount}</td>
                <td className="px-4 py-3 text-center">
                  <button onClick={() => viewResults(e.id)} className="text-blue-600 hover:text-blue-800 text-xs font-medium">View Results</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Result Card Modal */}
      {examDetail && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => { setExamDetail(null); setSelectedExam(null); }}>
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[80vh] overflow-y-auto p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold">📋 Result Card</h2>
                <p className="text-sm text-gray-500">{examDetail.exam.name}</p>
              </div>
              <button onClick={() => { setExamDetail(null); setSelectedExam(null); }} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
            </div>
            <div className="flex gap-4 mb-4 flex-wrap">
              <span className="badge bg-blue-100 text-blue-800">{examDetail.exam.className} {examDetail.exam.classSection}</span>
              <span className="badge bg-purple-100 text-purple-800">{examDetail.exam.subjectName}</span>
              <span className="badge bg-gray-100">Total: {examDetail.exam.totalMarks} marks</span>
            </div>
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-center px-3 py-2 font-medium text-gray-600">Rank</th>
                  <th className="text-left px-3 py-2 font-medium text-gray-600">Student</th>
                  <th className="text-left px-3 py-2 font-medium text-gray-600">Adm No</th>
                  <th className="text-center px-3 py-2 font-medium text-gray-600">Marks</th>
                  <th className="text-center px-3 py-2 font-medium text-gray-600">Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {examDetail.results.map(r => (
                  <tr key={r.id} className="hover:bg-gray-50">
                    <td className="px-3 py-2 text-center">
                      {r.rank === 1 ? "🥇" : r.rank === 2 ? "🥈" : r.rank === 3 ? "🥉" : r.rank}
                    </td>
                    <td className="px-3 py-2 font-medium">{r.studentName}</td>
                    <td className="px-3 py-2 font-mono text-xs text-gray-600">{r.admissionNo}</td>
                    <td className="px-3 py-2 text-center font-medium">{r.obtainedMarks}/{examDetail.exam.totalMarks}</td>
                    <td className={`px-3 py-2 text-center ${gradeColor(r.grade)}`}>{r.grade}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
