import { NextRequest, NextResponse } from "next/server";
import { loadDb, saveDb, getNextId } from "@/db";
import { v4 as uuidv4 } from "uuid";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = loadDb();
    const sorted = [...db.apiKeys].sort((a: any, b: any) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    return NextResponse.json({ apiKeys: sorted });
  } catch (err) {
    console.error("API Keys error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const db = loadDb();

    const permission = body.permission || "read";
    const prefix = permission === "admin" ? "pk_admin_" : permission === "write" ? "pk_write_" : "pk_read_";
    const keyValue = prefix + uuidv4().replace(/-/g, "");

    const expiresAt = body.expiresInDays
      ? new Date(Date.now() + body.expiresInDays * 24 * 60 * 60 * 1000).toISOString()
      : null;

    const newKey = {
      id: getNextId(db.apiKeys),
      keyValue,
      name: body.name,
      permission,
      isActive: true,
      expiresAt,
      createdBy: body.createdBy || 1,
      createdAt: new Date().toISOString(),
    };

    db.apiKeys.push(newKey);
    saveDb(db);

    return NextResponse.json(newKey, { status: 201 });
  } catch (err) {
    console.error("Create API key error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const id = url.searchParams.get("id");
    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

    const db = loadDb();
    const key = db.apiKeys.find((k: any) => k.id === parseInt(id));
    if (key) {
      key.isActive = false;
      saveDb(db);
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Revoke API key error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
