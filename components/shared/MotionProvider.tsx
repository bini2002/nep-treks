"use client";

import { MotionConfig } from "framer-motion";
import { type ReactNode } from "react";

/**
 * Wraps the app so every Framer Motion animation automatically shortens
 * to near-instant for visitors with a reduced-motion OS preference.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
