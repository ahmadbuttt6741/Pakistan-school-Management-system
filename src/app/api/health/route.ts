import { NextResponse } from "next/server";
import { loadDb } from "@/db";

export async function GET() {
  try {
    const db = loadDb();
    return NextResponse.json({ 
      status: "ok", 
      students: db.students.length,
      teachers: db.teachers.length 
    });
  } catch (error) {
    return NextResponse.json({ status: "error", message: String(error) }, { status: 500 });
  }
}
