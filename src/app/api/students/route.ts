import { NextRequest, NextResponse } from "next/server";
import { loadDb, saveDb, getNextId } from "@/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const page = parseInt(url.searchParams.get("page") || "1");
    const limit = parseInt(url.searchParams.get("limit") || "20");
    const search = url.searchParams.get("search") || "";
    const classId = url.searchParams.get("classId");

    const db = loadDb();
    let filtered = db.students.filter((s: any) => s.isActive);

    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter((s: any) =>
        s.fullName?.toLowerCase().includes(searchLower) ||
        s.admissionNo?.toLowerCase().includes(searchLower) ||
        s.fatherName?.toLowerCase().includes(searchLower)
      );
    }

    if (classId) {
      filtered = filtered.filter((s: any) => s.classId === parseInt(classId));
    }

    // Add class info
    const studentsWithClass = filtered.map((s: any) => {
      const cls = db.classes.find((c: any) => c.id === s.classId);
      return {
        ...s,
        className: cls?.name || null,
        classSection: cls?.section || null,
      };
    });

    // Sort by ID descending
    studentsWithClass.sort((a: any, b: any) => b.id - a.id);

    const total = studentsWithClass.length;
    const offset = (page - 1) * limit;
    const paged = studentsWithClass.slice(offset, offset + limit);

    // Gender stats
    const genderMap: Record<string, number> = {};
    db.students.filter((s: any) => s.isActive).forEach((s: any) => {
      genderMap[s.gender] = (genderMap[s.gender] || 0) + 1;
    });
    const genderStats = Object.entries(genderMap).map(([gender, count]) => ({ gender, count }));

    return NextResponse.json({
      students: paged,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      genderStats,
    });
  } catch (err) {
    console.error("Students error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const db = loadDb();

    const newStudent = {
      id: getNextId(db.students),
      admissionNo: body.admissionNo,
      rollNo: body.rollNo,
      fullName: body.fullName,
      fatherName: body.fatherName,
      motherName: body.motherName,
      gender: body.gender,
      dateOfBirth: body.dateOfBirth,
      bformNo: body.bformNo,
      cnic: body.cnic,
      religion: body.religion || "Islam",
      bloodGroup: body.bloodGroup,
      address: body.address,
      city: body.city || "Islamabad",
      phone: body.phone,
      emergencyContact: body.emergencyContact,
      classId: body.classId ? parseInt(body.classId) : null,
      admissionDate: body.admissionDate || new Date().toISOString().split("T")[0],
      isActive: true,
      createdAt: new Date().toISOString(),
    };

    db.students.push(newStudent);
    saveDb(db);

    return NextResponse.json(newStudent, { status: 201 });
  } catch (err) {
    console.error("Create student error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
