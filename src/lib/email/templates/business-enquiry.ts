import { formatEnquiryDate } from "@/lib/email/enquiry-id";
import { escapeHtml } from "@/lib/email/sanitize";
import type { EnquiryEmailData } from "@/lib/email/types";

function row(label: string, value: string): string {
  if (!value) return "";
  return `
    <tr>
      <td style="padding:8px 12px 8px 0;color:#66737F;font-size:14px;vertical-align:top;width:140px;">${escapeHtml(label)}</td>
      <td style="padding:8px 0;color:#16212B;font-size:14px;font-weight:600;">${escapeHtml(value)}</td>
    </tr>`;
}

function productRows(products: EnquiryEmailData["products"]): string {
  if (products.length === 0) {
    return `<p style="color:#66737F;font-size:14px;margin:0;">No specific products selected.</p>`;
  }
  return products
    .map(
      (p, i) => `
    <tr style="border-bottom:1px solid rgba(11,31,51,0.08);">
      <td style="padding:12px 8px;color:#66737F;font-size:13px;">${i + 1}</td>
      <td style="padding:12px 8px;color:#16212B;font-size:14px;font-weight:600;">${escapeHtml(p.brand)}</td>
      <td style="padding:12px 8px;color:#16212B;font-size:14px;">${escapeHtml(p.name)}</td>
      <td style="padding:12px 8px;color:#66737F;font-size:13px;">${escapeHtml(p.category)}</td>
      <td style="padding:12px 8px;color:#16212B;font-size:14px;">${escapeHtml(p.quantity || "—")}${p.unit ? ` ${escapeHtml(p.unit)}` : ""}</td>
    </tr>`
    )
    .join("");
}

export function renderBusinessEnquiryHtml(data: EnquiryEmailData): string {
  const { enquiryId, submittedAt, customer, message, products } = data;
  const phone = customer.phone || "—";

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#F7F8F6;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F7F8F6;padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#FFFFFF;border-radius:8px;overflow:hidden;border:1px solid rgba(11,31,51,0.10);">
        <tr>
          <td style="background:#0B1F33;padding:28px 32px;">
            <p style="margin:0;color:#ED7D26;font-size:11px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">A3ZRH</p>
            <h1 style="margin:8px 0 0;color:#FFFFFF;font-size:22px;font-weight:bold;">New Product Enquiry</h1>
            <p style="margin:8px 0 0;color:rgba(255,255,255,0.75);font-size:13px;">Foods and Institution for Exports</p>
          </td>
        </tr>
        <tr>
          <td style="padding:24px 32px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
              ${row("Enquiry ID", enquiryId)}
              ${row("Submitted", formatEnquiryDate(submittedAt))}
              ${row("Type", data.enquiryType.toUpperCase())}
            </table>

            <h2 style="margin:0 0 12px;color:#0B1F33;font-size:16px;border-bottom:2px solid #087F8C;padding-bottom:8px;">Customer Details</h2>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
              ${row("Name", customer.name)}
              ${row("Company", customer.company || "—")}
              ${row("Email", customer.email)}
              ${row("Phone", phone)}
              ${row("Country", customer.country)}
              ${row("City", customer.city || "—")}
            </table>

            <h2 style="margin:0 0 12px;color:#0B1F33;font-size:16px;border-bottom:2px solid #087F8C;padding-bottom:8px;">Requested Products</h2>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;border-collapse:collapse;">
              <tr style="background:#F7F8F6;">
                <th style="padding:10px 8px;text-align:left;color:#66737F;font-size:11px;text-transform:uppercase;">#</th>
                <th style="padding:10px 8px;text-align:left;color:#66737F;font-size:11px;text-transform:uppercase;">Brand</th>
                <th style="padding:10px 8px;text-align:left;color:#66737F;font-size:11px;text-transform:uppercase;">Product</th>
                <th style="padding:10px 8px;text-align:left;color:#66737F;font-size:11px;text-transform:uppercase;">Category</th>
                <th style="padding:10px 8px;text-align:left;color:#66737F;font-size:11px;text-transform:uppercase;">Qty</th>
              </tr>
              ${productRows(products)}
            </table>

            <h2 style="margin:0 0 12px;color:#0B1F33;font-size:16px;border-bottom:2px solid #087F8C;padding-bottom:8px;">Customer Message</h2>
            <p style="margin:0 0 24px;color:#16212B;font-size:14px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(message || "—")}</p>

            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F7F8F6;border-radius:6px;">
              <tr>
                <td style="padding:16px 20px;">
                  <p style="margin:0;color:#66737F;font-size:13px;">Reply directly to the customer:</p>
                  <p style="margin:4px 0 0;"><a href="mailto:${escapeHtml(customer.email)}" style="color:#087F8C;font-weight:bold;text-decoration:none;">${escapeHtml(customer.email)}</a></p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="background:#0B1F33;padding:20px 32px;text-align:center;">
            <p style="margin:0;color:rgba(255,255,255,0.6);font-size:12px;">A3ZRH foods and institution — Foods and Institution for Exports</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export function renderBusinessEnquiryText(data: EnquiryEmailData): string {
  const lines = [
    "A3ZRH — NEW PRODUCT ENQUIRY",
    "",
    `Enquiry ID: ${data.enquiryId}`,
    `Submitted: ${formatEnquiryDate(data.submittedAt)}`,
    "",
    "CUSTOMER DETAILS",
    `Name: ${data.customer.name}`,
    `Company: ${data.customer.company || "—"}`,
    `Email: ${data.customer.email}`,
    `Phone: ${data.customer.phone || "—"}`,
    `Country: ${data.customer.country}`,
    `City: ${data.customer.city || "—"}`,
    "",
    "REQUESTED PRODUCTS",
  ];
  data.products.forEach((p, i) => {
    lines.push(
      `${i + 1}. ${p.brand} — ${p.name} (${p.category}) Qty: ${p.quantity || "—"} ${p.unit || ""}`.trim()
    );
  });
  lines.push("", "MESSAGE", data.message || "—", "", `Reply to: ${data.customer.email}`);
  return lines.join("\n");
}

export function businessEnquirySubject(enquiryId: string): string {
  return `NEW A3ZRH PRODUCT ENQUIRY — ${enquiryId}`;
}
