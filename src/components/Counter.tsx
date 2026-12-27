"use client";
import { useEffect, useRef } from "react";
import { animate, onScroll } from "animejs";

export default function Counter({ to }: { to: number }) {
  const el = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = el.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { node.textContent = `${to}+`; return; }
    const o = { v: 0 };
    const anim = animate(o, {
      v: to, duration: 1600, ease: "outExpo",
      onUpdate: () => { node.textContent = `${Math.round(o.v)}+`; },
      autoplay: onScroll({ target: node }),
    });
    return () => { anim.revert(); };
  }, [to]);
  return <span ref={el}>0+</span>;
}
