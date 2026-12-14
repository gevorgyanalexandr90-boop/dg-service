import Image from "next/image";
import { photos, type PhotoKey } from "@/content/images";
import { cn } from "@/lib/cn";

type PhotoProps = {
  name: PhotoKey;
  sizes: string;
  className?: string;
  imgClassName?: string;
  /** Use for the largest above-the-fold image on a page. */
  eager?: boolean;
  /** Darkening overlay for text legibility. */
  overlay?: "none" | "soft" | "bottom" | "left" | "full";
  /** Scale the photo slightly on hover of the nearest `.group` ancestor. */
  zoom?: boolean;
  alt?: string;
};

const overlays: Record<NonNullable<PhotoProps["overlay"]>, string> = {
  none: "",
  soft: "bg-ink/25",
  bottom: "bg-[linear-gradient(to_top,rgb(11_12_14/0.92)_0%,rgb(11_12_14/0.35)_45%,rgb(11_12_14/0)_75%)]",
  left: "bg-[linear-gradient(to_right,rgb(11_12_14/0.94)_0%,rgb(11_12_14/0.6)_45%,rgb(11_12_14/0.1)_100%)]",
  full: "bg-ink/60",
};

/** Optimized photograph that fills its (relatively positioned) parent. */
export function Photo({
  name,
  sizes,
  className,
  imgClassName,
  eager = false,
  overlay = "none",
  zoom = false,
  alt,
}: PhotoProps) {
  const photo = photos[name];
  return (
    <div className={cn("absolute inset-0 overflow-hidden bg-graphite", className)}>
      <Image
        src={photo.src}
        alt={alt ?? photo.alt}
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        className={cn(
          "object-cover",
          zoom && "transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.06] group-focus-visible:scale-[1.06]",
          imgClassName,
        )}
      />
      {overlay !== "none" && <div aria-hidden className={cn("absolute inset-0", overlays[overlay])} />}
    </div>
  );
}
