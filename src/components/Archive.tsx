"use client";
import { useEffect, useRef } from "react";
import { createTimeline } from "animejs";
import { site } from "@/data/site";
import { useScrub } from "@/hooks/useScrub";

export default function Archive() {
  const ref = useScrub<HTMLElement>((el) =>
    createTimeline({ autoplay: false, defaults: { ease: "linear" } })
      .add(el.querySelector("[data-text]")!, { opacity: [0, 1], translateY: [50, 0], duration: 250, ease: "outCubic" }, 0)
      .add(el.querySelector("[data-frame]")!, { scale: [0.7, 1], opacity: [0.1, 1], translateY: [120, 0], duration: 500, ease: "outCubic" }, 100)
      .add(el.querySelector("[data-hold]")!, { opacity: [1, 1], duration: 400 }, 600)
  );

  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const b = box.current, f = frame.current;
    if (!b || !f) return;
    const fit = () => { f.style.transform = `scale(${b.clientWidth / 1280})`; };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(b);
    return () => ro.disconnect();
  }, []);

  return (
    <section ref={ref} className="h-[250vh]">
      <div data-hold className="sticky top-0 flex h-screen items-center px-6">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-[1fr_1.8fr]">
          <div data-text>
            <h2 className="text-4xl font-semibold leading-none tracking-tighter md:text-6xl">Where it started</h2>
            <p className="mt-5 text-muted">My first portfolio, built with HTML, CSS and JavaScript. It&apos;s still live if you want to see how far the work has come.</p>
            <div className="mt-6 flex gap-5 text-sm font-medium">
              <a href={site.oldPortfolio} className="underline underline-offset-4">Open the old portfolio</a>
              <a href={site.oldPortfolioRepo} className="underline underline-offset-4">Source</a>
            </div>
          </div>
          <div data-frame className="overflow-hidden rounded-xl border border-line bg-black">
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="size-2.5 rounded-full bg-line" /><span className="size-2.5 rounded-full bg-line" /><span className="size-2.5 rounded-full bg-line" />
              <span className="ml-3 truncate text-xs text-muted">ii3boody.github.io/portfolio</span>
            </div>
            <div ref={box} className="aspect-[16/10] overflow-hidden bg-black">
              <iframe ref={frame} src={site.oldPortfolio} title="Previous portfolio" loading="lazy" tabIndex={-1}
                className="pointer-events-none h-[800px] w-[1280px] origin-top-left border-0" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
