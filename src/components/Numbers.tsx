"use client";
import { createTimeline } from "animejs";
import { numbers } from "@/data/site";
import { useScrub } from "@/hooks/useScrub";

export default function Numbers() {
  const ref = useScrub<HTMLElement>((el) => {
    const tl = createTimeline({ autoplay: false, defaults: { ease: "linear" } });
    el.querySelectorAll<HTMLElement>("[data-item]").forEach((item, i) => {
      const at = i * 280;
      tl.add(item, { opacity: [0, 1], translateY: [60, 0], duration: 220 }, at)
        .add(item.querySelector("[data-n]")!, { "--n": [0, Number(item.dataset.item)], duration: 520, ease: "outCubic" }, at);
    });
    return tl;
  });

  return (
    <section ref={ref} className="h-[300vh] bg-graphite text-paper">
      <div className="sticky top-0 flex h-screen items-center px-6">
        <div className="mx-auto grid w-full max-w-6xl gap-12 md:grid-cols-3">
          {numbers.map((n) => (
            <div key={n.label} data-item={n.value}>
              <span data-n className="num block text-8xl font-semibold tracking-tighter md:text-[9rem]" style={{ "--n": n.value } as React.CSSProperties} />
              <p className="mt-2 max-w-[16rem] text-paper/60">{n.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
