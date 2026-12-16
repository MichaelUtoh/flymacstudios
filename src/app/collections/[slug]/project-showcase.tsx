"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const stillImage = "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1400&q=85";
const sampleVideo = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

export default function ProjectShowcase({ collectionTitle }: { collectionTitle: string }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <section className="mx-auto max-w-7xl px-6 py-10 md:py-16" aria-label={`${collectionTitle} projects`}>
      <article className="grid gap-8 border-b border-gray-100 pb-10 dark:border-white/10 md:grid-cols-2 md:gap-12 md:pb-16">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group relative aspect-video w-full overflow-hidden rounded-sm bg-charcoal text-left focus:outline-none focus:ring-2 focus:ring-charcoal focus:ring-offset-4 dark:focus:ring-white dark:focus:ring-offset-dark-bg"
          aria-label="Play sample project video"
        >
          <Image src={stillImage} alt="Placeholder still for the sample project video" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
          <span className="absolute inset-0 flex items-center justify-center bg-black/15 transition-colors group-hover:bg-black/30" aria-hidden="true">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/80 bg-black/30 text-white backdrop-blur-sm">
              <svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-6 w-6"><path d="M8 5v14l11-7z" /></svg>
            </span>
          </span>
        </button>
        <div className="flex flex-col justify-center">
          <p className="text-xs uppercase tracking-[0.2em] text-soft-gray dark:text-white/50">Sample project · Replace with your work</p>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-charcoal dark:text-white md:text-4xl">A Story From Above</h2>
          <p className="mt-4 leading-relaxed text-soft-gray dark:text-white/70">A placeholder project description. Use this space to share the story behind the shoot, the location, and the creative approach.</p>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-gray-100 pt-5 text-sm dark:border-white/10">
            <div><dt className="text-soft-gray dark:text-white/50">Type</dt><dd className="mt-1 text-charcoal dark:text-white">{collectionTitle} film</dd></div>
            <div><dt className="text-soft-gray dark:text-white/50">Year</dt><dd className="mt-1 text-charcoal dark:text-white">2025</dd></div>
          </dl>
          <p className="mt-6 text-sm text-soft-gray dark:text-white/50">Select the image to watch the sample video.</p>
        </div>
      </article>

      {isOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label="Sample project video"
          onMouseDown={(event) => { if (event.target === event.currentTarget) setIsOpen(false); }}
        >
          <button type="button" onClick={() => setIsOpen(false)} className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-3xl leading-none text-white transition-colors hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white" aria-label="Close video">×</button>
          <video className="max-h-full w-full max-w-6xl bg-black" controls autoPlay playsInline>
            <source src={sampleVideo} type="video/mp4" />
            Your browser does not support embedded video.
          </video>
        </div>
      )}
    </section>
  );
}
