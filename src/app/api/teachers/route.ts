import { NextRequest, NextResponse } from "next/server";
import { loadDb, saveDb, getNextId } from "@/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const page = parseInt(url.searchParams.get("page") || "1");
    const limit = parseInt(url.searchParams.get("limit") || "20");
    const search = url.searchParams.get("search") || "";

    const db = loadDb();
    let filtered = db.teachers.filter((t: any) => t.isActive);

    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter((t: any) =>
        t.fullName?.toLowerCase().includes(searchLower) ||
        t.employeeId?.toLowerCase().includes(searchLower)
      );
    }

    filtered.sort((a: any, b: any) => b.id - a.id);

    const total = filtered.length;
    const offset = (page - 1) * limit;
    const paged = filtered.slice(offset, offset + limit);

    const genderMap: Record<string, number> = {};
    db.teachers.filter((t: any) => t.isActive).forEach((t: any) => {
      genderMap[t.gender] = (genderMap[t.gender] || 0) + 1;
    });
    const genderStats = Object.entries(genderMap).map(([gender, count]) => ({ gender, count }));

    return NextResponse.json({
      teachers: paged,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      genderStats,
    });
  } catch (err) {
    console.error("Teachers error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const db = loadDb();

    const newTeacher = {
      id: getNextId(db.teachers),
      employeeId: body.employeeId,
      fullName: body.fullName,
      fatherName: body.fatherName,
      gender: body.gender,
      cnic: body.cnic,
      dateOfBirth: body.dateOfBirth,
      phone: body.phone,
      email: body.email,
      address: body.address,
      city: body.city || "Islamabad",
      qualification: body.qualification,
      specialization: body.specialization,
      salary: body.salary ? parseFloat(body.salary) : 50000,
      joiningDate: body.joiningDate || new Date().toISOString().split("T")[0],
      isActive: true,
      createdAt: new Date().toISOString(),
    };

    db.teachers.push(newTeacher);
    saveDb(db);

    return NextResponse.json(newTeacher, { status: 201 });
  } catch (err) {
    console.error("Create teacher error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
