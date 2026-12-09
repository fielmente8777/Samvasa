import ScrollReveal from "@/components/ScrollReveal";
import BookDirectSection from "./components/BookDirectSection";
import CitySection from "./components/CitySection";
import Faq from "./components/Faq";
import FinalCta from "./components/FinalCta";
import HeroSection from "./components/HeroSection";
import HighlightsSection from "./components/HighlightsSection";
import PackagesSection from "./components/PackagesSection";
import { landingPageData } from "./components/pageData";
import ReviewsSection from "./components/ReviewsSection";
import StaysSection from "./components/StaysSection";
import VillaSection from "./components/VillaSection";
import WeekendSection from "./components/WeekendSection";

export default function LandingPage() {
  return (
    <main className="bg-background">
      <HeroSection {...landingPageData.hero} />
      <HighlightsSection items={landingPageData.highlights} />
      <StaysSection {...landingPageData.stays} />
      <VillaSection {...landingPageData.villa} />
      <WeekendSection {...landingPageData.weekend} />
      <PackagesSection {...landingPageData.packages} />
      <CitySection {...landingPageData.city} />
      <BookDirectSection {...landingPageData.bookDirect} />
      <ReviewsSection reviews={landingPageData.reviews} location={landingPageData.location} />
      <Faq {...landingPageData.faq} />
      <FinalCta {...landingPageData.finalCta} />
      <ScrollReveal />
    </main>
  );
}
