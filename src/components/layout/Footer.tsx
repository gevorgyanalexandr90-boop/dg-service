import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navigation, site } from "@/content/site";
import { services } from "@/content/services";
import { Wordmark } from "./Wordmark";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t hairline bg-ink pt-20 sm:pt-28">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="max-w-md font-display text-2xl leading-snug text-paper sm:text-3xl">
              Precision care for luxury, performance and everyday vehicles.
            </p>
            <Link
              href="/services"
              className="group mt-8 inline-flex items-center gap-3 border-b border-ember pb-1 font-display text-sm font-medium text-paper transition-colors hover:text-ember"
            >
              Browse the service catalog
              <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="font-display text-xs uppercase tracking-[0.18em] text-muted">Explore</h2>
              <ul className="mt-5 space-y-3">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-sm text-silver transition-colors hover:text-paper">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-xs uppercase tracking-[0.18em] text-muted">Services</h2>
              <ul className="mt-5 space-y-3">
                {services.slice(0, 5).map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-sm text-silver transition-colors hover:text-paper"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="font-display text-xs uppercase tracking-[0.18em] text-muted">Workshop hours</h2>
              <dl className="mt-5 space-y-3 text-sm">
                {site.demoContact.hours.map((row) => (
                  <div key={row.days} className="flex justify-between gap-4 border-b hairline pb-3">
                    <dt className="text-silver">{row.days}</dt>
                    <dd className="text-paper">{row.time}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs leading-relaxed text-muted">
                {site.demoContact.location}
                <br />
                {site.demoContact.email}
              </p>
            </div>
          </nav>
        </div>

        <div className="mt-20 sm:mt-28" aria-hidden>
          <Wordmark size="lg" className="max-w-full" />
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t hairline py-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} DG Service. Frontend portfolio concept — services, hours and testimonials are demo content.</p>
          <p>
            Photography via Unsplash —{" "}
            <Link href="/about#credits" className="text-silver underline-offset-4 transition-colors hover:text-paper hover:underline">
              image credits
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
