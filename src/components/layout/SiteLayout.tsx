import { FloatingEnquiryButton } from "@/components/branded/FloatingEnquiryButton";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { QuickEnquiryModal } from "@/components/enquiry/QuickEnquiryModal";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { EnquiryBasketProvider } from "@/context/EnquiryBasketContext";
import { EnquiryProvider } from "@/context/EnquiryContext";
import type { Locale } from "@/types";

export function SiteLayout({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: Locale;
}) {
  return (
    <EnquiryProvider>
      <EnquiryBasketProvider>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer locale={locale} />
        </div>
        <QuickEnquiryModal />
        <FloatingEnquiryButton />
        <WhatsAppButton />
      </EnquiryBasketProvider>
    </EnquiryProvider>
  );
}
