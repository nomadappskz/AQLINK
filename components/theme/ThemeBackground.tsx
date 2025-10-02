// components/theme/ThemeBackground.tsx
"use client";

import React from "react";
import type { Theme } from "@/data/types";

export default function ThemeBackground({ theme }: { theme: Theme }) {
  if (!theme || theme.kind === "none") return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_10%,#f7fbfb,transparent),linear-gradient(#ffffff,#f6faf9)] dark:bg-[radial-gradient(80%_60%_at_50%_10%,#0f1c1c,transparent),linear-gradient(#0b1414,#0e1818)]"
      style={{
        maskImage:
          "vignette" in theme && theme.vignette
            ? `radial-gradient(ellipse at 50% 20%, black ${Math.max(
                0,
                1 - theme.vignette
              )}, transparent)`
            : undefined,
        WebkitMaskImage:
          "vignette" in theme && theme.vignette
            ? `radial-gradient(ellipse at 50% 20%, black ${Math.max(
                0,
                1 - theme.vignette
              )}, transparent)`
            : undefined,
      }}
    />
  );
}