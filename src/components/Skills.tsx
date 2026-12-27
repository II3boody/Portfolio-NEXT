"use client";
import { createTimeline } from "animejs";
import { skills } from "@/data/site";
import { useScrub } from "@/hooks/useScrub";

export default function Skills() {
  const ref = useScrub<HTMLElement>((el) => {
    const tl = createTimeline({ autoplay: false, defaults: { ease: "linear" } });
    el.querySelectorAll<HTMLElement>("[data-row]").forEach((row, i) =>
      tl.add(row, { translateX: i % 2 ? ["-25%", "0%"] : ["0%", "-25%"], duration: 1000 }, 0)
    );
    return tl;
  }, "pass");

  return (
    <section id="skills" ref={ref} className="overflow-hidden bg-bone py-32 text-ink">
      <h2 className="sr-only">Skills</h2>
      {skills.map((g) => (
        <div key={g.group} className="mb-14">
          <p className="mb-3 px-6 text-sm text-ink/60">{g.group}</p>
          <div data-row className="flex w-max gap-12 whitespace-nowrap px-6 text-6xl font-semibold tracking-tighter md:text-9xl">
            {g.items.map((it, i) => (
              <span key={it} className={i % 2 ? "text-transparent [-webkit-text-stroke:1px_#0b0b0c]" : ""}>{it}</span>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
