/** Joins class names, skipping falsy values. Kept tiny to avoid an extra dependency. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
