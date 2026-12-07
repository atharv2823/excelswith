import type { Metadata } from "next";
import { getServiceBySlug } from "@/lib/services";
import { ServicePageShell } from "@/components/services/ServicePageShell";
import { ProductionServicesSection } from "@/components/services/ProductionServicesSection";

const service = getServiceBySlug("production-services")!;

export const metadata: Metadata = {
  title: `${service.title} — ExcelSwith Live Show Architecture`,
  description: service.summary,
};

export default function ProductionServicesPage() {
  return (
    <ServicePageShell service={service}>
      <ProductionServicesSection service={service} />
    </ServicePageShell>
  );
}
