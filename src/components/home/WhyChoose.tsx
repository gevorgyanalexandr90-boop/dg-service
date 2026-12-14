import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { pillars } from "@/content/site";

export function WhyChoose() {
  return (
    <section aria-labelledby="why-title" className="relative border-t hairline py-24 sm:py-32 lg:py-40">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="eyebrow">Why DG Service</p>
              <h2 id="why-title" className="mt-6 text-display-md font-medium">
                Confidence comes from <span className="text-ember">method.</span>
              </h2>
              <p className="mt-6 max-w-md leading-relaxed text-silver">
                Premium service isn&rsquo;t marble floors and espresso. It&rsquo;s a process you can follow from the
                moment the car arrives to the moment you drive away.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="group relative mt-10 hidden aspect-[4/3] lg:block">
              <Photo name="suvGarage" sizes="40vw" zoom />
            </Reveal>
          </div>
        </div>

        <ol className="lg:col-span-6 lg:col-start-7">
          {pillars.map((pillar, index) => (
            <Reveal as="li" key={pillar.title} delay={index * 0.05} className="group border-t hairline py-10 first:border-t-0 first:pt-0 sm:py-12">
              <div className="flex items-start gap-6 sm:gap-10">
                <span className="font-display text-5xl font-medium leading-none text-outline transition-colors duration-500 group-hover:text-ember sm:text-7xl">
                  {index + 1}
                </span>
                <div className="pt-1">
                  <Icon name={pillar.icon} className="size-6 text-ember" />
                  <h3 className="mt-4 text-2xl font-medium sm:text-3xl">{pillar.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-silver">{pillar.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
