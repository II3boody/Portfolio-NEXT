"use client";
import { createTimeline, splitText, stagger } from "animejs";
import { site } from "@/data/site";
import { useScrub } from "@/hooks/useScrub";

export default function About() {
  const ref = useScrub<HTMLElement>((el) => {
    const splits = Array.from(el.querySelectorAll<HTMLElement>("[data-words]")).map((p) => splitText(p, { words: true }));
    const words = splits.flatMap((s) => s.words);
    const tl = createTimeline({ autoplay: false, defaults: { ease: "linear" } })
      .add(words, { opacity: [0.15, 1], duration: 200, delay: stagger(35) });
    return { duration: tl.duration, seek: (t) => tl.seek(t), revert: () => { tl.revert(); splits.forEach((s) => s.revert()); } };
  });

  return (
    <section id="about" ref={ref} className="h-[300vh] bg-bone text-ink">
      <div className="sticky top-0 flex h-screen items-center px-6">
        <div className="mx-auto max-w-5xl space-y-8 text-2xl font-medium leading-tight tracking-tight md:text-5xl">
          {site.about.map((p) => <p key={p} data-words>{p}</p>)}
        </div>
      </div>
    </section>
  );
}
