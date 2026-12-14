"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation } from "@/content/site";
import { services } from "@/content/services";
import { cn } from "@/lib/cn";
import { AnnouncementBar } from "./AnnouncementBar";
import { Wordmark } from "./Wordmark";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  // Lock page scroll and support Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Close the menu if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const solid = scrolled || open;

  return (
    <div className="fixed inset-x-0 top-0 z-50">
      <motion.div
        initial={false}
        animate={{ height: solid ? 0 : "auto", opacity: solid ? 0 : 1 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="overflow-hidden"
      >
        <AnnouncementBar />
      </motion.div>

      <header
        className={cn(
          "relative z-20 border-b transition-[background-color,border-color,backdrop-filter] duration-500",
          solid ? "hairline bg-ink/85 backdrop-blur-xl" : "border-transparent bg-transparent",
        )}
      >
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-6">
          <Link href="/" className="relative z-10 -m-2 p-2" aria-label="DG Service — home" onClick={() => setOpen(false)}>
            <Wordmark />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navigation.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative px-4 py-2 font-display text-sm tracking-wide transition-colors",
                        active ? "text-paper" : "text-silver hover:text-paper",
                      )}
                    >
                      {item.label}
                      {active && (
                        <motion.span
                          layoutId="nav-indicator"
                          className="absolute inset-x-4 -bottom-0.5 h-px bg-ember"
                          transition={{ type: "spring", stiffness: 420, damping: 36 }}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/services"
              className="hidden min-h-11 items-center gap-2 bg-ember px-5 font-display text-sm font-medium text-ink transition-colors hover:bg-paper md:inline-flex"
            >
              Explore services
              <ArrowUpRight aria-hidden className="size-4" />
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="relative z-10 inline-flex size-11 items-center justify-center border hairline text-paper transition-colors hover:border-paper lg:hidden"
              aria-expanded={open}
              aria-controls={menuId}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            key="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 bottom-0 top-[4.5rem] z-10 overflow-y-auto bg-ink lg:hidden"
          >
            <div className="container-x flex min-h-full flex-col justify-between gap-12 py-10">
              <nav aria-label="Mobile">
                <ul className="space-y-1">
                  {navigation.map((item, index) => {
                    const active = isActive(pathname, item.href);
                    return (
                      <motion.li
                        key={item.href}
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.12 + index * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className="group flex items-baseline justify-between gap-4 border-b hairline py-4"
                        >
                          <span
                            className={cn(
                              "font-display text-[clamp(2.25rem,10vw,3.5rem)] font-medium leading-none tracking-tight transition-colors",
                              active ? "text-ember" : "text-paper group-hover:text-ember",
                            )}
                          >
                            {item.label}
                          </span>
                          <span className="font-display text-xs text-muted">0{index + 1}</span>
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <p className="eyebrow">Popular services</p>
                <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3 xs:grid-cols-2">
                  {services.slice(0, 6).map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        onClick={() => setOpen(false)}
                        className="text-sm text-silver transition-colors hover:text-paper"
                      >
                        {service.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
