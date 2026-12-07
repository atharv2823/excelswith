import type { Metadata } from "next";
import { getServiceBySlug } from "@/lib/services";
import { ServicePageShell } from "@/components/services/ServicePageShell";
import { LogisticsServicesSection } from "@/components/services/LogisticsServicesSection";

const service = getServiceBySlug("logistics-services")!;

export const metadata: Metadata = {
  title: `${service.title} — ExcelSwith Live Show Architecture`,
  description: service.summary,
};

export default function LogisticsServicesPage() {
  return (
    <ServicePageShell service={service}>
      <LogisticsServicesSection service={service} />
    </ServicePageShell>
  );
}
