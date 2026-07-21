"use client";

import { useEffect, useState } from "react";

/**
 * Tracks which section is currently in view so the navbar can highlight the
 * matching link. Uses a single IntersectionObserver across all section ids.
 *
 * The rootMargin biases the "active" band toward the upper third of the
 * viewport, which matches how a reader perceives "the section I'm reading"
 * — the one whose heading has scrolled near the top, not the one at the
 * very bottom edge.
 */
export function useActiveSection(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? "");

  useEffect(() => {
    if (typeof window === "undefined" || sectionIds.length === 0) return;

    const visibility = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibility.set(entry.target.id, entry.intersectionRatio);
        }

        // Pick the most-visible section among those currently intersecting.
        let bestId = "";
        let bestRatio = 0;
        visibility.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestId && bestRatio > 0) {
          setActiveId(bestId);
        }
      },
      {
        // -45% bottom margin keeps the active band near the top of the screen.
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}
