import { ButtonLink } from "@/components/ui/ButtonLink";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

export function ClosingCta() {
  return (
    <section aria-labelledby="cta-title" className="grain relative overflow-hidden">
      <Photo name="cityNight" sizes="100vw" overlay="full" />
      <div className="container-x relative z-[2] py-28 sm:py-40">
        <Reveal className="max-w-4xl">
          <p className="eyebrow">Next service</p>
          <h2 id="cta-title" className="mt-6 text-display-lg font-medium">
            Your car, <span className="text-ember">understood.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-silver">
            Find the service that fits — every page lists what&rsquo;s included, common signs to look out for and an
            indicative duration.
          </p>
          <div className="mt-10 flex flex-col gap-3 xs:flex-row">
            <ButtonLink href="/services">Browse services</ButtonLink>
            <ButtonLink href="/vehicles" variant="ghost">
              Vehicles we care for
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
