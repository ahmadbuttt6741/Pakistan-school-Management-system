import { NextRequest, NextResponse } from "next/server";
import { loadDb, saveDb, getNextId } from "@/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const page = parseInt(url.searchParams.get("page") || "1");
    const limit = parseInt(url.searchParams.get("limit") || "20");
    const status = url.searchParams.get("status");

    const db = loadDb();
    let filtered = [...db.fees];

    if (status) {
      filtered = filtered.filter((f: any) => f.status === status);
    }

    // Add student info
    const feesWithStudent = filtered.map((f: any) => {
      const student = db.students.find((s: any) => s.id === f.studentId);
      return {
        ...f,
        studentName: student?.fullName || null,
        studentAdmissionNo: student?.admissionNo || null,
      };
    });

    feesWithStudent.sort((a: any, b: any) => b.id - a.id);

    const total = feesWithStudent.length;
    const offset = (page - 1) * limit;
    const paged = feesWithStudent.slice(offset, offset + limit);

    // Status stats
    const statusMap: Record<string, { count: number; totalAmount: number; totalPaid: number }> = {};
    db.fees.forEach((f: any) => {
      if (!statusMap[f.status]) statusMap[f.status] = { count: 0, totalAmount: 0, totalPaid: 0 };
      statusMap[f.status].count++;
      statusMap[f.status].totalAmount += f.amount || 0;
      statusMap[f.status].totalPaid += f.paidAmount || 0;
    });
    const statusStats = Object.entries(statusMap).map(([status, data]) => ({
      status,
      count: data.count,
      totalAmount: data.totalAmount,
      totalPaid: data.totalPaid,
    }));

    return NextResponse.json({
      fees: paged,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      statusStats,
    });
  } catch (err) {
    console.error("Fees error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const db = loadDb();

    const receiptNo = `RCP-${String(db.fees.length + 1).padStart(6, "0")}`;

    const newFee = {
      id: getNextId(db.fees),
      studentId: body.studentId,
      receiptNo,
      month: body.month,
      year: body.year || 2025,
      amount: parseFloat(body.amount),
      discount: body.discount ? parseFloat(body.discount) : 0,
      fine: body.fine ? parseFloat(body.fine) : 0,
      paidAmount: body.paidAmount ? parseFloat(body.paidAmount) : 0,
      status: body.status || "pending",
      paymentMethod: body.paymentMethod,
      paymentDate: body.paymentDate,
      remarks: body.remarks,
      createdAt: new Date().toISOString(),
    };

    db.fees.push(newFee);
    saveDb(db);

    return NextResponse.json(newFee, { status: 201 });
  } catch (err) {
    console.error("Create fee error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
