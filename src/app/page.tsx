import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Approach } from "@/components/approach";
import { Offer } from "@/components/offer";
import { Fit } from "@/components/fit";
import { Process } from "@/components/process";
import { Reviews } from "@/components/reviews";
import { Faq } from "@/components/faq";
import { ApplyForm } from "@/components/apply-form";
import { AboutSection } from "@/components/about-section";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Approach />
        <Offer />
        <Fit />
        <Process />
        <Reviews />
        <Faq />
        <ApplyForm />
        <AboutSection />
      </main>
    </>
  );
}
