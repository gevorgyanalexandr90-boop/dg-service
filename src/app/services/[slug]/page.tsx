import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Timer } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { photos } from "@/content/images";
import { getCategoryLabel, getRelatedServices, getService, services } from "@/content/services";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return services.map((service) => ({ slug: service.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.name} — DG Service`,
      description: service.description,
      images: [{ url: photos[service.image].src, alt: photos[service.image].alt }],
    },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = getRelatedServices(service);
  const position = services.findIndex((item) => item.slug === service.slug);
  const next = services[(position + 1) % services.length];
  const photo = photos[service.image];

  return (
    <>
      {/* Cinematic hero */}
      <section className="grain relative flex min-h-[88svh] items-end overflow-hidden bg-ink">
        <Photo name={service.image} sizes="100vw" eager overlay="left" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-ink)_0%,rgb(11_12_14/0)_60%)]" />
        <div className="container-x relative z-[2] pb-14 pt-44 sm:pb-20">
          <Reveal>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-silver">
                <li>
                  <Link href="/services" className="inline-flex items-center gap-2 transition-colors hover:text-paper">
                    <ArrowLeft aria-hidden className="size-4" />
                    All services
                  </Link>
                </li>
                <li aria-hidden className="text-muted">
                  /
                </li>
                <li aria-current="page" className="text-paper">
                  {getCategoryLabel(service.category)}
                </li>
              </ol>
            </nav>
            <div className="mt-10 flex items-center gap-4">
              <span className="inline-flex size-12 items-center justify-center bg-ember text-ink">
                <Icon name={service.icon} className="size-6" strokeWidth={1.75} />
              </span>
              <span className="font-display text-sm uppercase tracking-[0.18em] text-silver">SVC {service.code}</span>
            </div>
            <h1 className="mt-6 max-w-5xl text-display-lg font-medium">{service.name}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-silver sm:text-xl">{service.tagline}</p>
          </Reveal>
          <Reveal delay={0.15} className="mt-12 grid max-w-3xl grid-cols-1 border-t hairline xs:grid-cols-3">
            <div className="border-b hairline py-4 xs:border-b-0 xs:border-r xs:pr-6">
              <p className="font-display text-xs uppercase tracking-[0.16em] text-muted">Category</p>
              <p className="mt-1 text-paper">{getCategoryLabel(service.category)}</p>
            </div>
            <div className="border-b hairline py-4 xs:border-b-0 xs:border-r xs:px-6">
              <p className="font-display text-xs uppercase tracking-[0.16em] text-muted">Estimated duration</p>
              <p className="mt-1 inline-flex items-center gap-2 text-paper">
                <Timer aria-hidden className="size-4 text-ember" />
                {service.duration}
              </p>
            </div>
            <div className="py-4 xs:pl-6">
              <p className="font-display text-xs uppercase tracking-[0.16em] text-muted">Includes</p>
              <p className="mt-1 text-paper">{service.includes.length} checks &amp; tasks</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Introduction */}
      <section aria-labelledby="overview-title" className="py-24 sm:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <p id="overview-title" className="eyebrow">
              Overview
            </p>
          </Reveal>
          <Reveal delay={0.05} className="lg:col-span-8">
            <p className="text-[clamp(1.375rem,1rem+1.4vw,2.25rem)] font-display leading-[1.25] text-paper">
              {service.intro}
            </p>
            <p className="mt-8 text-sm text-muted">
              Durations are indicative and depend on your vehicle and what the inspection finds. Timing is confirmed at
              check-in.
            </p>
          </Reveal>
        </div>
      </section>

      {/* What's included + image */}
      <section aria-labelledby="includes-title" className="border-t hairline bg-graphite py-24 sm:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow">What&rsquo;s included</p>
              <h2 id="includes-title" className="mt-6 text-display-md font-medium">
                The work, itemized.
              </h2>
            </Reveal>
            <ol className="mt-12 border-t hairline">
              {service.includes.map((item, index) => (
                <Reveal as="li" key={item} delay={index * 0.04} className="flex gap-6 border-b hairline py-5">
                  <span className="w-6 shrink-0 font-display text-sm text-ember">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-paper">{item}</span>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <figure className="lg:sticky lg:top-28">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Photo name={service.image} sizes="(min-width: 1024px) 40vw, 100vw" />
              </div>
              <figcaption className="mt-3 text-xs text-muted">
                Photo: {photo.credit} / Unsplash
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Reasons + benefits */}
      <section aria-label="When you need it and why it matters" className="py-24 sm:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-2 lg:gap-0">
          <Reveal className="lg:border-r lg:hairline lg:pr-16">
            <p className="eyebrow">Common reasons</p>
            <h2 className="mt-6 text-3xl font-medium sm:text-4xl">Signs it&rsquo;s time.</h2>
            <ul className="mt-10 space-y-5">
              {service.reasons.map((reason) => (
                <li key={reason} className="flex gap-4 text-lg leading-snug text-silver">
                  <span aria-hidden className="mt-2.5 size-2 shrink-0 rotate-45 bg-ember" />
                  {reason}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="lg:pl-16">
            <p className="eyebrow">Benefits</p>
            <h2 className="mt-6 text-3xl font-medium sm:text-4xl">Why it matters.</h2>
            <ul className="mt-10 grid gap-px bg-line sm:grid-cols-2">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="bg-ink p-6">
                  <Check aria-hidden className="size-5 text-ember" />
                  <p className="mt-4 leading-snug text-paper">{benefit}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Related services */}
      <section aria-labelledby="related-title" className="border-t hairline py-24 sm:py-32">
        <div className="container-x">
          <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Related services</p>
              <h2 id="related-title" className="mt-6 text-display-md font-medium">
                Often paired with.
              </h2>
            </div>
            <ButtonLink href="/services" variant="ghost">
              Back to all services
            </ButtonLink>
          </Reveal>

          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {related.map((item, index) => (
              <Reveal as="li" key={item.slug} delay={index * 0.08}>
                <Link href={`/services/${item.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Photo name={item.image} sizes="(min-width: 768px) 31vw, 100vw" zoom overlay="soft" />
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="font-display text-xs uppercase tracking-[0.16em] text-muted">
                        {getCategoryLabel(item.category)} · {item.duration}
                      </p>
                      <h3 className="mt-2 text-xl font-medium transition-colors group-hover:text-ember">{item.name}</h3>
                    </div>
                    <ArrowUpRight aria-hidden className="mt-1 size-5 shrink-0 text-silver transition-colors group-hover:text-ember" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Next service */}
      {next && (
        <Link
          href={`/services/${next.slug}`}
          className="group relative block overflow-hidden border-t hairline"
          aria-label={`Next service: ${next.name}`}
        >
          <Photo name={next.image} sizes="100vw" overlay="full" zoom />
          <div className="container-x relative z-[2] flex flex-col gap-4 py-20 sm:flex-row sm:items-end sm:justify-between sm:py-28">
            <div>
              <p className="font-display text-xs uppercase tracking-[0.18em] text-silver">Next service · SVC {next.code}</p>
              <p className="mt-4 text-display-md font-display font-medium transition-colors group-hover:text-ember">
                {next.name}
              </p>
            </div>
            <ArrowUpRight aria-hidden className="size-10 shrink-0 text-paper transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 sm:size-14" />
          </div>
        </Link>
      )}
    </>
  );
}
