import nodemailer from "nodemailer";
import * as XLSX from "xlsx";
import { escapeHtml, renderEmailShell } from "@src/utils/mailHelpers";

export const OFFICIAL_SUBMISSION_EMAIL =
  process.env.FORM_RECIPIENT_EMAIL || "mpfacilitiesdigitalmarketing@gmail.com";

export type FormSubmissionPayload = {
  formId: string;
  formTitle: string;
  replyTo?: string;
  fields: Record<string, string>;
};

export type FormSubmissionResult = {
  delivered: boolean;
  provider: "smtp" | "resend" | "mock";
  submissionId: string;
  recipient: string;
};

function createSubmissionId(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randPart = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `MPF-${datePart}-${randPart}`;
}

export function buildSubmissionExcelBuffer(params: {
  formId: string;
  formTitle: string;
  submissionId: string;
  submittedAt: string;
  fields: Record<string, string>;
}): Buffer {
  const row: Record<string, string> = {
    "Form ID": params.formId,
    "Form Title": params.formTitle,
    "Submission ID": params.submissionId,
    "Submitted At (UTC)": params.submittedAt,
    ...params.fields,
  };

  const worksheet = XLSX.utils.json_to_sheet([row]);
  const colWidths = Object.keys(row).map((key) => ({
    wch: Math.max(key.length + 4, String(row[key] ?? "").length + 4, 18),
  }));
  worksheet["!cols"] = colWidths;

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, params.formId.slice(0, 31));

  return XLSX.write(workbook, { type: "buffer", bookType: "xlsx" }) as Buffer;
}

function buildAdminNotificationHtml(params: {
  formId: string;
  formTitle: string;
  submissionId: string;
  submittedAt: string;
  fields: Record<string, string>;
}): string {
  const rowsHtml = Object.entries(params.fields)
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #E5ECF6;font-size:13px;font-weight:700;color:#21252f;width:36%;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #E5ECF6;font-size:13px;color:#484c50;">${escapeHtml(value || "—")}</td>
        </tr>`
    )
    .join("");

  const body = `
    <tr>
      <td style="padding:28px 32px 12px;">
        <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#0f57fb;">
          ${escapeHtml(params.formId)} &middot; ${escapeHtml(params.submissionId)}
        </p>
        <p style="margin:0 0 8px;font-size:20px;line-height:1.3;color:#21252f;font-weight:700;">
          New ${escapeHtml(params.formTitle)}
        </p>
        <p style="margin:0 0 18px;font-size:13px;color:#484c50;">
          Submitted at ${escapeHtml(params.submittedAt)}. An Excel (.xlsx) summary is attached.
        </p>
      </td>
    </tr>
    <tr>
      <td style="padding:0 32px 28px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #BFD1FF;border-radius:8px;overflow:hidden;background:#f3f7ff;">
          ${rowsHtml}
        </table>
      </td>
    </tr>
  `;

  return renderEmailShell(body);
}

export async function sendFormSubmissionEmail(
  payload: FormSubmissionPayload
): Promise<FormSubmissionResult> {
  const submissionId = createSubmissionId();
  const submittedAt = new Date().toISOString();
  const recipient = OFFICIAL_SUBMISSION_EMAIL;

  const excelBuffer = buildSubmissionExcelBuffer({
    formId: payload.formId,
    formTitle: payload.formTitle,
    submissionId,
    submittedAt,
    fields: payload.fields,
  });

  const slug = payload.formTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const filename = `${payload.formId}_${slug}_${submissionId}.xlsx`;
  const subject = `[${payload.formId}] ${payload.formTitle} (${submissionId})`;
  const html = buildAdminNotificationHtml({
    formId: payload.formId,
    formTitle: payload.formTitle,
    submissionId,
    submittedAt,
    fields: payload.fields,
  });

  // 1. Try SMTP if configured
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 465),
      secure: Number(process.env.SMTP_PORT || 465) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: recipient,
      replyTo: payload.replyTo,
      subject,
      html,
      attachments: [
        {
          filename,
          content: excelBuffer,
          contentType:
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        },
      ],
    });

    return { delivered: true, provider: "smtp", submissionId, recipient };
  }

  // 2. Try Resend if configured
  if (process.env.RESEND_API_KEY) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || "MP Facilities <onboarding@resend.dev>",
        to: [recipient],
        reply_to: payload.replyTo,
        subject,
        html,
        attachments: [
          {
            filename,
            content: excelBuffer.toString("base64"),
          },
        ],
      }),
    });

    if (res.ok) {
      return { delivered: true, provider: "resend", submissionId, recipient };
    }
  }

  // 3. Fallback log in dev/unconfigured environments
  console.info("[MP Facilities Form Submission -> %s]", recipient, {
    submissionId,
    formId: payload.formId,
    formTitle: payload.formTitle,
    fields: payload.fields,
  });

  return { delivered: true, provider: "mock", submissionId, recipient };
}

