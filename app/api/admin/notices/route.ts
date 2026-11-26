import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { deleteNotice, getAllNotices, upsertNotice } from "@/lib/db";

export async function GET() {
  try {
    const notices = await getAllNotices();
    return NextResponse.json({ success: true, notices });
  } catch (err) {
    console.error("GET /api/admin/notices error:", err);
    return NextResponse.json(
      { success: false, message: "Failed to load notices." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      id?: number;
      slug?: string;
      notice_date?: string;
      headline?: string;
      card_title?: string;
      card_desc?: string;
      summary?: string;
      status_path?: string;
      is_published?: boolean;
      sort_order?: number;
    };

    if (!body.slug?.trim() || !body.notice_date?.trim() || !body.headline?.trim() || !body.card_title?.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Slug, Notice Date, Headline, and Card Title are required.",
        },
        { status: 400 }
      );
    }

    const notice = await upsertNotice({
      id: body.id,
      slug: body.slug,
      notice_date: body.notice_date,
      headline: body.headline,
      card_title: body.card_title,
      card_desc: body.card_desc,
      summary: body.summary,
      status_path: body.status_path,
      is_published: body.is_published,
      sort_order: body.sort_order,
    });

    revalidatePath("/ministry/results.html");
    return NextResponse.json({ success: true, notice });
  } catch (err) {
    console.error("POST /api/admin/notices error:", err);
    return NextResponse.json(
      {
        success: false,
        message: err instanceof Error ? err.message : "Failed to save notice.",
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
        { success: false, message: "Valid notice id is required." },
        { status: 400 }
      );
    }
    const deleted = await deleteNotice(id);
    if (!deleted) {
      return NextResponse.json(
        { success: false, message: "Notice not found." },
        { status: 404 }
      );
    }
    revalidatePath("/ministry/results.html");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("DELETE /api/admin/notices error:", err);
    return NextResponse.json(
      { success: false, message: "Failed to delete notice." },
      { status: 500 }
    );
  }
}
