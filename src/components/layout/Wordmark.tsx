import { cn } from "@/lib/cn";

type WordmarkProps = { className?: string; size?: "sm" | "lg" };

/**
 * DG SERVICE wordmark: a heavy, tightly-set "DG" monogram cut by a forward-raked
 * ember bar (the "rev line"), paired with a wide-tracked SERVICE descriptor.
 */
export function Wordmark({ className, size = "sm" }: WordmarkProps) {
  const lg = size === "lg";
  return (
    <span
      role="img"
      aria-label="DG Service"
      className={cn("inline-flex select-none items-center", lg ? "gap-5" : "gap-2.5", className)}
    >
      <span
        aria-hidden
        className={cn(
          "font-display font-bold leading-none tracking-[-0.08em] text-paper",
          lg ? "text-[clamp(4.5rem,2rem+14vw,15rem)]" : "text-[1.7rem]",
        )}
      >
        DG
      </span>
      <span
        aria-hidden
        className={cn("block shrink-0 -skew-x-[22deg] bg-ember", lg ? "h-[0.62em] w-[0.12em] text-[clamp(4.5rem,2rem+14vw,15rem)]" : "h-6 w-1.5")}
      />
      <span
        aria-hidden
        className={cn(
          "font-display font-medium uppercase leading-none text-silver",
          lg ? "text-[clamp(1.25rem,0.5rem+3.5vw,3.75rem)] tracking-[0.32em]" : "text-[0.7rem] tracking-[0.38em]",
        )}
      >
        Service
      </span>
    </span>
  );
}
