import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { photoCredits } from "@/content/images";
import { aboutChapters, equipment, processSteps, values } from "@/content/site";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "About",
  description:
    "The philosophy behind DG Service: precision, transparency and craft — a structured, specification-led approach to automotive care.",
  alternates: { canonical: "/about" },
};

const approach = [
  { title: "Listen", body: "Every visit starts with your account of the car — symptoms, habits, priorities.", icon: "message" as const },
  { title: "Measure", body: "Inspection and diagnostic data replace assumptions before anything is recommended.", icon: "gauge" as const },
  { title: "Explain", body: "Findings are prioritized and explained in plain language, with options.", icon: "eye" as const },
  { title: "Deliver", body: "Approved work is carried out to specification, checked and documented.", icon: "handshake" as const },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About DG Service"
        image="greyCoupe"
        title={
          <>
            Built on method,
            <br />
            <span className="text-ember">driven by detail.</span>
          </>
        }
        intro="DG Service is a premium automotive service concept shaped by one belief: owners deserve to understand their cars — and the work done on them."
      />

      {/* Philosophy */}
      <section aria-labelledby="philosophy-title" className="py-24 sm:py-32 lg:py-40">
        <div className="container-x">
          <Reveal>
            <p id="philosophy-title" className="eyebrow">
              Philosophy
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <blockquote className="mt-10 max-w-6xl text-[clamp(1.875rem,1rem+3.6vw,4.5rem)] font-display font-medium leading-[1.05] tracking-tight">
              A car tells you everything, if you know how to listen.{" "}
              <span className="text-silver/45">
                Our job is to translate what it&rsquo;s saying into decisions you can make with confidence.
              </span>
            </blockquote>
          </Reveal>
          <div className="mt-20 grid gap-10 border-t hairline pt-10 sm:grid-cols-3">
            {[
              { label: "Founded on", value: "Diagnosis before parts" },
              { label: "Measured by", value: "Clarity at handover" },
              { label: "Guided by", value: "Manufacturer specification" },
            ].map((item, index) => (
              <Reveal key={item.label} delay={index * 0.08}>
                <p className="font-display text-xs uppercase tracking-[0.18em] text-muted">{item.label}</p>
                <p className="mt-3 font-display text-2xl text-paper">{item.value}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Chapters: quality & workshop */}
      {aboutChapters.map((chapter, index) => {
        const reversed = index % 2 === 1;
        return (
          <section
            key={chapter.kicker}
            aria-labelledby={`chapter-${index}`}
            className={cn("border-t hairline", index === 0 ? "bg-graphite" : "bg-ink")}
          >
            <div className="grid lg:grid-cols-2">
              <Reveal className={cn("group relative min-h-[22rem] sm:min-h-[30rem] lg:min-h-[44rem]", reversed && "lg:order-2")}>
                <Photo name={chapter.image} sizes="(min-width: 1024px) 50vw, 100vw" zoom />
              </Reveal>
              <div className="flex items-center">
                <Reveal delay={0.1} className="w-full px-[clamp(1rem,0.4rem+3vw,3.5rem)] py-16 sm:py-24 lg:px-20">
                  <p className="eyebrow">{chapter.kicker}</p>
                  <h2 id={`chapter-${index}`} className="mt-6 max-w-lg text-display-md font-medium">
                    {chapter.title}
                  </h2>
                  <p className="mt-6 max-w-lg text-lg leading-relaxed text-silver">{chapter.body}</p>
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}

      {/* Professional approach */}
      <section aria-labelledby="approach-title" className="border-t hairline py-24 sm:py-32">
        <div className="container-x">
          <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow">Professional approach</p>
              <h2 id="approach-title" className="mt-6 text-display-md font-medium">
                Listen. Measure. Explain. Deliver.
              </h2>
            </div>
            <p className="max-w-md text-silver lg:col-span-5 lg:justify-self-end">
              Four verbs that shape a {processSteps.length}-step visit — and every conversation in between.
            </p>
          </Reveal>
          <ol className="mt-16 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * 0.08} className="group bg-ink p-8 transition-colors duration-500 hover:bg-graphite">
                <div className="flex items-center justify-between">
                  <Icon name={step.icon} className="size-7 text-ember" />
                  <span className="font-display text-sm text-muted">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-14 text-3xl font-medium">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-silver">{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Equipment & technology */}
      <section aria-labelledby="tech-title" className="grain relative overflow-hidden border-t hairline">
        <Photo name="engineBayAmg" sizes="100vw" overlay="full" />
        <div className="container-x relative z-[2] grid gap-14 py-24 sm:py-32 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Equipment &amp; technology</p>
            <h2 id="tech-title" className="mt-6 text-display-md font-medium">
              Modern cars speak in data.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-silver">
              The workshop concept pairs experienced hands with tools that can read, test and calibrate today&rsquo;s
              vehicle systems.
            </p>
          </Reveal>
          <ul className="grid gap-x-10 lg:col-span-7 sm:grid-cols-2">
            {equipment.map((item, index) => (
              <Reveal as="li" key={item.name} delay={(index % 2) * 0.08} className="flex gap-5 border-t hairline py-6">
                <Icon name={item.icon} className="mt-1 size-6 shrink-0 text-ember" />
                <div>
                  <h3 className="text-lg font-medium">{item.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-silver">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-title" className="py-24 sm:py-32 lg:py-40">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">Brand values</p>
            <h2 id="values-title" className="sr-only">
              Brand values
            </h2>
          </Reveal>
          <ul className="mt-12">
            {values.map((value, index) => (
              <Reveal
                as="li"
                key={value.title}
                delay={index * 0.05}
                className="group grid items-baseline gap-3 border-t hairline py-8 last:border-b sm:grid-cols-12 sm:gap-10 sm:py-10"
              >
                <span className="font-display text-[clamp(2.5rem,1.2rem+5vw,6rem)] font-medium leading-none tracking-tight text-paper transition-colors duration-500 group-hover:text-ember sm:col-span-7">
                  {value.title}
                </span>
                <p className="max-w-md leading-relaxed text-silver sm:col-span-5">{value.body}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-16 flex flex-col gap-3 xs:flex-row">
            <ButtonLink href="/services">Explore services</ButtonLink>
            <ButtonLink href="/vehicles" variant="ghost">
              Vehicles we care for
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      {/* Credits */}
      <section id="credits" aria-labelledby="credits-title" className="scroll-mt-28 border-t hairline bg-graphite py-16">
        <div className="container-x">
          <h2 id="credits-title" className="font-display text-xs uppercase tracking-[0.18em] text-muted">
            Image credits
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-silver">
            Photography is used under the Unsplash License. Thank you to the photographers below.
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {photoCredits.map((photo) => (
              <li key={photo.credit}>
                <a
                  href={photo.page}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-silver underline-offset-4 transition-colors hover:text-paper hover:underline"
                >
                  {photo.credit}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
