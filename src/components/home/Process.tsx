"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { processSteps } from "@/content/site";

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section id="process" aria-labelledby="process-title" className="py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <SectionIntro
          id="process-title"
          eyebrow="Maintenance process"
          title="Five steps. No surprises."
          body="The same sequence applies to every visit, so you always know where your car is and what happens next."
        />

        <ol ref={ref} className="relative mt-20 grid gap-12 lg:grid-cols-5 lg:gap-8">
          {/* Track: vertical on mobile, horizontal on desktop */}
          <span aria-hidden className="absolute bottom-2 left-[0.6875rem] top-2 w-px bg-line lg:hidden" />
          <motion.span
            aria-hidden
            style={{ scaleY: progress }}
            className="absolute bottom-2 left-[0.6875rem] top-2 w-px origin-top bg-ember lg:hidden"
          />
          <span aria-hidden className="absolute left-0 right-0 top-[0.6875rem] hidden h-px bg-line lg:block" />
          <motion.span
            aria-hidden
            style={{ scaleX: progress }}
            className="absolute left-0 right-0 top-[0.6875rem] hidden h-px origin-left bg-ember lg:block"
          />

          {processSteps.map((step, index) => (
            <motion.li
              key={step.title}
              className="relative pl-12 lg:pl-0 lg:pt-14"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.8, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <span
                aria-hidden
                className="absolute left-0 top-0 flex size-[1.375rem] items-center justify-center border border-ember bg-ink"
              >
                <span className="size-1.5 bg-ember" />
              </span>
              <p className="font-display text-sm text-muted">Step {index + 1}</p>
              <h3 className="mt-3 text-2xl font-medium leading-tight">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-silver">{step.body}</p>
              <p className="mt-5 border-t hairline pt-4 font-display text-xs uppercase tracking-[0.14em] text-paper/80">
                {step.detail}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
