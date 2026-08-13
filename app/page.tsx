"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { GALLERY_IMAGES } from "@/lib/gallery";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";

const heroSlides = [
  { title: "As Seen On The Tonight Show.", subtitle: "Performing live with Diljit Dosanjh on national television.", image: "/images/hero-7.jpg", video: "/videos/hero-7.mp4", focus: 50, fadeBefore: 1.5 },
  { title: "Perform With Confidence.", subtitle: "Train with an academy rooted in culture, energy, and community.", image: "/images/hero-2.jpg", video: "/videos/hero-2.mp4", focus: 32, fadeBefore: 1 },
  { title: "Book Us For Events.", subtitle: "Weddings, cultural events, school events, private parties, and more.", image: "/images/hero-3.jpg", video: "/videos/hero-3.mp4", focus: 68, fadeBefore: 1.2 },
  { title: "Trained For The Big Stage.", subtitle: "From local classes to arena performances.", image: "/images/hero-4.jpg", video: "/videos/hero-4.mp4", focus: 62, fadeBefore: 1.3 },
  { title: "Fans In The Front Row.", subtitle: "Sharing the stage with the biggest names in Punjabi music.", image: "/images/hero-5.jpg", video: "/videos/hero-5.mp4", focus: 58, fadeBefore: 1.3 },
  { title: "Competing At The Highest Level.", subtitle: "Junior and senior teams competing across the country.", image: "/images/hero-6.jpg", video: "/videos/hero-6.mp4", focus: 50, fadeBefore: 1.5 },
  { title: "Learn Bhangra.", subtitle: "High-energy classes for kids, teens, and adults.", image: "/images/hero-1.jpg", video: "/videos/hero-1.mp4", focus: 58, fadeBefore: 1.5 },
];

const featuredOn = ["The Tonight Show Starring Jimmy Fallon", "Coachella", "Diljit Dosanjh World Tours"];

const stats = [
  { value: "2018", label: "Founded" },
  { value: "2", label: "SoCal Locations", countUp: true },
  { value: "400+", label: "Students Served", countUp: true },
  { value: "5+", label: "Competitions & Showcases", countUp: true },
];

const highlights = [
  { label: "01", title: "Southern California Bhangra Academy", text: "Got Bhangra is a dance academy focused on teaching Bhangra through energetic classes, cultural pride, and community-based learning." },
  { label: "02", title: "Classes For All Levels", text: "Whether you are brand new or experienced, our classes build rhythm, confidence, stamina, and stage presence." },
  { label: "03", title: "Performances & Events", text: "Got Bhangra is available for weddings, parties, school events, corporate events, cultural shows, and private celebrations." },
];

const classCards = [
  { name: "Kids Classes", desc: "Fun, foundational Bhangra for young dancers." },
  { name: "Beginner Classes", desc: "Start from scratch — no experience needed." },
  { name: "Orange County Location", desc: "Classes held in Anaheim — serving Orange County." },
  { name: "Inland Empire Location", desc: "Classes held in the Inland Empire area." },
];

const events = ["Weddings", "Birthdays", "School Events", "Corporate Events", "Cultural Shows", "Private Parties"];
const competitions = [
  { name: "JJD 26",                    slug: "jjd-26"           },
  { name: "Aura Tour 26",              slug: "aura-tour-26"     },
  { name: "Bhangra in the Swamp 2026", slug: "bits-26"          },
  { name: "GHG 23/24/25",              slug: "ghg"              },
  { name: "Dil-Luminati Tour",         slug: "dil-luminati-tour"},
];

// ── Palette: Black × White × Metallic Gold ───────────────────
const BLACK         = "#0D0D0D";
const GOLD          = "#C9A84C";
const GOLD_GRADIENT = "linear-gradient(90deg, #A67208 0%, #D4A820 22%, #FBE96A 44%, #FFFAAA 52%, #F0CC40 68%, #C89010 84%, #A67208 100%)";
// Prototype gradient for the "Sign Up for Classes" button — no pale center streak, richer metallic tones.
const PREMIUM_GOLD_GRADIENT = "linear-gradient(90deg, #5C4111 0%, #99762A 20%, #D2AD52 40%, #C0973A 50%, #D2AD52 60%, #99762A 80%, #5C4111 100%)";

const goldText: React.CSSProperties = {
  background: GOLD_GRADIENT,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};
const goldBg: React.CSSProperties = { background: GOLD_GRADIENT };

const teamPhotos = ["/images/team-diljit-1.jpg", "/images/team-diljit-2.jpg"];

