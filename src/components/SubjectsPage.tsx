"use client";
import { useState, useEffect } from "react";

interface Subject {
  id: number;
  name: string;
  urduName: string | null;
  code: string | null;
  totalMarks: number | null;
  passingMarks: number | null;
  className: string | null;
  teacherName: string | null;
  isActive: boolean;
}

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/subjects").then(r => r.json()).then(d => { setSubjects(d.subjects || []); setLoading(false); });
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">📚 Subjects</h1>
        <p className="text-gray-500 text-sm">Pakistan standard curriculum subjects - FBISE & Cambridge compatible</p>
      </div>

      {/* Curriculum Info */}
      <div className="card bg-green-50 border-green-200">
        <h3 className="text-sm font-semibold text-green-800 mb-2">🇵🇰 Pakistan National Curriculum</h3>
        <p className="text-xs text-green-700">All subjects follow the Federal Board of Intermediate and Secondary Education (FBISE) guidelines and are compatible with Cambridge Assessment standards.</p>
      </div>

      {/* Subject Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? (
          <div className="col-span-3 text-center py-8 text-gray-400">Loading...</div>
        ) : subjects.map(s => (
          <div key={s.id} className="card hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-gray-800">{s.name}</h3>
                {s.urduName && <p className="text-lg text-green-700 font-semibold" dir="rtl">{s.urduName}</p>}
              </div>
              <span className="badge bg-gray-100 text-gray-600 font-mono">{s.code}</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Total Marks</span>
                <span className="font-medium">{s.totalMarks}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Passing Marks</span>
                <span className="font-medium text-red-600">{s.passingMarks}</span>
              </div>
              {s.className && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Class</span>
                  <span className="font-medium">{s.className}</span>
                </div>
              )}
              {s.teacherName && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Teacher</span>
                  <span className="font-medium text-blue-700">{s.teacherName}</span>
                </div>
              )}
            </div>
            <div className="mt-3 pt-3 border-t">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-500 rounded-full h-2"
                  style={{ width: `${((s.passingMarks || 33) / (s.totalMarks || 100)) * 100}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">Passing threshold: {s.passingMarks}/{s.totalMarks} ({Math.round(((s.passingMarks || 33) / (s.totalMarks || 100)) * 100)}%)</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
