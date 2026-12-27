"use client";
import { useEffect, useRef } from "react";
import { animate } from "animejs";

export default function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!bar.current) return;
    const a = animate(bar.current, { scaleX: [0, 1], duration: 1000, ease: "linear", autoplay: false });
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      a.seek(1000 * Math.min(1, Math.max(0, window.scrollY / Math.max(1, max))));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => { window.removeEventListener("scroll", update); a.revert(); };
  }, []);
  return <div ref={bar} className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-white mix-blend-difference" />;
}
