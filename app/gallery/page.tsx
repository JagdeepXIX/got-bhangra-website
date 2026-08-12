"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { GALLERY_IMAGES } from "@/lib/gallery";

const BLACK         = "#0D0D0D";
const GOLD_GRADIENT = "linear-gradient(90deg, #A67208 0%, #D4A820 22%, #FBE96A 44%, #FFFAAA 52%, #F0CC40 68%, #C89010 84%, #A67208 100%)";

const goldText: React.CSSProperties = {
  background: GOLD_GRADIENT,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

export default function GalleryPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length)),
    []
  );
  const showNext = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i + 1) % GALLERY_IMAGES.length)),
    []
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, close, showPrev, showNext]);

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50" style={{ backgroundColor: BLACK }}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-xl font-black tracking-tight" style={goldText}>
            Got Bhangra?
          </Link>
          <Link href="/" className="text-sm font-medium text-white/60 transition hover:text-white">
            ← Back to Home
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em]" style={goldText}>Gallery</p>
          <h1 className="max-w-2xl text-5xl font-black leading-tight text-neutral-900 md:text-7xl">
            Got Memories
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-7 text-neutral-500">
            Photos from classes, rehearsals, and performances across Southern California.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {GALLERY_IMAGES.map((src, i) => (
            <button
              key={src}
              onClick={() => setActiveIndex(i)}
              className="group relative block aspect-square overflow-hidden rounded-2xl bg-neutral-100 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <Image
                src={src}
                alt={`Got Bhangra photo ${i + 1}`}
                fill
                className="object-cover transition duration-300 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 px-4 py-10"
          onClick={close}
        >
          <button
            onClick={(e) => { e.stopPropagation(); close(); }}
            className="absolute right-6 top-6 text-3xl font-bold text-white/70 transition hover:text-white"
            aria-label="Close"
          >
            ×
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); showPrev(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-4xl font-bold transition hover:opacity-80 md:left-8"
            style={goldText}
            aria-label="Previous photo"
          >
            ‹
          </button>

          <div className="relative h-[80vh] w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={GALLERY_IMAGES[activeIndex]}
              alt={`Got Bhangra photo ${activeIndex + 1}`}
              fill
              className="object-contain"
              priority
            />
          </div>

          <button
            onClick={(e) => { e.stopPropagation(); showNext(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-4xl font-bold transition hover:opacity-80 md:right-8"
            style={goldText}
            aria-label="Next photo"
          >
            ›
          </button>

          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs font-semibold text-white/40">
            {activeIndex + 1} / {GALLERY_IMAGES.length}
          </p>
        </div>
      )}

      {/* Footer */}
      <footer className="px-6 py-10 text-center text-xs text-neutral-300" style={{ borderTop: "1px solid #f0f0f0" }}>
        © 2018–{new Date().getFullYear()} Got Bhangra. All rights reserved.
      </footer>
    </div>
  );
}
