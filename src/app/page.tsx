import type { Metadata } from "next";
import { BrandIntro } from "@/components/home/BrandIntro";
import { ClosingCta } from "@/components/home/ClosingCta";
import { FeaturedServices } from "@/components/home/FeaturedServices";
import { Hero } from "@/components/home/Hero";
import { Process } from "@/components/home/Process";
import { ServiceIndex } from "@/components/home/ServiceIndex";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyChoose } from "@/components/home/WhyChoose";
import { Workshop } from "@/components/home/Workshop";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandIntro />
      <ServiceIndex />
      <FeaturedServices />
      <WhyChoose />
      <Workshop />
      <Process />
      <Testimonials />
      <ClosingCta />
    </>
  );
}
