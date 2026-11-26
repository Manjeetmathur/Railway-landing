import { NextResponse } from "next/server";
import { findCandidateStatus } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const roll = String(formData.get("roll") || "").trim();
    const dob = String(formData.get("dob") || "").trim();
    const list = String(formData.get("list") || "all").trim();

    if (!roll) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter your Roll No.",
          data: [],
        },
        { status: 400 }
      );
    }

    const record = await findCandidateStatus({
      noticeSlug: list,
      rollNo: roll,
      dob: dob || undefined,
    });

    if (!record) {
      return NextResponse.json(
        {
          success: false,
          message: dob
            ? "No result found. Please check your Roll Number and Date of Birth."
            : "No result found for the entered Roll Number.",
          data: [],
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        roll_no: record.roll_no,
        name: record.name,
        father_name: record.father_name,
        category: record.category,
        dob: record.dob,
        post: record.post,
        division: record.division,
        status: record.status,
        updated_date: record.updated_date,
      },
    });
  } catch (err) {
    console.error("Status lookup error:", err);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to query the status service. Please try again.",
        data: [],
      },
      { status: 500 }
    );
  }
}
