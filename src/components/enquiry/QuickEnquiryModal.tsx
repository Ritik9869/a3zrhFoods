"use client";

import { Modal } from "@/components/common/Modal";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { useEnquiry } from "@/context/EnquiryContext";
import { useTranslations } from "next-intl";

export function QuickEnquiryModal() {
  const { mode, productSlug, productName, close } = useEnquiry();
  const t = useTranslations("enquiry");

  const open = mode !== null;
  const title =
    mode === "product"
      ? t("productTitle")
      : mode === "quick"
        ? t("quickTitle")
        : t("generalTitle");

  return (
    <Modal open={open} onClose={close} title={title}>
      <EnquiryForm
        type={mode === "product" ? "product" : mode === "quick" ? "quick" : "general"}
        productSlug={productSlug}
        productName={productName}
        autoDismiss={false}
        onSuccess={close}
      />
    </Modal>
  );
}
