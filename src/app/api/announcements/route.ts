import { NextRequest, NextResponse } from "next/server";
import { loadDb, saveDb, getNextId } from "@/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const target = url.searchParams.get("target");

    const db = loadDb();
    let filtered = db.announcements.filter((a: any) => a.isActive);

    if (target && target !== "all") {
      filtered = filtered.filter((a: any) => a.target === target || a.target === "all");
    }

    filtered.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return NextResponse.json({ announcements: filtered });
  } catch (err) {
    console.error("Announcements error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const db = loadDb();

    const newAnnouncement = {
      id: getNextId(db.announcements),
      title: body.title,
      content: body.content,
      target: body.target || "all",
      isActive: true,
      createdBy: body.createdBy || 1,
      createdAt: new Date().toISOString(),
    };

    db.announcements.push(newAnnouncement);
    saveDb(db);

    return NextResponse.json(newAnnouncement, { status: 201 });
  } catch (err) {
    console.error("Create announcement error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
