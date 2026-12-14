import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/content/services";

export function BrandIntro() {
  const ticker = [...services, ...services];
  return (
    <section id="intro" aria-labelledby="intro-title" className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-8">
          <p className="eyebrow">The DG approach</p>
          <h2 id="intro-title" className="mt-8 text-[clamp(1.75rem,1rem+2.6vw,3.25rem)] font-medium leading-[1.12] text-paper">
            We treat every car the way its engineers intended —{" "}
            <span className="text-silver/55">
              measured before it&rsquo;s judged, explained before it&rsquo;s repaired, and checked before it&rsquo;s
              returned.
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col justify-end gap-6 text-silver lg:col-span-4">
          <p className="leading-relaxed">
            DG Service brings the discipline of performance motorsport to everyday ownership. Structured inspections,
            diagnostic data and manufacturer specifications guide each visit — whether it&rsquo;s a scheduled service on
            a family SUV or a pre-track check on a coupe.
          </p>
          <p className="leading-relaxed">
            The result is simple: you know what was done, why it mattered, and what comes next.
          </p>
        </Reveal>
      </div>

      <div className="container-x mt-20 grid grid-cols-12 gap-4 sm:gap-6">
        <Reveal className="group relative col-span-12 aspect-[16/10] sm:col-span-7 sm:aspect-[4/3]">
          <Photo name="mechanicEngine" sizes="(min-width: 640px) 58vw, 100vw" zoom />
          <span className="absolute bottom-4 left-4 z-10 bg-ink/70 px-3 py-1.5 font-display text-[0.7rem] uppercase tracking-[0.18em] text-silver backdrop-blur">
            Hands-on, data-led
          </span>
        </Reveal>
        <Reveal
          delay={0.15}
          className="group relative col-span-8 col-start-5 aspect-[4/5] sm:col-span-5 sm:col-start-auto sm:mt-24"
        >
          <Photo name="engineCloseup" sizes="(min-width: 640px) 42vw, 66vw" zoom />
        </Reveal>
      </div>

      <div aria-hidden className="mt-24 flex overflow-hidden border-y hairline py-6 sm:mt-32">
        <div className="flex w-max shrink-0 animate-marquee items-center gap-10 pr-10">
          {ticker.map((service, index) => (
            <span key={`${service.slug}-${index}`} className="flex items-center gap-10">
              <span className="whitespace-nowrap font-display text-2xl font-medium text-outline sm:text-4xl">
                {service.name}
              </span>
              <span className="size-2 shrink-0 rotate-45 bg-ember" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
