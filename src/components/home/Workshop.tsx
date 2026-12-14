import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { equipment } from "@/content/site";

export function Workshop() {
  return (
    <section aria-labelledby="workshop-title" className="grain bg-graphite py-24 sm:py-32 lg:py-40">
      <div className="container-x relative z-[2]">
        <SectionIntro
          id="workshop-title"
          eyebrow="Workshop & equipment"
          title={
            <>
              Built for careful work,
              <br className="hidden sm:block" /> equipped for modern cars.
            </>
          }
          body="Ordered bays, full under-car access and diagnostic platforms that speak the language of today’s vehicles."
        />

        <div className="mt-16 grid grid-cols-6 gap-4 sm:gap-6 lg:grid-cols-12">
          <Reveal className="group relative col-span-6 aspect-[16/10] lg:col-span-8 lg:row-span-2 lg:aspect-auto">
            <Photo name="workshopFloor" sizes="(min-width: 1024px) 66vw, 100vw" zoom overlay="soft" />
            <p className="absolute bottom-0 left-0 z-10 max-w-sm bg-ink/80 p-5 text-sm leading-relaxed text-silver backdrop-blur sm:p-6">
              <span className="block font-display text-xs uppercase tracking-[0.18em] text-ember">The floor</span>
              Bright, ordered bays where every tool has a place.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="group relative col-span-3 aspect-square lg:col-span-4 lg:aspect-[4/3]">
            <Photo name="oilChange" sizes="(min-width: 1024px) 33vw, 50vw" zoom />
          </Reveal>
          <Reveal delay={0.2} className="group relative col-span-3 aspect-square lg:col-span-4 lg:aspect-[4/3]">
            <Photo name="bmwWheel" sizes="(min-width: 1024px) 33vw, 50vw" zoom />
          </Reveal>
        </div>

        <ul className="mt-16 grid border-t hairline sm:grid-cols-2 lg:grid-cols-3">
          {equipment.map((item, index) => (
            <Reveal
              as="li"
              key={item.name}
              delay={(index % 3) * 0.08}
              className="group border-b hairline py-8 sm:px-6 sm:odd:pl-0 lg:px-8 lg:odd:pl-8 lg:[&:nth-child(3n+1)]:pl-0"
            >
              <Icon name={item.icon} className="size-7 text-silver transition-colors duration-300 group-hover:text-ember" />
              <h3 className="mt-5 text-xl font-medium">{item.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-silver">{item.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
