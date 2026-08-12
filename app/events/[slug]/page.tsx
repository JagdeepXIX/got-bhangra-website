import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { EVENTS } from "@/lib/events";

const BLACK   = "#0D0D0D";
const PEACOCK = "#005F73";

export function generateStaticParams() {
  return EVENTS.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = EVENTS.find((e) => e.slug === slug);
  return { title: event ? `${event.name} — Got Bhangra?` : "Event — Got Bhangra?" };
}

export default async function EventPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = EVENTS.find((e) => e.slug === slug);
  if (!event) notFound();

  return (
    <div className="min-h-screen" style={{ backgroundColor: BLACK }}>

      {/* Navbar */}
      <header style={{ backgroundColor: BLACK, borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="text-xl font-black tracking-tight"
            style={{ color: PEACOCK }}
          >
            Got Bhangra?
          </Link>
          <Link
            href="/"
            className="text-sm font-medium transition"
            style={{ color: "rgba(255,255,255,0.55)" }}
          >
            ← Back to Home
          </Link>
        </div>
      </header>

      {/* Title */}
      <section className="px-6 pb-10 pt-20">
        <div className="mx-auto max-w-4xl">
          <p
            className="mb-4 text-xs font-bold uppercase tracking-[0.3em]"
            style={{ color: PEACOCK }}
          >
            Performance
          </p>
          <h1 className="text-6xl font-black leading-none tracking-tight text-white md:text-8xl">
            {event.name}
          </h1>
        </div>
      </section>

      {/* Media */}
      <section className="px-6 py-10">
        <div className="mx-auto max-w-4xl">
          {event.youtubeId ? (
            <>
              <div
                className="relative overflow-hidden rounded-2xl"
                style={{ paddingBottom: "56.25%", height: 0 }}
              >
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={`https://www.youtube.com/embed/${event.youtubeId}`}
                  title={event.name}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="mt-4 text-right">
                <a
                  href={`https://www.youtube.com/watch?v=${event.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold hover:underline"
                  style={{ color: PEACOCK }}
                >
                  Watch on YouTube →
                </a>
              </div>
            </>
          ) : event.photos && event.photos.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {event.photos.map((src, i) => (
                <div
                  key={i}
                  className="relative overflow-hidden rounded-2xl"
                  style={{ aspectRatio: "4/3", backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                >
                  <Image
                    src={src}
                    alt={`${event.name} photo ${i + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div
              className="flex h-64 items-center justify-center rounded-2xl"
              style={{
                backgroundColor: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.10)",
              }}
            >
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.3)" }}>
                Coming soon
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Description */}
      <section className="px-6 pb-20 pt-10" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="mx-auto max-w-4xl">
          <p className="text-base leading-8" style={{ color: "rgba(255,255,255,0.65)" }}>
            {event.description}
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="px-6 py-10 text-center text-xs"
        style={{ color: "rgba(255,255,255,0.2)", borderTop: "1px solid rgba(255,255,255,0.08)" }}
      >
        © 2018–{new Date().getFullYear()} Got Bhangra. All rights reserved.
      </footer>
    </div>
  );
}
