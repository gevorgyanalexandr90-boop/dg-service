import type { Metadata } from "next";
import { FaqAccordion } from "@/components/services/FaqAccordion";
import { ServiceCatalog } from "@/components/services/ServiceCatalog";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { serviceCategories, services } from "@/content/services";
import { faqs } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "The DG Service catalog: maintenance, engine and electrical diagnostics, brakes, suspension, transmission, air conditioning, engine repair and tire services.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Service catalog"
        image="engineBayAmg"
        title={
          <>
            Every service,
            <br />
            <span className="text-ember">one method.</span>
          </>
        }
        intro="Ten core services covering routine maintenance through to diagnosis-led repair. Each one lists what’s included, the signs that it’s needed and an indicative duration."
        aside={
          <dl className="grid grid-cols-2 border-l hairline">
            {serviceCategories.map((category) => (
              <div key={category.id} className="border-b hairline px-5 py-4 [&:nth-last-child(-n+2)]:border-b-0">
                <dt className="font-display text-xs uppercase tracking-[0.16em] text-muted">{category.label}</dt>
                <dd className="mt-1 font-display text-2xl text-paper">
                  {services.filter((service) => service.category === category.id).length}
                  <span className="ml-1 text-sm text-muted">services</span>
                </dd>
              </div>
            ))}
          </dl>
        }
      />

      <ServiceCatalog />

      <section aria-labelledby="faq-title" className="border-t hairline bg-graphite py-24 sm:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Questions</p>
            <h2 id="faq-title" className="mt-6 text-display-md font-medium">
              Before you visit.
            </h2>
            <p className="mt-6 max-w-sm leading-relaxed text-silver">
              Straight answers about timing, approvals and what to expect from a DG Service visit.
            </p>
            <div className="mt-10 hidden lg:block">
              <ButtonLink href="/about" variant="ghost">
                About our approach
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
            <FaqAccordion items={faqs} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
