import Link from "next/link";
import { ArrowUpRight, Timer } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { getService, type Service } from "@/content/services";

const featuredSlugs = ["engine-diagnostics", "brake-system-inspection", "suspension-maintenance"];

function FeatureMeta({ service }: { service: Service }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-display text-xs uppercase tracking-[0.16em] text-silver">
      <span className="text-ember">SVC {service.code}</span>
      <span className="inline-flex items-center gap-1.5">
        <Timer aria-hidden className="size-3.5" />
        {service.duration}
      </span>
    </div>
  );
}

export function FeaturedServices() {
  const [lead, ...rest] = featuredSlugs
    .map((slug) => getService(slug))
    .filter((service): service is Service => Boolean(service));

  if (!lead) return null;

  return (
    <section aria-labelledby="featured-title" className="py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <SectionIntro
          id="featured-title"
          eyebrow="Featured services"
          title="Where precision shows."
          body="Three services where measurement and method make the most visible difference to how a car drives."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <Link
              href={`/services/${lead.slug}`}
              className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden sm:aspect-[5/4] lg:aspect-auto lg:h-full lg:min-h-[44rem]"
            >
              <Photo name={lead.image} sizes="(min-width: 1024px) 58vw, 100vw" overlay="bottom" zoom />
              <div className="relative z-10 p-6 sm:p-10">
                <FeatureMeta service={lead} />
                <h3 className="mt-4 max-w-lg text-[clamp(1.75rem,1.1rem+2.4vw,3rem)] font-medium leading-[1.02]">
                  {lead.name}
                </h3>
                <p className="mt-4 max-w-md text-silver">{lead.tagline}</p>
                <span className="mt-8 inline-flex items-center gap-2 font-display text-sm font-medium text-paper">
                  View service
                  <ArrowUpRight aria-hidden className="size-4 text-ember transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </Reveal>

          <div className="grid gap-6 lg:col-span-5 lg:gap-8 lg:pt-24">
            {rest.map((service, index) => (
              <Reveal key={service.slug} delay={0.1 + index * 0.1}>
                <Link href={`/services/${service.slug}`} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Photo name={service.image} sizes="(min-width: 1024px) 40vw, 100vw" zoom />
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-6 border-b hairline pb-6">
                    <div>
                      <FeatureMeta service={service} />
                      <h3 className="mt-3 text-2xl font-medium leading-tight transition-colors group-hover:text-ember">
                        {service.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-silver">{service.tagline}</p>
                    </div>
                    <ArrowUpRight
                      aria-hidden
                      className="mt-1 size-6 shrink-0 text-silver transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember"
                    />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
