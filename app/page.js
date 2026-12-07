import Hero from "@/components/sections/home/Hero";
import AboutPreview from "@/components/sections/home/AboutPreview";
import PracticeAreas from "@/components/sections/home/PracticeAreas";
import StatsSection from "@/components/sections/home/StatsSection";
import Process from "@/components/sections/home/Process";
import CaseHighlights from "@/components/sections/home/CaseHighlights";
import LatestArticles from "@/components/sections/home/LatestArticles";
import FaqSection from "@/components/sections/home/FaqSection";
export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <PracticeAreas />
      <StatsSection />
      <Process />
      <CaseHighlights />
      <LatestArticles />
      <FaqSection />
    </>
  );
}
