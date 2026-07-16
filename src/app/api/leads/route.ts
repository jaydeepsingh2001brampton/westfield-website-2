import { NextResponse } from "next/server";
import { appendWestfieldLeadToGoogleSheet } from "@/lib/google/sheets";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const isRealtor = body.isRealtor ? String(body.isRealtor).trim() : "";
    const buyerType = body.buyerType ? String(body.buyerType).trim() : "";
    const timeline = body.timeline ? String(body.timeline).trim() : "";
    const message = body.message ? String(body.message).trim() : "";
    const formSource = body.formSource === "footer" ? "footer" : "hero";

    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: "Name, email, and phone are required" },
        { status: 400 }
      );
    }

    const sheetsResult = await appendWestfieldLeadToGoogleSheet({
      name,
      email,
      phone,
      isRealtor: isRealtor || undefined,
      buyerType: buyerType || undefined,
      timeline: timeline || undefined,
      message: message || undefined,
      formSource,
    });

    if (!sheetsResult.ok) {
      console.error("Google Sheets append failed:", sheetsResult.error);
      return NextResponse.json(
        { error: "Failed to save lead", details: sheetsResult.error },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Unexpected error in leads API:", message);
    return NextResponse.json(
      { error: "Internal server error", details: message },
      { status: 500 }
    );
  }
}
