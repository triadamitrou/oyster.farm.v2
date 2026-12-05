"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Lets its contents ride up or down a little as the page scrolls, by
 * `amount` pixels either side of centre. Neighbours given different
 * amounts drift apart and back together. Off on phones, where the cards
 * sit in a sideways row, and off for reduced motion.
 */
export default function Float({ amount, children }: { amount: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !amount) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wide = window.matchMedia("(min-width: 768px)");
    let frame = 0;
    const update = () => {
      frame = 0;
      if (calm.matches || !wide.matches) {
        el.style.transform = "";
        return;
      }
      const box = el.parentElement!.getBoundingClientRect();
      const vh = window.innerHeight;
      if (box.bottom < -200 || box.top > vh + 200) return;
      const p = Math.max(-1, Math.min(1, (box.top + box.height / 2 - vh / 2) / vh));
      el.style.transform = `translate3d(0, ${(p * amount).toFixed(1)}px, 0)`;
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [amount]);

  return (
    <div ref={ref} className="will-change-transform">
      {children}
    </div>
  );
}
