"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { getCategoryLabel, services } from "@/content/services";

export function ServiceIndex() {
  const [active, setActive] = useState(0);
  const current = services[active] ?? services[0];

  return (
    <section aria-labelledby="index-title" className="bg-graphite py-24 sm:py-32">
      <div className="container-x">
        <SectionIntro
          id="index-title"
          eyebrow="Services overview"
          title={
            <>
              Ten disciplines.
              <br />
              One standard.
            </>
          }
          body="From routine oil service to diagnosis-led engine repair, each service follows the same structured process and ends with a written summary."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <ol className="border-t hairline lg:col-span-7">
            {services.map((service, index) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 border-b hairline py-5 transition-colors sm:grid-cols-[3.5rem_1fr_9rem_auto] sm:py-6"
                >
                  <span
                    className={`font-display text-sm transition-colors ${active === index ? "text-ember" : "text-muted"}`}
                  >
                    {service.code}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-lg font-medium text-paper transition-transform duration-500 ease-out-expo group-hover:translate-x-2 sm:text-2xl">
                      {service.name}
                    </span>
                    <span className="mt-1 block text-sm text-muted sm:hidden">{getCategoryLabel(service.category)}</span>
                  </span>
                  <span className="hidden text-sm text-muted sm:block">{getCategoryLabel(service.category)}</span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-5 text-silver transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember"
                  />
                </Link>
              </li>
            ))}
          </ol>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden bg-ink">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={current.slug}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Photo name={current.image} sizes="40vw" overlay="bottom" />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-x-0 bottom-0 z-10 p-8">
                  <p className="font-display text-xs uppercase tracking-[0.18em] text-ember">
                    {getCategoryLabel(current.category)} · {current.duration}
                  </p>
                  <p className="mt-3 max-w-sm text-lg leading-snug text-paper">{current.tagline}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
