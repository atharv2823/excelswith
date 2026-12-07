import type { Metadata } from "next";
import { getServiceBySlug } from "@/lib/services";
import { ServicePageShell } from "@/components/services/ServicePageShell";
import { ConsultancyServiceSection } from "@/components/services/ConsultancyServiceSection";

const service = getServiceBySlug("consultancy-service")!;

export const metadata: Metadata = {
  title: `${service.title} — ExcelSwith Live Show Architecture`,
  description: service.summary,
};

export default function ConsultancyServicePage() {
  return (
    <ServicePageShell service={service}>
      <ConsultancyServiceSection service={service} />
    </ServicePageShell>
  );
}
