import HeroSection from "@/components/HeroSection";
import SuccessStories from "@/components/SuccessStories";
import WhoWeHelp from "@/components/WhoWeHelp";
import OurApproach from "@/components/OurApproach";
import VisaPathways from "@/components/VisaPathways";
import FounderStory from "@/components/FounderStory";
import { MediaPress, FreeResources } from "@/components/EditorialSections";
import Consultation from "@/components/Consultation";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <HeroSection />
      <SuccessStories />
      <WhoWeHelp />
      <OurApproach />
      <VisaPathways />
      <FounderStory />
      <MediaPress />
      <FreeResources />
      <Consultation />
      <SiteFooter />
    </>
  );
}
