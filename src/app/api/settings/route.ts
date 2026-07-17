import { NextRequest, NextResponse } from "next/server";
import { loadDb, saveDb, getNextId } from "@/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = loadDb();
    const settingsMap: Record<string, string> = {};
    db.settings.forEach((s: any) => {
      settingsMap[s.key] = s.value || "";
    });
    return NextResponse.json({ settings: settingsMap });
  } catch (err) {
    console.error("Settings error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const db = loadDb();

    for (const [key, value] of Object.entries(body)) {
      const existing = db.settings.find((s: any) => s.key === key);
      if (existing) {
        existing.value = value as string;
        existing.updatedAt = new Date().toISOString();
      } else {
        db.settings.push({
          id: getNextId(db.settings),
          key,
          value: value as string,
          updatedAt: new Date().toISOString(),
        });
      }
    }

    saveDb(db);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Update settings error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
