import { BUSINESS_EMAIL } from "../../../data/company";

export type EmailConfig = {
  brevoApiKey: string | undefined;
  receiverEmail: string;
  senderEmail: string | undefined;
  senderName: string;
  testMode: boolean;
  sendCustomerConfirmation: boolean;
};

export function getEmailConfig(): EmailConfig {
  return {
    brevoApiKey: process.env.BREVO_API_KEY,
    receiverEmail:
      process.env.ENQUIRY_RECEIVER_EMAIL?.trim() || BUSINESS_EMAIL,
    senderEmail: process.env.ENQUIRY_SENDER_EMAIL?.trim() || undefined,
    senderName: process.env.ENQUIRY_SENDER_NAME?.trim() || "A3ZRH",
    testMode: process.env.EMAIL_TEST_MODE === "true",
    sendCustomerConfirmation: process.env.SEND_CUSTOMER_CONFIRMATION === "true",
  };
}

export function isEmailConfigured(): boolean {
  const cfg = getEmailConfig();
  return Boolean(cfg.brevoApiKey && cfg.senderEmail);
}