const navLinks = [
  { label: "Home",    href: "#home"    },
  { label: "About Us", href: "/about"  },
  { label: "Classes", href: "#classes" },
  { label: "Events",  href: "#events"  },
  { label: "Gallery", href: "#gallery" },
  { label: "Book Us", href: "/booking" },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [aboutBg, setAboutBg] = useState(teamPhotos[0]);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const hasFiredRef = useRef<boolean[]>([]);

  const advanceSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);

  // Picked client-side (after hydration) so the choice is genuinely random per visit without a server/client mismatch.
  useEffect(() => {
    setAboutBg(teamPhotos[Math.floor(Math.random() * teamPhotos.length)]);
  }, []);

  // Each clip plays out (almost) its own length, then crossfades to the next — rather than a fixed timer.
  useEffect(() => {
    hasFiredRef.current[currentSlide] = false;
    const active = videoRefs.current[currentSlide];
    if (active) {
      active.currentTime = 0;
      active.play().catch(() => {});
    }
    // Safety net in case a clip's video never reports a duration (e.g. a missing/broken file).
    const fallback = setTimeout(advanceSlide, 20000);
    return () => clearTimeout(fallback);
  }, [currentSlide]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="min-h-screen bg-white text-neutral-900">

      {/* ── NAVBAR ── */}
      <header
        className="fixed inset-x-0 top-0 z-50 transition-colors duration-300"
        style={{ backgroundColor: scrolled ? BLACK : "transparent" }}
      >
        <nav className="flex w-full items-center justify-between px-10 py-4">
          <a href="#home" className="text-xl font-black tracking-tight" style={goldText}>
            Got Bhangra?
          </a>
          <div className="hidden items-center gap-8 text-sm font-medium text-white/60 md:flex">
            {navLinks.map(({ label, href }) => (
              <a key={href} href={href} className="transition hover:text-white">{label}</a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://linktr.ee/gotbhangra"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full px-5 py-2 text-sm font-bold text-black transition hover:opacity-85 md:block"
              style={goldBg}
            >
              Join Classes
            </a>
            <button onClick={() => setMenuOpen(!menuOpen)} className="flex flex-col gap-1.5 md:hidden" aria-label="Toggle menu">
              <span className={`h-0.5 w-6 bg-white transition-all ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`h-0.5 w-6 bg-white transition-all ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`h-0.5 w-6 bg-white transition-all ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
            </button>
          </div>
        </nav>
        {menuOpen && (
          <div className="border-t border-white/10 px-6 py-4 md:hidden" style={{ backgroundColor: BLACK }}>
            <div className="flex flex-col gap-4 text-sm font-medium text-white/60">
              {navLinks.map(({ label, href }) => (
                <a key={href} href={href} onClick={() => setMenuOpen(false)} className="hover:text-white">{label}</a>
              ))}
              <a
                href="https://linktr.ee/gotbhangra"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 rounded-full px-5 py-2 text-center font-bold text-black"
                style={goldBg}
              >
                Join Classes
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ── HERO — Full-bleed photo ── */}
      <section
        id="home"
        className="relative min-h-screen overflow-hidden"
        style={{ backgroundColor: BLACK }}
      >
        {heroSlides.map((s, index) => (
          <div
            key={s.image}
            className="absolute inset-0"
            style={{ opacity: currentSlide === index ? 1 : 0, transition: "opacity 1s ease-in-out" }}
          >
            <video
              ref={(el) => { videoRefs.current[index] = el; }}
              autoPlay
              muted
              playsInline
              preload={index === 0 ? "auto" : "none"}
              poster={s.image}
              onTimeUpdate={(e) => {
                if (index !== currentSlide || hasFiredRef.current[index]) return;
                const el = e.currentTarget;
                if (!isFinite(el.duration)) return;
                const threshold = Math.max(el.duration - (s.fadeBefore ?? 0), 0);
                if (el.currentTime >= threshold) {
                  hasFiredRef.current[index] = true;
                  advanceSlide();
                }
              }}
              onEnded={() => { if (index === currentSlide && !hasFiredRef.current[index]) advanceSlide(); }}
              onError={() => { if (index === currentSlide) setTimeout(advanceSlide, 3000); }}
              className="h-full w-full object-cover"
              style={{ objectPosition: `center ${s.focus ?? 50}%` }}
            >
              <source src={s.video} type="video/mp4" />
            </video>
          </div>
        ))}
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-24">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[2px] w-10" style={goldBg} />
            <p className="text-sm font-bold uppercase tracking-widest" style={goldText}>
              California&apos;s #1 Bhangra Academy
            </p>
          </div>
          <div className="relative" style={{ width: "min(920px, 90vw)", height: 280 }}>
            <Image
              src="/images/logo.png"
              alt="Got Bhangra? Dance Academy"
              fill
              style={{ objectFit: "cover", objectPosition: "center 49%", mixBlendMode: "screen" }}
            />
          </div>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#classes"
              className="rounded-full px-7 py-3.5 text-center text-sm font-bold text-black shadow-lg transition hover:opacity-85"
              style={goldBg}
            >
              View Classes
            </a>
            <a
              href="#events"
              className="rounded-full border-2 border-white/30 px-7 py-3.5 text-center text-sm font-bold text-white transition hover:border-white hover:bg-white/10"
            >
              Book Us For Events
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-white/30">Events</span>
            {competitions.map((c) => (
              <Link
                key={c.slug}
                href={`/events/${c.slug}`}
                className="rounded-full border px-3 py-1 text-xs font-semibold text-white/70 transition hover:text-white"
                style={{ borderColor: `${GOLD}80`, backgroundColor: `${GOLD}25` }}
              >
                {c.name}
              </Link>
            ))}
          </div>

          {/* Slide indicators */}
          <div className="mt-12 flex gap-2">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: currentSlide === index ? 24 : 8,
                  height: 8,
                  background: currentSlide === index ? GOLD_GRADIENT : "rgba(255,255,255,0.3)",
                }}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── ACHIEVEMENTS — Stars background ── */}
      <section className="relative overflow-hidden px-6 py-24">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(/images/stars-bg.jpg)" }} />
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.08} className="text-center lg:text-left">
                <p className="text-5xl font-black md:text-6xl" style={goldText}>
                  {stat.countUp ? <CountUp value={stat.value} /> : stat.value}
                </p>
                <p className="mt-2 text-sm font-medium text-white/50">{stat.label}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 flex flex-col items-center gap-6 border-t border-white/10 pt-16 sm:flex-row sm:justify-between">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/40">As Featured On</p>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              {featuredOn.map((name) => (
                <span key={name} className="text-lg font-black text-white/80 md:text-xl">{name}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── ABOUT — Random team photo background ── */}
      <section id="about" className="relative overflow-hidden px-6 py-24">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${aboutBg})` }} />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative mx-auto max-w-7xl">
          <Reveal className="mb-16 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em]" style={goldText}>About</p>
              <h2 className="max-w-xl text-4xl font-black leading-tight text-white md:text-6xl">
                What is<br />Got Bhangra?
              </h2>
            </div>
            <div className="flex flex-col items-start gap-4 md:items-end">
              <p className="max-w-sm text-sm leading-7 text-white/60 md:text-right">
                More than a dance class — a place to learn culture, build confidence,
                perform with energy, and join a growing Bhangra community.
              </p>
              <a
                href="/about"
                className="rounded-full px-5 py-2 text-sm font-bold text-black transition hover:opacity-85"
                style={goldBg}
              >
                Meet the Founders →
              </a>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {highlights.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.1}>
                <div
                  className="h-full rounded-3xl p-10 transition hover:-translate-y-1"
                  style={{ backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)" }}
                >
                  <div className="mb-6 h-1 w-12 rounded-full" style={goldBg} />
                  <p className="mb-3 text-xs font-bold tracking-widest" style={{ color: "rgba(255,255,255,0.35)" }}>{item.label}</p>
                  <h3 className="text-xl font-black leading-snug text-white">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7" style={{ color: "rgba(255,255,255,0.60)" }}>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLASSES — Photo background ── */}
      <section id="classes" className="relative overflow-hidden px-6 py-24">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/images/gallery/6.jpg)", backgroundAttachment: "fixed" }}
        />
        <div className="absolute inset-0 bg-black/45" />

        <div className="relative mx-auto max-w-7xl">
          <Reveal className="mb-16">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em]" style={goldText}>Classes</p>
            <h2 className="max-w-xl text-4xl font-black leading-tight text-white md:text-6xl">
              Join the Got<br />Bhangra Family
            </h2>
          </Reveal>

          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {classCards.map((cls, index) => (
              <Reveal key={cls.name} delay={index * 0.08}>
                <div
                  className="h-full rounded-3xl p-8 transition hover:-translate-y-2"
                  style={{ backgroundColor: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)" }}
                >
                  <div className="mb-4 h-0.5 w-10 rounded-full" style={goldBg} />
                  <h3 className="text-xl font-black text-white">{cls.name}</h3>
                  <p className="mt-3 text-sm leading-6" style={{ color: "rgba(255,255,255,0.65)" }}>{cls.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 text-center">
            <a
              href="https://linktr.ee/gotbhangra"
              target="_blank"
              rel="noopener noreferrer"
              className="gold-shine inline-flex rounded-full px-8 py-3.5 text-sm font-bold text-black transition hover:-translate-y-0.5"
              style={{ background: PREMIUM_GOLD_GRADIENT, boxShadow: "0 10px 30px -6px rgba(201,168,76,0.65), inset 0 1px 0 rgba(255,255,255,0.5)" }}
            >
              Sign Up for Classes →
            </a>
          </Reveal>
        </div>
      </section>

      {/* ── EVENTS — Stars background ── */}
      <section id="events" className="relative overflow-hidden px-6 py-24">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(/images/stars-bg.jpg)" }} />
        <div className="absolute inset-0 bg-black/65" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-white/40">Performances</p>
              <h2 className="max-w-xl text-4xl font-black leading-tight text-white md:text-6xl">
                Book Got Bhangra for Your Next Event
              </h2>
              <p className="mt-6 max-w-lg text-sm leading-7 text-white/65">
                Bring high-energy Bhangra performances to your wedding, party, school event,
                corporate event, or cultural celebration. We bring the energy.
              </p>
              <a
                href="/booking"
                className="mt-10 inline-flex rounded-full px-8 py-3.5 text-sm font-bold text-black shadow-lg transition hover:opacity-85"
                style={goldBg}
              >
                Send Booking Inquiry
              </a>
            </Reveal>

            <div className="grid grid-cols-2 gap-4">
              {events.map((event, index) => (
                <Reveal key={event} delay={index * 0.08}>
                  <div
                    className="rounded-2xl px-6 py-8 text-sm font-black uppercase tracking-wide text-white transition hover:bg-white/10"
                    style={{ backgroundColor: "rgba(255,255,255,0.06)", border: `1px solid ${GOLD}50` }}
                  >
                    {event}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── GALLERY — White ── */}
      <section id="gallery" className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-16">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em]" style={goldText}>Gallery</p>
            <h2 className="text-4xl font-black text-neutral-900 md:text-6xl">Got Memories</h2>
          </Reveal>

          <div className="grid gap-4 md:grid-cols-3">
            {GALLERY_IMAGES.slice(0, 6).map((src, index) => (
              <Reveal key={src} delay={(index % 3) * 0.08}>
                <Link
                  href="/gallery"
                  className="group relative flex h-72 items-end overflow-hidden rounded-3xl bg-neutral-100 bg-cover bg-center p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                  style={{
                    backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.7), transparent 55%), url(${src})`,
                  }}
                >
                  <p className="text-xs font-bold uppercase tracking-widest text-white/60 transition group-hover:text-white">
                    Got Bhangra
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/gallery"
              className="inline-flex rounded-full px-8 py-3.5 text-sm font-bold text-black shadow-lg transition hover:opacity-90"
              style={goldBg}
            >
              View Full Gallery →
            </Link>
            <a
              href="https://instagram.com/gotbhangra"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 px-6 py-3 text-sm font-bold transition hover:opacity-80"
              style={{ borderColor: GOLD, backgroundColor: BLACK }}
            >
              <span style={goldText}>Follow @gotbhangra on Instagram →</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER — Black ── */}
      <footer id="contact" className="px-6 py-20 text-white" style={{ backgroundColor: BLACK }}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 grid gap-10 md:grid-cols-2 md:items-end">
            <div>
              <h2 className="text-5xl font-black tracking-tight text-white md:text-7xl">
                Got Bhangra?
              </h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-white/45">
                Southern California Bhangra Dance Academy. Join classes, book us for events,
                or reach out to learn more.
              </p>
            </div>
            <div className="space-y-4 text-sm text-white/45 md:text-right">
              <p>
                <a href="https://instagram.com/gotbhangra" target="_blank" rel="noopener noreferrer"
                   className="font-semibold hover:underline" style={goldText}>
                  Instagram: @gotbhangra
                </a>
              </p>
              <p>
                <a href="https://linktr.ee/gotbhangra" target="_blank" rel="noopener noreferrer"
                   className="font-semibold hover:underline" style={goldText}>
                  linktr.ee/gotbhangra
                </a>
              </p>
              <p>Location: Southern California</p>
            </div>
          </div>
          <div className="flex flex-col gap-2 border-t border-white/10 pt-8 text-xs text-white/20 md:flex-row md:justify-between">
            <p>© 2018–{new Date().getFullYear()} Got Bhangra. All rights reserved.</p>
            <p>Southern California Bhangra Dance Academy</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
