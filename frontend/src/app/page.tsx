import type { Metadata } from "next";
import { HeroSlider } from "@/components/home/HeroSlider";
import { getHeroSlides } from "@/lib/hero-api";
import { AboutIntro } from "@/components/home/AboutIntro";
import { AirlinePartners } from "@/components/home/AirlinePartners";
import { LatestPackages } from "@/components/home/LatestPackages";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { RentalsTeaser } from "@/components/home/RentalsTeaser";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Testimonials } from "@/components/home/Testimonials";
import { CtaBand } from "@/components/layout/CtaBand";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

// The home page's own address is "/" ("./" here would resolve to /index).
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const cmsSlides = await getHeroSlides();
  return (
    <>
      <HeroSlider cmsSlides={cmsSlides} />
      <LatestPackages />
      <ServicesGrid />
      <AboutIntro />
      <AirlinePartners />
      <RentalsTeaser />
      <HowItWorks />
      <Testimonials />
      <CtaBand tone="sand" />
      <RevealOnScroll />
    </>
  );
}
