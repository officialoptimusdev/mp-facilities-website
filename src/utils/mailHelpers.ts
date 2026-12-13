export function sanitizeField(value: unknown, maxLength = 500): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function renderEmailShell(innerRowsHtml: string): string {
  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>MP Facilities Ltd</title>
      </head>
      <body style="margin:0;padding:24px 12px;background:#f3f7ff;font-family:'Work Sans',Arial,sans-serif;color:#21252f;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #BFD1FF;border-radius:12px;overflow:hidden;">
          <tr>
            <td style="padding:20px 32px;background:#21252f;color:#ffffff;">
              <span style="font-size:16px;font-weight:700;letter-spacing:0.04em;color:#ffffff;">
                MP FACILITIES <span style="color:#0f57fb;">LTD</span>
              </span>
            </td>
          </tr>
          ${innerRowsHtml}
          <tr>
            <td style="padding:18px 32px;background:#FBFCFF;border-top:1px solid #BFD1FF;font-size:12px;color:#484c50;">
              MP Engineering Facility Management Services Limited &middot; Lagos &amp; Abuja, Nigeria<br/>
              <a href="https://mpfacilities.com" style="color:#0f57fb;text-decoration:none;">mpfacilities.com</a>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;
}

