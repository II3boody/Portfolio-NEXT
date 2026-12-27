"use client";
import { useEffect, useRef } from "react";
import { animate, stagger, onScroll } from "animejs";

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const targets = root.querySelectorAll<HTMLElement>("[data-reveal]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      targets.forEach((t) => (t.style.opacity = "1"));
      return;
    }
    const anim = animate(targets, {
      opacity: [0, 1],
      translateY: [24, 0],
      duration: 700,
      ease: "outCubic",
      delay: stagger(90),
      autoplay: onScroll({ target: root, enter: "bottom-=80 top" }),
    });
    return () => { anim.revert(); };
  }, []);
  return ref;
}
