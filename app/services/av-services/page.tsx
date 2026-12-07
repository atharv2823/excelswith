import type { Metadata } from "next";
import { getServiceBySlug } from "@/lib/services";
import { ServicePageShell } from "@/components/services/ServicePageShell";
import { AvServicesSection } from "@/components/services/AvServicesSection";

const service = getServiceBySlug("av-services")!;

export const metadata: Metadata = {
  title: `${service.title} — ExcelSwith Live Show Architecture`,
  description: service.summary,
};

export default function AvServicesPage() {
  return (
    <ServicePageShell service={service}>
      <AvServicesSection service={service} />
    </ServicePageShell>
  );
}
