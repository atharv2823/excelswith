import type { Metadata } from "next";
import { getServiceBySlug } from "@/lib/services";
import { ServicePageShell } from "@/components/services/ServicePageShell";
import { EventTechnologySection } from "@/components/services/EventTechnologySection";

const service = getServiceBySlug("event-technology")!;

export const metadata: Metadata = {
  title: `${service.title} — ExcelSwith Live Show Architecture`,
  description: service.summary,
};

export default function EventTechnologyPage() {
  return (
    <ServicePageShell service={service}>
      <EventTechnologySection service={service} />
    </ServicePageShell>
  );
}
