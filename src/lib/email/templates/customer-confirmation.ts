import { escapeHtml } from "@/lib/email/sanitize";
import type { EnquiryEmailData } from "@/lib/email/types";

export function renderCustomerConfirmationHtml(data: EnquiryEmailData): string {
  const productList = data.products.length
    ? data.products.map((p) => `<li style="margin:4px 0;color:#16212B;">${escapeHtml(p.brand)} — ${escapeHtml(p.name)}</li>`).join("")
    : `<li style="color:#66737F;">${escapeHtml(data.productName || "General enquiry")}</li>`;

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#F7F8F6;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#FFFFFF;border-radius:8px;border:1px solid rgba(11,31,51,0.10);">
        <tr>
          <td style="background:#0B1F33;padding:24px 32px;">
            <p style="margin:0;color:#ED7D26;font-size:11px;font-weight:bold;letter-spacing:2px;">A3ZRH</p>
            <h1 style="margin:8px 0 0;color:#FFFFFF;font-size:20px;">We Received Your Enquiry</h1>
          </td>
        </tr>
        <tr>
          <td style="padding:28px 32px;">
            <p style="margin:0 0 16px;color:#16212B;font-size:15px;line-height:1.6;">Thank you for contacting A3ZRH. We have received your product enquiry and our team will review your requirements and get back to you.</p>
            <p style="margin:0 0 8px;color:#66737F;font-size:13px;">Enquiry reference:</p>
            <p style="margin:0 0 20px;color:#087F8C;font-size:18px;font-weight:bold;">${escapeHtml(data.enquiryId)}</p>
            <p style="margin:0 0 8px;color:#66737F;font-size:13px;">Products requested:</p>
            <ul style="margin:0 0 20px;padding-left:20px;">${productList}</ul>
            <p style="margin:0;color:#66737F;font-size:13px;">A3ZRH foods and institution — Foods and Institution for Exports</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export function customerConfirmationSubject(enquiryId: string): string {
  return `A3ZRH — We Received Your Enquiry ${enquiryId}`;
}
