import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export async function GET() {
  try {
    const db = await getDb();
    const items = await db.collection("items").find({}).sort({ createdAt: -1 }).toArray();
    return NextResponse.json({ items });
  } catch (error) {
    console.error("GET /api/items error", error);
    return NextResponse.json({ error: "Failed to fetch items" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { text } = body ?? {};
    if (!text || typeof text !== "string") {
      return NextResponse.json({ error: "'text' is required" }, { status: 400 });
    }

    const db = await getDb();
    const doc = { text, createdAt: new Date() };
    const result = await db.collection("items").insertOne(doc);

    return NextResponse.json({ _id: result.insertedId, ...doc }, { status: 201 });
  } catch (error) {
    console.error("POST /api/items error", error);
    return NextResponse.json({ error: "Failed to create item" }, { status: 500 });
  }
}
