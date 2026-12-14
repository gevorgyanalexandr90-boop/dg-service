import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";

export function AnnouncementBar() {
  const { text, linkLabel, href } = site.announcement;
  return (
    <div className="border-b hairline bg-ink">
      <div className="container-x flex h-10 items-center justify-center gap-3 text-[0.8125rem] text-silver sm:justify-between">
        <p className="truncate">
          <span className="mr-2 inline-block size-1.5 -translate-y-px rounded-full bg-ember align-middle" aria-hidden />
          {text}
        </p>
        <Link
          href={href}
          className="hidden shrink-0 items-center gap-1.5 font-medium text-paper transition-colors hover:text-ember sm:inline-flex"
        >
          {linkLabel}
          <ArrowRight aria-hidden className="size-3.5" />
        </Link>
      </div>
    </div>
  );
}
