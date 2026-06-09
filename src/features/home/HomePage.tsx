import HeroSection from "@/features/home/HeroSection.tsx";
import DuoSection from "@/features/home/DuoSection.tsx";
import PorfolioSection from "@/features/home/PorfolioSection.tsx";
import ProcesoSection from "@/features/home/ProcesoSection.tsx";
import FaqSection from "@/features/home/FaqSection.tsx";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <DuoSection />
      <PorfolioSection />
      <ProcesoSection />
      <FaqSection />
    </main>
  );
}
