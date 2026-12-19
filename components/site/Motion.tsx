"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

// Honour the visitor's reduced-motion setting for every animation on the site.
export default function Motion({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
