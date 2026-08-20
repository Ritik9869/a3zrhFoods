import { getEmailConfig } from "@/lib/email/config";
import {
  businessEnquirySubject,
  renderBusinessEnquiryHtml,
  renderBusinessEnquiryText,
} from "@/lib/email/templates/business-enquiry";
import {
  customerConfirmationSubject,
  renderCustomerConfirmationHtml,
} from "@/lib/email/templates/customer-confirmation";
import type { EmailProvider, EnquiryEmailData, SendEmailResult } from "@/lib/email/types";

const BREVO_API_URL = "https://api.brevo.com/v3/smtp/email";

async function sendViaBrevo(options: {
  to: { email: string; name?: string }[];
  subject: string;
  html: string;
  text?: string;
  replyTo?: { email: string; name?: string };
}): Promise<SendEmailResult> {
  const cfg = getEmailConfig();

  if (!cfg.brevoApiKey) {
    return { ok: false, error: "Email service not configured", statusCode: 503 };
  }
  if (!cfg.senderEmail) {
    return { ok: false, error: "Sender email not configured", statusCode: 503 };
  }

  try {
    const res = await fetch(BREVO_API_URL, {
      method: "POST",
      headers: {
        "api-key": cfg.brevoApiKey,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        sender: { name: cfg.senderName, email: cfg.senderEmail },
        to: options.to,
        replyTo: options.replyTo,
        subject: options.subject,
        htmlContent: options.html,
        textContent: options.text,
      }),
    });

    if (!res.ok) {
      const body = await res.text().catch(() => "");
      console.error("[brevo] send failed", { status: res.status, body: body.slice(0, 200) });
      return { ok: false, error: "Email delivery failed", statusCode: res.status };
    }

    const json = (await res.json().catch(() => ({}))) as { messageId?: string };
    return { ok: true, messageId: json.messageId };
  } catch (err) {
    console.error("[brevo] network error", err instanceof Error ? err.message : "unknown");
    return { ok: false, error: "Email delivery failed", statusCode: 500 };
  }
}

function getReceiverEmail(): string {
  const cfg = getEmailConfig();
  return cfg.receiverEmail;
}

export const brevoProvider: EmailProvider = {
  async sendBusinessEnquiryEmail(data: EnquiryEmailData): Promise<SendEmailResult> {
    return sendViaBrevo({
      to: [{ email: getReceiverEmail(), name: "A3ZRH Enquiries" }],
      subject: businessEnquirySubject(data.enquiryId),
      html: renderBusinessEnquiryHtml(data),
      text: renderBusinessEnquiryText(data),
      replyTo: { email: data.customer.email, name: data.customer.name },
    });
  },

  async sendCustomerConfirmationEmail(data: EnquiryEmailData): Promise<SendEmailResult> {
    return sendViaBrevo({
      to: [{ email: data.customer.email, name: data.customer.name }],
      subject: customerConfirmationSubject(data.enquiryId),
      html: renderCustomerConfirmationHtml(data),
      replyTo: { email: getReceiverEmail(), name: "A3ZRH" },
    });
  },
};
