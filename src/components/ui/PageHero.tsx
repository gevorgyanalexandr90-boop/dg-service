import type { ReactNode } from "react";
import type { PhotoKey } from "@/content/images";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  image: PhotoKey;
  aside?: ReactNode;
};

/** Cinematic page header used by the inner pages. */
export function PageHero({ eyebrow, title, intro, image, aside }: PageHeroProps) {
  return (
    <section className="grain relative flex min-h-[78svh] items-end overflow-hidden bg-ink sm:min-h-[82svh]">
      <Photo name={image} sizes="100vw" eager overlay="left" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-ink)_0%,rgb(11_12_14/0)_55%)]" />
      <div className="container-x relative z-[2] grid gap-10 pb-14 pt-44 sm:pb-20 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-8">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-6 text-display-lg font-medium">{title}</h1>
          <div className="mt-6 max-w-xl text-base leading-relaxed text-silver sm:text-lg">{intro}</div>
        </Reveal>
        {aside && (
          <Reveal delay={0.15} className="lg:col-span-4">
            {aside}
          </Reveal>
        )}
      </div>
    </section>
  );
}
