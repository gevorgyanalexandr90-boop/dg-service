import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { getService, type Service } from "@/content/services";
import { vehicleCategories } from "@/content/vehicles";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Vehicles",
  description:
    "Luxury sedans, SUVs, sports cars, performance vehicles and everyday cars — how DG Service approaches the care of each vehicle category.",
  alternates: { canonical: "/vehicles" },
};

export default function VehiclesPage() {
  return (
    <>
      <PageHero
        eyebrow="Vehicles showcase"
        image="sportsNight"
        title={
          <>
            Different machines.
            <br />
            <span className="text-ember">Same discipline.</span>
          </>
        }
        intro="Every category asks something different of a workshop. Here’s where we focus our attention for each — from quiet executive sedans to high-output performance cars."
      />

      {/* Category jump navigation */}
      <nav aria-label="Vehicle categories" className="sticky top-[4.5rem] z-30 border-b hairline bg-ink/90 backdrop-blur-xl">
        <div className="container-x">
          <ul className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto py-3">
            {vehicleCategories.map((category) => (
              <li key={category.id} className="shrink-0">
                <a
                  href={`#${category.id}`}
                  className="inline-flex min-h-11 items-center gap-2 px-4 font-display text-sm text-silver transition-colors hover:text-paper"
                >
                  <span className="text-xs text-ember">{category.index}</span>
                  {category.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="py-12 sm:py-20">
        {vehicleCategories.map((category, index) => {
          const reversed = index % 2 === 1;
          const linked = category.services
            .map((slug) => getService(slug))
            .filter((service): service is Service => Boolean(service));
          return (
            <section
              key={category.id}
              id={category.id}
              aria-labelledby={`${category.id}-title`}
              className="scroll-mt-36 py-16 sm:py-24"
            >
              <div className="container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
                {/* Image composition */}
                <div className={cn("relative lg:col-span-7", reversed && "lg:order-2 lg:col-start-6")}>
                  <Reveal className="group relative aspect-[16/11] overflow-hidden">
                    <Photo name={category.image} sizes="(min-width: 1024px) 58vw, 100vw" zoom />
                    <span
                      aria-hidden
                      className="absolute right-4 top-2 z-10 font-display text-[clamp(4rem,2rem+8vw,9rem)] font-bold leading-none text-paper/15"
                    >
                      {category.index}
                    </span>
                  </Reveal>
                  <Reveal
                    delay={0.15}
                    className={cn(
                      "group relative -mt-16 ml-auto aspect-[4/3] w-1/2 overflow-hidden border-[6px] border-ink sm:-mt-24 sm:w-2/5",
                      reversed && "ml-0 mr-auto",
                    )}
                  >
                    <Photo name={category.detailImage} sizes="(min-width: 1024px) 24vw, 50vw" zoom />
                  </Reveal>
                </div>

                {/* Editorial copy */}
                <Reveal delay={0.05} className={cn("lg:col-span-5", reversed ? "lg:order-1 lg:pr-6" : "lg:pl-6")}>
                  <p className="font-display text-sm text-ember">
                    {category.index} <span className="text-muted">/ 0{vehicleCategories.length}</span>
                  </p>
                  <h2 id={`${category.id}-title`} className="mt-4 text-display-md font-medium">
                    {category.name}
                  </h2>
                  <p className="mt-3 font-display text-xl text-silver">{category.headline}</p>
                  <p className="mt-6 leading-relaxed text-silver">{category.description}</p>

                  <h3 className="mt-10 font-display text-xs uppercase tracking-[0.18em] text-muted">What we focus on</h3>
                  <ul className="mt-4 border-t hairline">
                    {category.focus.map((item) => (
                      <li key={item} className="flex items-center gap-3 border-b hairline py-3 text-paper">
                        <span aria-hidden className="size-1.5 shrink-0 bg-ember" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {linked.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="group/chip inline-flex min-h-10 items-center gap-1.5 border hairline px-3 text-sm text-silver transition-colors hover:border-ember hover:text-paper"
                      >
                        {service.name}
                        <ArrowUpRight aria-hidden className="size-3.5 transition-colors group-hover/chip:text-ember" />
                      </Link>
                    ))}
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <section aria-labelledby="vehicles-cta" className="border-t hairline bg-graphite py-24 sm:py-32">
        <div className="container-x flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Not sure where to start?</p>
            <h2 id="vehicles-cta" className="mt-6 text-display-md font-medium">
              Start with a general service and a structured inspection.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <ButtonLink href="/services/general-maintenance">General maintenance</ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
