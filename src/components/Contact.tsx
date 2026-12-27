"use client";
import Image from "next/image";
import { createTimeline } from "animejs";
import { site } from "@/data/site";
import { useScrub } from "@/hooks/useScrub";

export default function Contact() {
  const ref = useScrub<HTMLElement>((el) =>
    createTimeline({ autoplay: false, defaults: { ease: "linear" } })
      .add(el.querySelector("[data-h]")!, { scale: [0.55, 1], opacity: [0, 1], duration: 600, ease: "outCubic" }, 0)
      .add(el.querySelector("[data-c]")!, { opacity: [0, 1], translateY: [40, 0], duration: 400 }, 600),
    "reach"
  );

  return (
    <section id="contact" ref={ref} className="flex min-h-screen flex-col justify-between bg-graphite px-6 pb-10 pt-24 text-paper">
      <div className="mx-auto my-auto w-full max-w-6xl">
        <h2 data-h className="origin-left text-6xl font-semibold leading-[0.95] tracking-tighter md:text-9xl">
          Let&rsquo;s build something together.
        </h2>
        <div data-c className="mt-12">
          <p className="max-w-xl text-lg text-paper/60">
            I&rsquo;m open to internships, junior roles and freelance projects. I usually reply within 24 hours.
          </p>
          <a href={`mailto:${site.email}`} className="mt-6 inline-block break-all text-2xl text-sand font-medium underline underline-offset-8 md:text-4xl">{site.email}</a>
          <div className="mt-8 flex gap-6 text-paper/60">
            <a href={site.github} className="hover:text-paper">GitHub</a>
            <a href={site.linkedin} className="hover:text-paper">LinkedIn</a>
          </div>
        </div>
      </div>

      <footer className="mx-auto mt-16 flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-sm text-paper/50">
        <a href="#" aria-label={`${site.name}, back to top`} className="flex items-center gap-3 transition-opacity hover:opacity-100">
          <Image src="/ak-logo-white.webp" alt="AK logo" width={20} height={27} className="h-[27px] w-5 opacity-80" />
          <span className="text-paper/80">{site.name}</span>
        </a>
        <p>&copy; 2026 {site.name}</p>
      </footer>
    </section>
  );
}
