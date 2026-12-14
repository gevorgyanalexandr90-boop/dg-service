"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowUpRight, Check, Timer } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import {
  getCategoryLabel,
  serviceCategories,
  services,
  type ServiceCategoryId,
} from "@/content/services";
import { cn } from "@/lib/cn";

type Filter = "all" | ServiceCategoryId;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All services" },
  ...serviceCategories.map((category) => ({ id: category.id, label: category.label })),
];

export function ServiceCatalog() {
  const [filter, setFilter] = useState<Filter>("all");

  const visible = useMemo(
    () => (filter === "all" ? services : services.filter((service) => service.category === filter)),
    [filter],
  );

  const counts = useMemo(() => {
    const map: Record<Filter, number> = { all: services.length, maintenance: 0, diagnostics: 0, chassis: 0, repair: 0 };
    services.forEach((service) => {
      map[service.category] += 1;
    });
    return map;
  }, []);

  const activeBlurb = serviceCategories.find((category) => category.id === filter)?.blurb;

  return (
    <section aria-labelledby="catalog-title" className="pb-24 sm:pb-32">
      <h2 id="catalog-title" className="sr-only">
        Service catalog
      </h2>

      {/* Category navigation */}
      <div className="sticky top-[4.5rem] z-30 border-b hairline bg-ink/90 backdrop-blur-xl">
        <div className="container-x">
          <LayoutGroup id="catalog-filters">
            <div role="group" aria-label="Filter services by category" className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto py-3">
              {filters.map((item) => {
                const selected = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    aria-controls="catalog-grid"
                    onClick={() => setFilter(item.id)}
                    className={cn(
                      "relative inline-flex min-h-11 shrink-0 items-center gap-2 px-4 font-display text-sm transition-colors",
                      selected ? "text-ink" : "text-silver hover:text-paper",
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId="catalog-filter-pill"
                        className="absolute inset-0 bg-ember"
                        transition={{ type: "spring", stiffness: 420, damping: 38 }}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                    <span className={cn("relative text-xs", selected ? "text-ink/70" : "text-muted")}>
                      {counts[item.id]}
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>
      </div>

      <div className="container-x">
        <p className="mt-10 min-h-6 text-sm text-muted" aria-live="polite">
          {filter === "all"
            ? `Showing all ${services.length} services. Durations are indicative and confirmed at check-in.`
            : `${getCategoryLabel(filter)} — ${activeBlurb ?? ""}`}
        </p>

        <motion.ul id="catalog-grid" layout className="mt-8 grid gap-x-6 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((service) => (
              <motion.li
                key={service.slug}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.article
                  whileHover="hover"
                  className="group relative flex h-full flex-col"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Photo
                      name={service.image}
                      sizes="(min-width: 1280px) 31vw, (min-width: 768px) 48vw, 100vw"
                      zoom
                    />
                    <div className="absolute left-0 top-0 z-10 flex items-center gap-3 bg-ink/85 py-2 pl-3 pr-4 backdrop-blur">
                      <Icon name={service.icon} className="size-4 text-ember" />
                      <span className="font-display text-xs uppercase tracking-[0.16em] text-silver">
                        {getCategoryLabel(service.category)}
                      </span>
                    </div>
                    <motion.span
                      aria-hidden
                      variants={{ hover: { scaleX: 1 } }}
                      initial={{ scaleX: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-x-0 bottom-0 z-10 h-1 origin-left bg-ember"
                    />
                  </div>

                  <div className="flex flex-1 flex-col pt-6">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-2xl font-medium leading-tight">
                        <Link
                          href={`/services/${service.slug}`}
                          className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                        >
                          {service.name}
                        </Link>
                      </h3>
                      <span className="font-display text-sm text-muted">{service.code}</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-silver">{service.description}</p>

                    <ul className="mt-5 space-y-2">
                      {service.benefits.slice(0, 3).map((benefit) => (
                        <li key={benefit} className="flex gap-2.5 text-sm text-paper/90">
                          <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-ember" />
                          {benefit}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-6">
                    <div className="flex items-center justify-between border-t hairline pt-4 text-sm">
                      <span className="inline-flex items-center gap-2 text-silver">
                        <Timer aria-hidden className="size-4" />
                        <span>
                          <span className="sr-only">Estimated duration: </span>
                          {service.duration}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-display font-medium text-paper transition-colors group-hover:text-ember">
                        Details
                        <ArrowUpRight aria-hidden className="size-4" />
                      </span>
                    </div>
                    </div>
                  </div>
                </motion.article>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
