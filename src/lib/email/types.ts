export type EnquiryProductSnapshot = {
  productId: string;
  brand: string;
  name: string;
  category: string;
  quantity: string;
  unit: string;
};

export type EnquiryCustomer = {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  country: string;
  city?: string;
};

export type EnquiryEmailData = {
  enquiryId: string;
  submittedAt: string;
  customer: EnquiryCustomer;
  message: string;
  products: EnquiryProductSnapshot[];
  enquiryType: "bulk" | "general" | "product" | "quick" | "contact";
  productName?: string;
};

export type SendEmailResult =
  | { ok: true; messageId?: string }
  | { ok: false; error: string; statusCode?: number };

export type EmailProvider = {
  sendBusinessEnquiryEmail(data: EnquiryEmailData): Promise<SendEmailResult>;
  sendCustomerConfirmationEmail(data: EnquiryEmailData): Promise<SendEmailResult>;
};
