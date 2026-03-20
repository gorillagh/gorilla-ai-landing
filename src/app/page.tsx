import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Solution } from "@/components/sections/Solution";
import { Pricing } from "@/components/sections/Pricing";
import { TrackRecord } from "@/components/sections/TrackRecord";
import { WhyUs } from "@/components/sections/WhyUs";
import { GetStarted } from "@/components/sections/GetStarted";
import { SectionDivider } from "@/components/ui/SectionDivider";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <SectionDivider />
      <Problem />
      <SectionDivider />
      <Solution />
      <SectionDivider />
      <Pricing />
      <SectionDivider />
      <TrackRecord />
      <SectionDivider />
      <WhyUs />
      <SectionDivider />
      <GetStarted />
      <Footer />
    </>
  );
}
