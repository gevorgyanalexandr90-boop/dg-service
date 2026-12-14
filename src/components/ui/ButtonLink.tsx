import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "light";
  className?: string;
  icon?: boolean;
};

const variants = {
  primary: "bg-ember text-ink hover:bg-paper",
  ghost: "border border-paper/25 text-paper hover:border-paper hover:bg-paper hover:text-ink",
  light: "bg-paper text-ink hover:bg-ember",
};

export function ButtonLink({ href, children, variant = "primary", className, icon = true }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group/btn inline-flex min-h-12 items-center justify-between gap-6 px-6 py-3 font-display text-sm font-medium tracking-wide transition-colors duration-300",
        variants[variant],
        className,
      )}
    >
      <span>{children}</span>
      {icon && (
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
        />
      )}
    </Link>
  );
}
