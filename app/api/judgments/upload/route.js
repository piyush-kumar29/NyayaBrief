import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  buildStructuredJudgment,
  extractTextFromDocument,
} from "@/lib/judgmentParser";
import { addJudgmentToStore } from "@/lib/judgmentStore";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth";

export async function POST(request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    const user = await verifySessionToken(token);
    if (!user) {
      return NextResponse.json(
        { error: "Authentication required to upload judgments." },
        { status: 401 }
      );
    }

    const contentType = request.headers.get("content-type") || "";
    let fileName = "Certified_Order.pdf";
    let extractedText = "";
    let caseNumber = "";
    let title = "";
    let courtName = "";
    let division = "Commercial";
    let presidingOfficer = "";

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const file = formData.get("file");
      caseNumber = String(formData.get("caseNumber") || "");
      title = String(formData.get("title") || "");
      courtName = String(formData.get("courtName") || "");
      division = String(formData.get("division") || "Commercial");
      presidingOfficer = String(formData.get("presidingOfficer") || "");

      if (file instanceof File && file.size > 0) {
        fileName = file.name;
        const arrayBuf = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuf);
        extractedText = extractTextFromDocument(buffer, file.name);
      }
    } else {
      const body = await request.json();
      fileName = body.fileName || fileName;
      extractedText = body.text || "";
      caseNumber = body.caseNumber || "";
      title = body.title || "";
      courtName = body.courtName || "";
      division = body.division || "Commercial";
      presidingOfficer = body.presidingOfficer || "";
    }

    const judgment = buildStructuredJudgment({
      fileName,
      extractedText,
      caseNumber,
      title,
      courtName,
      division,
      presidingOfficer,
    });

    await addJudgmentToStore(judgment, user.id);
    return NextResponse.json({ judgment }, { status: 201 });
  } catch (error) {
    console.error("Judgment upload error:", error);
    return NextResponse.json(
      { error: "Failed to ingest and summarize uploaded judgment." },
      { status: 500 }
    );
  }
}
