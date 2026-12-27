"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { createTimeline, splitText, stagger } from "animejs";
import { site } from "@/data/site";
import { useScrub } from "@/hooks/useScrub";

export default function Hero() {
  const h1 = useRef<HTMLHeadingElement>(null);
  const rest = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!h1.current || !rest.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      h1.current.style.opacity = "1"; rest.current.style.opacity = "1"; return;
    }
    const split = splitText(h1.current, { chars: { wrap: "clip" } });
    h1.current.style.opacity = "1";
    const tl = createTimeline({ defaults: { ease: "outExpo" } })
      .add(split.chars, { translateY: ["110%", "0%"], duration: 1000, delay: stagger(35) })
      .add(rest.current, { opacity: [0, 1], translateY: [20, 0], duration: 800 }, "-=500");
    return () => { tl.revert(); split.revert(); };
  }, []);

  const root = useScrub<HTMLElement>((el) =>
    createTimeline({ autoplay: false, defaults: { ease: "linear" } })
      .add(el.querySelector("[data-title]")!, { scale: [1, 0.4], translateY: [0, -90], duration: 1000 }, 0)
      .add(el.querySelector("[data-sub]")!, { opacity: [1, 0], translateY: [0, -60], duration: 450 }, 0)
      .add(el.querySelector("[data-mark]")!, { opacity: [0.05, 0], scale: [1, 1.12], translateY: [0, -50], duration: 750 }, 0)
  );

  return (
    <section ref={root} className="h-[200vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden px-6 pt-14">
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(55% 55% at 82% 30%, rgba(201,185,154,0.12), transparent 70%)" }} />
        <div data-mark aria-hidden className="pointer-events-none absolute end-[6%] top-1/2 hidden -translate-y-1/2 opacity-[0.05] select-none md:block">
          <Image src="/ak-logo-white.webp" alt="" width={360} height={480} priority className="h-auto w-[280px] lg:w-[360px]" />
        </div>
        <div className="relative mx-auto w-full max-w-6xl">
          <div data-title className="origin-left">
            <h1 ref={h1} className="text-6xl font-semibold leading-[0.95] tracking-tighter opacity-0 md:text-9xl">
              {site.name}
            </h1>
          </div>
          <div data-sub>
            <div ref={rest} className="mt-10 max-w-xl opacity-0">
              <p className="text-xl md:text-2xl">{site.tagline}</p>
              <p className="mt-3 text-muted">{site.stats.projects} projects built. Based in Egypt.</p>
              <div className="mt-8 flex gap-3">
                <a href="#projects" className="rounded-full bg-paper px-6 py-3 text-sm font-medium text-ink">See my work</a>
                <a href={site.cv} className="rounded-full border border-paper px-6 py-3 text-sm font-medium">Download CV</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
