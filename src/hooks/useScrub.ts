"use client";
import { useEffect, useRef } from "react";

type Scrubbable = { duration: number; seek: (ms: number) => unknown; revert: () => unknown };

type Mode = "pin" | "pass" | "reach";
const clamp = (n: number) => Math.min(1, Math.max(0, n));

export function useScrub<T extends HTMLElement>(build: (root: T) => Scrubbable, mode: Mode = "pin") {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const anim = build(root);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      anim.revert();
      return;
    }

    let target = 0, current = 0, raf = 0;
    const measure = () => {
      const r = root.getBoundingClientRect();
      const vh = window.innerHeight;
      if (mode === "pin") target = clamp(-r.top / Math.max(1, r.height - vh));
      else if (mode === "reach") target = clamp(1 - r.top / vh);
      else target = clamp((vh - r.top) / (vh + r.height));
    };
    const render = () => anim.seek(anim.duration * current);
    const tick = () => {
      current += (target - current) * 0.14;
      if (Math.abs(target - current) < 0.0005) { current = target; raf = 0; }
      else raf = requestAnimationFrame(tick);
      render();
    };
    const onScroll = () => { measure(); if (!raf) raf = requestAnimationFrame(tick); };

    measure(); current = target; render();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      anim.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ref;
}
