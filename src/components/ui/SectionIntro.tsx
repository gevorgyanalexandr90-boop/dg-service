import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

type SectionIntroProps = {
  eyebrow: string;
  title: ReactNode;
  body?: ReactNode;
  className?: string;
  align?: "split" | "stack";
  id?: string;
};

/** Consistent section heading: eyebrow, display title, optional supporting copy. */
export function SectionIntro({ eyebrow, title, body, className, align = "split", id }: SectionIntroProps) {
  return (
    <Reveal
      as="header"
      className={cn(
        "grid gap-6",
        align === "split" && "lg:grid-cols-12 lg:items-end lg:gap-10",
        className,
      )}
    >
      <div className={cn(align === "split" && "lg:col-span-7")}>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id} className="mt-5 text-display-md font-medium text-paper">
          {title}
        </h2>
      </div>
      {body && (
        <div
          className={cn(
            "max-w-xl text-base leading-relaxed text-silver sm:text-lg",
            align === "split" && "lg:col-span-5 lg:justify-self-end",
          )}
        >
          {body}
        </div>
      )}
    </Reveal>
  );
}
