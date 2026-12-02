import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceDetailView } from "@/components/ServiceDetailView";
import { SERVICES, getServiceBySlug } from "@/lib/services";

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found — ExcelSwith",
    };
  }

  return {
    title: `${service.title} — ExcelSwith Live Show Architecture`,
    description: service.summary,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#F9FAF6] text-[#151912]">
      <Navbar />
      <main className="flex-1">
        <ServiceDetailView service={service} />
      </main>
      <Footer />
    </div>
  );
}
