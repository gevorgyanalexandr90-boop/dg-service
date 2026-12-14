"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Photo } from "@/components/ui/Photo";

const headline = ["Precision care", "for machines", "that matter."];

const readout = [
  { label: "Diagnostics", value: "Root cause first" },
  { label: "Estimates", value: "Approved before work" },
  { label: "Handover", value: "Written summary" },
];

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} aria-labelledby="hero-title" className="grain relative flex min-h-[100svh] overflow-hidden bg-ink">
      <motion.div className="absolute inset-0" style={{ y: imageY, scale: imageScale }}>
        <Photo name="heroTaillights" sizes="100vw" eager overlay="left" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-ink)_0%,rgb(11_12_14/0)_45%)]" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container-x relative z-10 flex flex-col justify-end pb-14 pt-40 sm:pb-20 lg:pb-24"
      >
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
        >
          Automotive service &amp; maintenance
        </motion.p>

        <h1 id="hero-title" className="mt-6 text-display-xl font-medium text-paper">
          {headline.map((line, index) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block"
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.1, delay: 0.3 + index * 0.12, ease }}
              >
                {index === 2 ? (
                  <>
                    that <span className="text-ember">matter.</span>
                  </>
                ) : (
                  line
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <motion.div
            className="lg:col-span-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75, ease }}
          >
            <p className="max-w-xl text-base leading-relaxed text-silver sm:text-lg">
              Maintenance, diagnostics and repair for luxury, performance and everyday vehicles — planned around
              measured findings, clear estimates and work done to specification.
            </p>
            <div className="mt-8 flex flex-col gap-3 xs:flex-row">
              <ButtonLink href="/services">Explore services</ButtonLink>
              <ButtonLink href="#process" variant="ghost" icon={false}>
                How we work
              </ButtonLink>
            </div>
          </motion.div>

          <motion.dl
            className="hidden border-l hairline lg:col-span-4 lg:col-start-9 lg:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            {readout.map((row) => (
              <div key={row.label} className="flex items-baseline justify-between gap-6 border-b hairline py-3 pl-6 last:border-b-0">
                <dt className="font-display text-xs uppercase tracking-[0.18em] text-muted">{row.label}</dt>
                <dd className="text-sm text-paper">{row.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <a
          href="#intro"
          className="group mt-14 hidden items-center gap-3 self-start text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-paper sm:inline-flex"
        >
          <span className="relative flex h-9 w-5 justify-center rounded-full border border-paper/30">
            <motion.span
              className="mt-1.5 block h-2 w-px bg-ember"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
          Scroll
          <ArrowDown aria-hidden className="size-3.5 transition-transform group-hover:translate-y-0.5" />
        </a>
      </motion.div>
    </section>
  );
}
