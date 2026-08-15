import Image from "next/image";
import { EVENTS } from "@/lib/events";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

const BLACK         = "#0D0D0D";
const GOLD_GRADIENT = "linear-gradient(90deg, #A67208 0%, #D4A820 22%, #FBE96A 44%, #FFFAAA 52%, #F0CC40 68%, #C89010 84%, #A67208 100%)";

const goldText: React.CSSProperties = {
  background: GOLD_GRADIENT,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

export const metadata = {
  title: "Events — Got Bhangra?",
};

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="black">
      <path d="M8 5.5v13l11-6.5-11-6.5Z" />
    </svg>
  );
}

export default function EventsPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: BLACK }}>

      <Navbar />

      {/* Hero */}
      <section className="px-6 py-20" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em]" style={goldText}>Events</p>
          <h1 className="max-w-2xl text-5xl font-black leading-tight text-white md:text-7xl">
            Competitions & Performances
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-7 text-white/50">
            A look back at the stages we&apos;ve competed on and performed at — from junior
            competitions to touring with major Punjabi artists.
          </p>
        </div>
      </section>

      {/* Events grid */}
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {EVENTS.map((event) => {
            const card = (
              <div
                className="overflow-hidden rounded-3xl transition group-hover:-translate-y-1"
                style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}
              >
                <div className="relative aspect-video w-full bg-neutral-900">
                  {event.youtubeId ? (
                    <>
                      <Image
                        src={`https://img.youtube.com/vi/${event.youtubeId}/hqdefault.jpg`}
                        alt={event.name}
                        fill
                        unoptimized
                        className="object-cover transition duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition group-hover:bg-black/40">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full pl-1" style={{ background: GOLD_GRADIENT }}>
                          <PlayIcon />
                        </div>
                      </div>
                    </>
                  ) : event.photos && event.photos.length > 0 ? (
                    <Image
                      src={event.photos[0]}
                      alt={event.name}
                      fill
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <span className="text-xs font-bold uppercase tracking-widest text-white/25">Got Bhangra?</span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-black leading-snug text-white">{event.name}</h3>
                  {event.youtubeId && (
                    <p className="mt-3 text-sm font-bold uppercase tracking-widest transition group-hover:opacity-70" style={goldText}>
                      Watch on YouTube →
                    </p>
                  )}
                </div>
              </div>
            );

            return event.youtubeId ? (
              <a
                key={event.slug}
                href={`https://www.youtube.com/watch?v=${event.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                {card}
              </a>
            ) : (
              <div key={event.slug} className="group">
                {card}
              </div>
            );
          })}
        </div>
      </section>

      <Footer />
    </div>
  );
}
