import { Navbar } from "@/components/Navbar";
import { HeroStage } from "@/components/HeroStage";
import { ServicesSection } from "@/components/ServicesSection";
import { TeamCallSheet } from "@/components/TeamCallSheet";
import { VenueBlueprint } from "@/components/VenueBlueprint";
import { RunOfShowTimeline } from "@/components/RunOfShowTimeline";
import { ProductionDossiers } from "@/components/ProductionDossiers";
import { CommissionBrief } from "@/components/CommissionBrief";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#EEF2EC] text-[#0F1D17]">
      <Navbar />
      <main className="flex-1">
        <HeroStage />
        <ServicesSection />
        <TeamCallSheet />
        <VenueBlueprint />
        <RunOfShowTimeline />
        <ProductionDossiers />
        <CommissionBrief />
      </main>
      <Footer />
    </div>
  );
}
