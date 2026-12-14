"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/** Client-side providers. Animations respect the user's reduced-motion preference. */
export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
