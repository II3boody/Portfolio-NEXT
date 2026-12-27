"use client";
import { useReveal } from "@/hooks/useReveal";

export default function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  const ref = useReveal<HTMLElement>();
  return (
    <section id={id} ref={ref} className="mx-auto max-w-6xl px-6 py-28 scroll-mt-12">
      <h2 data-reveal className="mb-12 text-4xl font-semibold tracking-tight opacity-0 md:text-6xl">{title}</h2>
      {children}
    </section>
  );
}
