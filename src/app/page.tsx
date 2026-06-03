import HeroSection from "@/components/home/HeroSection";
import TrustedBy from "@/components/home/TrustedBy";
import CompanyIntro from "@/components/home/CompanyIntro";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import WhyChooseSRS from "@/components/home/WhyChooseSRS";
import StatsSection from "@/components/home/StatsSection";
import Testimonials from "@/components/home/Testimonials";
import ResearchSection from "@/components/home/ResearchSection";
import DealerSection from "@/components/home/DealerSection";
import InquiryCTA from "@/components/home/InquiryCTA";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustedBy />
      <CompanyIntro />
      <FeaturedProducts />
      <WhyChooseSRS />
      <StatsSection />
      <Testimonials />
      <ResearchSection />
      <DealerSection />
      <InquiryCTA />
    </>
  );
}
