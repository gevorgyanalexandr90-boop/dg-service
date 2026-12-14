"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { demoTestimonials } from "@/content/site";
import { cn } from "@/lib/cn";

export function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const count = demoTestimonials.length;

  const goTo = useCallback((next: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(count - 1, next));
    const slide = track.children[clamped] as HTMLElement | undefined;
    if (!slide) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: reduce ? "auto" : "smooth" });
  }, [count]);

  // Keep the active index in sync with native swiping / scrolling.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const slides = Array.from(track.children) as HTMLElement[];
        const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
        if (atEnd) {
          setIndex(slides.length - 1);
          return;
        }
        let closest = 0;
        let distance = Number.POSITIVE_INFINITY;
        slides.forEach((slide, position) => {
          const delta = Math.abs(slide.offsetLeft - track.offsetLeft - track.scrollLeft);
          if (delta < distance) {
            distance = delta;
            closest = position;
          }
        });
        setIndex(closest);
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", onScroll);
    };
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
    }
  };

  return (
    <section aria-labelledby="testimonials-title" className="overflow-hidden border-t hairline bg-ink py-24 sm:py-32">
      <div className="container-x">
        <Reveal className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Client experience</p>
            <h2 id="testimonials-title" className="mt-6 text-display-md font-medium">
              What a good visit sounds like.
            </h2>
            <p className="mt-4 inline-flex items-center gap-2 border border-ember/40 px-3 py-1.5 text-xs text-silver">
              <span className="size-1.5 bg-ember" aria-hidden />
              Demo testimonials — illustrative content for this portfolio concept, not real reviews.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="mr-2 font-display text-sm text-muted" aria-live="polite">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              disabled={index === 0}
              aria-label="Previous testimonial"
              className="inline-flex size-12 items-center justify-center border hairline text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink disabled:pointer-events-none disabled:opacity-30"
            >
              <ArrowLeft aria-hidden className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              disabled={index === count - 1}
              aria-label="Next testimonial"
              className="inline-flex size-12 items-center justify-center border hairline text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink disabled:pointer-events-none disabled:opacity-30"
            >
              <ArrowRight aria-hidden className="size-5" />
            </button>
          </div>
        </Reveal>

        <div
          ref={trackRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Demo testimonials"
          tabIndex={0}
          onKeyDown={onKeyDown}
          className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 sm:gap-6"
        >
          {demoTestimonials.map((item, position) => (
            <figure
              key={item.name}
              aria-roledescription="slide"
              aria-label={`${position + 1} of ${count}`}
              className={cn(
                "flex min-w-0 shrink-0 basis-[88%] snap-start flex-col justify-between gap-12 border hairline p-7 transition-colors duration-500 sm:basis-[70%] sm:p-10 lg:basis-[48%]",
                position === index ? "bg-graphite" : "bg-transparent",
              )}
            >
              <Quote aria-hidden className="size-8 text-ember" strokeWidth={1.5} />
              <blockquote className="font-display text-xl leading-snug text-paper sm:text-2xl">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="flex items-center justify-between gap-4 border-t hairline pt-5 text-sm">
                <span className="text-paper">{item.name}</span>
                <span className="text-muted">{item.vehicle} · Demo</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
