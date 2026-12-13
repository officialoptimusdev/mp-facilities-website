import { NextResponse } from "next/server";
import { sanitizeField } from "@src/utils/mailHelpers";
import { sendFormSubmissionEmail } from "@src/lib/formMailer";
import type { ApiResponse } from "@src/types/forms";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (body._honey) {
      return NextResponse.json<ApiResponse>({
        success: true,
        message: "Message received.",
      });
    }

    const firstName = sanitizeField(body.firstName, 80);
    const lastName = sanitizeField(body.lastName, 80);
    const fullName =
      sanitizeField(body.name, 160) || `${firstName} ${lastName}`.trim();
    const email = sanitizeField(body.email, 200);
    const phone = sanitizeField(body.phone, 60);
    const company = sanitizeField(body.company, 150);
    const service = sanitizeField(body.service, 150);
    const location = sanitizeField(body.location, 100);
    const preferredDate = sanitizeField(body.preferredDate, 40);
    const message = sanitizeField(body.message, 2500);
    const formTitle = sanitizeField(body.formTitle, 120) || "Service Booking & Inquiry";

    if (!fullName || !email || !message) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          message: "Please provide your name, email address, and message.",
        },
        { status: 400 }
      );
    }

    const result = await sendFormSubmissionEmail({
      formId: "FORM-BOOKING-01",
      formTitle,
      replyTo: email,
      fields: {
        Name: fullName,
        Email: email,
        Phone: phone,
        Company: company,
        Service: service,
        Location: location,
        "Preferred Date": preferredDate,
        Message: message,
      },
    });

    return NextResponse.json<ApiResponse>({
      success: true,
      message:
        "Thank you for contacting MP Facilities Ltd! A specialist will reach out to you shortly.",
      data: {
        formId: "FORM-BOOKING-01",
        submissionId: result.submissionId,
        recipient: result.recipient,
      },
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        message: "Unable to send your request at this time.",
      },
      { status: 500 }
    );
  }
}

