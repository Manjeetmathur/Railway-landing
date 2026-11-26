import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const roll = String(formData.get("roll") || "").trim();
    const dob = String(formData.get("dob") || "").trim();
    const list = String(formData.get("list") || "").trim();

    if (!roll || !dob || !list) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide Roll Number, Date of Birth, and Notice reference.",
          data: [],
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "No result found. Please check your Roll Number and Date of Birth.",
        data: [],
      },
      { status: 404 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid request.",
        data: [],
      },
      { status: 400 }
    );
  }
}
