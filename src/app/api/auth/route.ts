import { NextRequest, NextResponse } from "next/server";
import { loadDb } from "@/db";

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json();
    const db = loadDb();
    const user = db.users.find((u: any) => u.username === username);
    
    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }
    if (user.password !== password) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }
    return NextResponse.json({
      id: user.id,
      username: user.username,
      role: user.role,
      fullName: user.fullName,
    });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
