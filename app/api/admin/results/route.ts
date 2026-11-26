import { NextResponse } from "next/server";
import {
  deleteCandidateResult,
  listCandidateResults,
  upsertCandidateResult,
} from "@/lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const noticeSlug = searchParams.get("notice") || undefined;
    const q = searchParams.get("q") || undefined;
    const results = await listCandidateResults({ noticeSlug, q });
    return NextResponse.json({ success: true, results });
  } catch (err) {
    console.error("GET /api/admin/results error:", err);
    return NextResponse.json(
      { success: false, message: "Failed to load results." },
      { status: 500 }
    );
  }
}

interface ResultPayload {
  id?: number;
  notice_slug?: string;
  roll_no?: string;
  name?: string;
  father_name?: string;
  category?: string;
  dob?: string;
  post?: string;
  division?: string;
  status?: string;
  updated_date?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ResultPayload | { rows: ResultPayload[] };

    if ("rows" in body && Array.isArray(body.rows)) {
      const saved = [];
      for (const row of body.rows) {
        if (!row.notice_slug?.trim() || !row.roll_no?.trim() || !row.name?.trim() || !row.status?.trim()) {
          continue;
        }
        const rec = await upsertCandidateResult({
          notice_slug: row.notice_slug,
          roll_no: row.roll_no,
          name: row.name,
          father_name: row.father_name,
          category: row.category,
          dob: row.dob,
          post: row.post,
          division: row.division,
          status: row.status,
          updated_date: row.updated_date || new Date().toLocaleDateString("en-GB").replace(/\//g, "-"),
        });
        saved.push(rec);
      }
      return NextResponse.json({ success: true, count: saved.length, results: saved });
    }

    const single = body as ResultPayload;
    if (
      !single.notice_slug?.trim() ||
      !single.roll_no?.trim() ||
      !single.name?.trim() ||
      !single.status?.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Notice, Roll No., Candidate Name, and Status are required.",
        },
        { status: 400 }
      );
    }

    const result = await upsertCandidateResult({
      id: single.id,
      notice_slug: single.notice_slug,
      roll_no: single.roll_no,
      name: single.name,
      father_name: single.father_name,
      category: single.category,
      dob: single.dob,
      post: single.post,
      division: single.division,
      status: single.status,
      updated_date:
        single.updated_date?.trim() ||
        new Date().toLocaleDateString("en-GB").replace(/\//g, "-"),
    });

    return NextResponse.json({ success: true, result });
  } catch (err) {
    console.error("POST /api/admin/results error:", err);
    return NextResponse.json(
      {
        success: false,
        message: err instanceof Error ? err.message : "Failed to save result.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get("id"));
    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json(
        { success: false, message: "Valid result id is required." },
        { status: 400 }
      );
    }
    const deleted = await deleteCandidateResult(id);
    if (!deleted) {
      return NextResponse.json(
        { success: false, message: "Result record not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("DELETE /api/admin/results error:", err);
    return NextResponse.json(
      { success: false, message: "Failed to delete result." },
      { status: 500 }
    );
  }
}
