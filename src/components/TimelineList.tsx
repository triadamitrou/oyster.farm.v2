"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * The timeline's list. It marks whichever entry is crossing the middle of
 * the screen with data-on, so its dot can grow and brighten, and unmarks
 * it once the page has moved on.
 */
export default function TimelineList({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) (e.target as HTMLElement).dataset.on = String(e.isIntersecting);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    el.querySelectorAll(":scope > li").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  return (
    <ol ref={ref} className={className}>
      {children}
    </ol>
  );
}
