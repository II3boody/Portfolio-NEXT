"use client";
import { createTimeline } from "animejs";
import { projects, type Project } from "@/data/site";
import { useScrub } from "@/hooks/useScrub";

function Panel({ p, last }: { p: Project; last: boolean }) {
  const ref = useScrub<HTMLDivElement>((el) => {
    const tl = createTimeline({ autoplay: false, defaults: { ease: "linear" } })
      .add(el.querySelector("[data-in]")!, { opacity: [0, 1], translateY: [90, 0], duration: 250, ease: "outCubic" }, 0);
    if (!last) tl.add(el.querySelector("[data-out]")!, { scale: [1, 0.9], opacity: [1, 0.1], duration: 250 }, 750);
    else tl.add(el.querySelector("[data-hold]")!, { opacity: [1, 1], duration: 250 }, 750);
    return tl;
  });

  return (
    <div ref={ref} className="h-[230vh]" style={{ background: p.bg, color: p.fg }}>
      <div className="sticky top-0 flex h-screen items-center px-6">
        <div data-out data-hold className="mx-auto w-full max-w-6xl">
          <div data-in>
            {(p.status || p.partner) && (
              <p className="mb-4 flex gap-3 text-sm font-medium">
                {p.status && <span className="rounded-full px-3 py-1" style={{ background: p.accent + "33", color: p.accent }}>{p.status}</span>}
                {p.partner && <span className="py-1 opacity-70">{p.partner}</span>}
              </p>
            )}
            <span className="mb-6 block h-1 w-16 rounded-full" style={{ background: p.accent }} />
            <h3 className={`font-semibold leading-none tracking-tighter ${p.featured ? "text-6xl md:text-9xl" : "text-5xl md:text-8xl"}`}>{p.title}</h3>
            <p className="mt-5 max-w-2xl text-lg opacity-75 md:text-xl">{p.summary}</p>
            <div className="mt-5 flex gap-5 text-sm font-medium">
              {p.live && <a href={p.live} className="underline underline-offset-4">Live demo</a>}
              {p.docs && <a href={p.docs} className="underline underline-offset-4">API docs</a>}
              {p.repo && <a href={p.repo} className="underline underline-offset-4">GitHub</a>}
            </div>
            <dl className="mt-10 grid gap-6 text-sm md:grid-cols-3">
              <div><dt className="mb-1 font-semibold">The problem</dt><dd className="opacity-75">{p.problem}</dd></div>
              <div><dt className="mb-1 font-semibold">What I built</dt><dd className="opacity-75">{p.built}</dd></div>
              <div><dt className="mb-1 font-semibold">Challenge I solved</dt><dd className="opacity-75">{p.challenge}</dd></div>
            </dl>
            <div className="mt-8 flex flex-wrap gap-2">
              {p.stack.map((s) => <span key={s} className="rounded-full border px-3 py-1 text-xs" style={{ borderColor: p.accent + "66" }}>{s}</span>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <h2 className="sr-only">Projects</h2>
      {projects.map((p, i) => <Panel key={p.title} p={p} last={i === projects.length - 1} />)}
    </section>
  );
}
