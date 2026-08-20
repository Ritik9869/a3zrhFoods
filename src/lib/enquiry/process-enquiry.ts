import { getEmailConfig } from "@/lib/email/config";
import { brevoProvider } from "@/lib/email/brevo";
import { generateEnquiryId } from "@/lib/email/enquiry-id";
import {
  isValidEmail,
  sanitizeEmail,
  sanitizeField,
} from "@/lib/email/sanitize";
import type {
  EnquiryCustomer,
  EnquiryEmailData,
  EnquiryProductSnapshot,
} from "@/lib/email/types";
import { resolveBulkProducts, resolveSingleProduct } from "@/lib/enquiry/resolve-products";
import { locales } from "@/i18n/config";
import type { Locale } from "@/types";

export type ProcessEnquiryResult =
  | { success: true; enquiryId: string }
  | { success: false; error: string; status: number };

type RawPayload = Record<string, unknown>;

function buildPhone(countryCode?: string, mobile?: string, phone?: string): string | undefined {
  if (phone?.trim()) return sanitizeField(phone, 40);
  if (mobile?.trim()) {
    const cc = countryCode?.trim() || "";
    return sanitizeField(`${cc} ${mobile}`.trim(), 40);
  }
  return undefined;
}

function parseCustomer(p: RawPayload): EnquiryCustomer | null {
  const name = sanitizeField(String(p.name || ""), 120);
  const email = sanitizeEmail(String(p.email || ""));
  const country = sanitizeField(String(p.country || ""), 80);
  if (!name || !isValidEmail(email) || !country) return null;

  return {
    name,
    email,
    country,
    company: p.company ? sanitizeField(String(p.company), 120) : undefined,
    city: p.city ? sanitizeField(String(p.city), 80) : undefined,
    phone: buildPhone(
      p.countryCode ? String(p.countryCode) : undefined,
      p.mobile ? String(p.mobile) : undefined,
      p.phone ? String(p.phone) : undefined
    ),
  };
}

export async function processEnquirySubmission(
  data: unknown,
  ip: string
): Promise<ProcessEnquiryResult> {
  if (!data || typeof data !== "object") {
    return { success: false, error: "Invalid request", status: 400 };
  }

  const p = data as RawPayload;

  // Honeypot — bots fill hidden website field
  if (typeof p.website === "string" && p.website.trim()) {
    console.warn("[enquiry] honeypot triggered", { ip });
    return { success: false, error: "Unable to submit enquiry", status: 400 };
  }

  const locale = String(p.locale || "en");
  if (!locales.includes(locale as Locale)) {
    return { success: false, error: "Validation failed", status: 422 };
  }

  const customer = parseCustomer(p);
  if (!customer) {
    return { success: false, error: "Validation failed", status: 422 };
  }

  const message = sanitizeField(
    String(p.requirementDetails || p.message || ""),
    4000
  );

  const type = String(p.type || "general");
  const enquiryId = generateEnquiryId();
  const submittedAt = new Date().toISOString();

  let products: EnquiryProductSnapshot[] = [];
  let enquiryType: EnquiryEmailData["enquiryType"] = "general";
  let productName: string | undefined;

  if (type === "bulk") {
    enquiryType = "bulk";
    if (!Array.isArray(p.items) || p.items.length === 0) {
      return { success: false, error: "Validation failed", status: 422 };
    }
    const resolved = resolveBulkProducts(
      p.items as { productId: string; quantity?: string; unit?: string }[]
    );
    if (!resolved.ok) {
      return { success: false, error: "Validation failed", status: 422 };
    }
    products = resolved.products;
  } else if (type === "product") {
    enquiryType = "product";
    productName = sanitizeField(String(p.productName || ""), 200);
    const slug = p.productSlug ? String(p.productSlug) : undefined;
    if (slug) {
      const resolved = resolveSingleProduct(slug, String(p.quantity || ""), String(p.unit || ""));
      if (resolved) products = [resolved];
    }
  } else if (type === "quick") {
    enquiryType = "quick";
  } else if (type === "contact") {
    enquiryType = "contact";
  } else {
    enquiryType = "general";
    productName = sanitizeField(String(p.productOrService || ""), 200);
  }

  const emailData: EnquiryEmailData = {
    enquiryId,
    submittedAt,
    customer,
    message,
    products,
    enquiryType,
    productName,
  };

  const cfg = getEmailConfig();
  if (!cfg.brevoApiKey || !cfg.senderEmail) {
    console.error("[enquiry] email not configured — missing BREVO_API_KEY or ENQUIRY_SENDER_EMAIL");
    return { success: false, error: "Unable to submit enquiry", status: 503 };
  }

  const businessResult = await brevoProvider.sendBusinessEnquiryEmail(emailData);
  if (!businessResult.ok) {
    console.error("[enquiry] business email failed", {
      enquiryId,
      status: businessResult.statusCode,
    });
    return { success: false, error: "Unable to submit enquiry", status: 500 };
  }

  if (cfg.sendCustomerConfirmation) {
    const confirmResult = await brevoProvider.sendCustomerConfirmationEmail(emailData);
    if (!confirmResult.ok) {
      console.warn("[enquiry] customer confirmation failed", { enquiryId });
    }
  }

  console.log("[enquiry] sent", {
    enquiryId,
    ip,
    type: enquiryType,
    productCount: products.length,
    messageId: businessResult.messageId,
  });

  return { success: true, enquiryId };
}
