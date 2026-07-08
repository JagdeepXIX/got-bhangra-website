"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const heroSlides = [
  { title: "Learn Bhangra.", subtitle: "High-energy classes for kids, teens, and adults.", image: "/images/hero-1.jpg" },
  { title: "Perform With Confidence.", subtitle: "Train with an academy rooted in culture, energy, and community.", image: "/images/hero-2.jpg" },
  { title: "Book Us For Events.", subtitle: "Weddings, cultural events, school events, private parties, and more.", image: "/images/hero-3.jpg" },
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
  { name: "JJD 26",           slug: "jjd-26"          },
  { name: "Aura Tour 26",     slug: "aura-tour-26"    },
  { name: "Bhangra in the Swamp 2026", slug: "bits-26" },
  { name: "GHG 23/24/25",     slug: "ghg"             },
  { name: "Dil-Luminati Tour",slug: "dil-luminati-tour"},
];

// ── Palette: Black × White × Peacock Blue ────────────────────────────
const BLACK   = "#0D0D0D";
const PEACOCK = "#005F73";

const navLinks = [
  { label: "Home",    href: "#home"    },
  { label: "About",   href: "#about"   },
  { label: "Classes", href: "#classes" },
  { label: "Events",  href: "#events"  },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "/booking" },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[currentSlide];

  return (
    <main className="min-h-screen bg-white text-neutral-900">

      {/* ── NAVBAR ── */}
      <header className="sticky top-0 z-50" style={{ backgroundColor: BLACK }}>
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="text-xl font-black tracking-tight" style={{ color: PEACOCK }}>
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
              className="hidden rounded-full px-5 py-2 text-sm font-bold text-white transition hover:opacity-85 md:block"
              style={{ backgroundColor: PEACOCK }}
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
              <a href="https://linktr.ee/gotbhangra" target="_blank" rel="noopener noreferrer" className="mt-2 rounded-full px-5 py-2 text-center font-bold text-white" style={{ backgroundColor: PEACOCK }}>
                Join Classes
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ── HERO — Full-bleed photo ── */}
      <section
        id="home"
        className="relative min-h-[760px] overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: `url(${slide.image})`, backgroundColor: BLACK }}
      >
        {/* Subtle veil so white text stays readable */}
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative mx-auto flex min-h-[760px] max-w-7xl flex-col justify-center px-6 py-24">
          <p className="mb-4 text-sm font-bold uppercase tracking-widest" style={{ color: PEACOCK }}>
            Southern California
          </p>
          <h1 className="text-7xl font-black leading-none tracking-tight text-white md:text-9xl">
            Got Bhangra?
          </h1>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#classes"
              className="rounded-full px-7 py-3.5 text-center text-sm font-bold text-white shadow-lg transition hover:opacity-85"
              style={{ backgroundColor: PEACOCK }}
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
                style={{ borderColor: `${PEACOCK}80`, backgroundColor: `${PEACOCK}25` }}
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
                  backgroundColor: currentSlide === index ? PEACOCK : "rgba(255,255,255,0.3)",
                }}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT — White ── */}
      <section id="about" className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em]" style={{ color: PEACOCK }}>About</p>
              <h2 className="max-w-xl text-4xl font-black leading-tight text-neutral-900 md:text-6xl">
                What is<br />Got Bhangra?
              </h2>
            </div>
            <div className="flex flex-col items-start gap-4 md:items-end">
              <p className="max-w-sm text-sm leading-7 text-neutral-500 md:text-right">
                More than a dance class — a place to learn culture, build confidence,
                perform with energy, and join a growing Bhangra community.
              </p>
              <a
                href="/about"
                className="rounded-full border-2 px-5 py-2 text-sm font-bold transition hover:text-white hover:bg-opacity-100"
                style={{ borderColor: PEACOCK, color: PEACOCK }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.backgroundColor = PEACOCK; (e.currentTarget as HTMLAnchorElement).style.color = "white"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "transparent"; (e.currentTarget as HTMLAnchorElement).style.color = PEACOCK; }}
              >
                Learn More →
              </a>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-neutral-100 p-10 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-6 h-1 w-12 rounded-full" style={{ backgroundColor: PEACOCK }} />
                <p className="mb-3 text-xs font-bold tracking-widest text-neutral-400">{item.label}</p>
                <h3 className="text-xl font-black leading-snug text-neutral-900">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-neutral-500">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLASSES — Peacock Blue ── */}
      <section
        id="classes"
        className="relative overflow-hidden px-6 py-24"
        style={{ backgroundColor: PEACOCK }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)`,
            backgroundSize: "20px 20px",
          }}
        />
        <div className="relative mx-auto max-w-7xl">
          <div className="mb-16">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-white/60">Classes</p>
            <h2 className="max-w-xl text-4xl font-black leading-tight text-white md:text-6xl">
              Join the Got<br />Bhangra Family
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {classCards.map((cls) => (
              <div
                key={cls.name}
                className="rounded-3xl bg-white p-8 shadow-lg transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-4 h-0.5 w-10 rounded-full" style={{ backgroundColor: PEACOCK }} />
                <h3 className="text-xl font-black text-neutral-900">{cls.name}</h3>
                <p className="mt-3 text-sm leading-6 text-neutral-500">{cls.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href="https://linktr.ee/gotbhangra"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full bg-white px-8 py-3.5 text-sm font-bold shadow-lg transition hover:opacity-90"
              style={{ color: PEACOCK }}
            >
              Sign Up for Classes →
            </a>
          </div>
        </div>
      </section>

      {/* ── EVENTS — Black ── */}
      <section
        id="events"
        className="relative overflow-hidden px-6 py-24"
        style={{ backgroundColor: BLACK }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.6) 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div>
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
                className="mt-10 inline-flex rounded-full px-8 py-3.5 text-sm font-bold text-white shadow-lg transition hover:opacity-85"
                style={{ backgroundColor: PEACOCK }}
              >
                Send Booking Inquiry
              </a>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {events.map((event) => (
                <div
                  key={event}
                  className="rounded-2xl px-6 py-8 text-sm font-black uppercase tracking-wide text-white transition hover:bg-white/10"
                  style={{ backgroundColor: "rgba(255,255,255,0.06)", border: `1px solid ${PEACOCK}50` }}
                >
                  {event}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── GALLERY — White ── */}
      <section id="gallery" className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em]" style={{ color: PEACOCK }}>Gallery</p>
            <h2 className="text-4xl font-black text-neutral-900 md:text-6xl">Got Memories</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <div
                key={num}
                className="group relative flex h-72 items-end overflow-hidden rounded-3xl bg-neutral-100 bg-cover bg-center p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                style={{
                  backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.7), transparent 55%), url(/images/gallery-${num}.jpg)`,
                }}
              >
                <p className="text-xs font-bold uppercase tracking-widest text-white/60 transition group-hover:text-white">
                  Got Bhangra
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href="https://instagram.com/gotbhangra"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 px-6 py-3 text-sm font-bold transition hover:text-white"
              style={{ borderColor: PEACOCK, color: PEACOCK }}
            >
              Follow @gotbhangra on Instagram →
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
                   className="font-semibold hover:underline" style={{ color: PEACOCK }}>
                  Instagram: @gotbhangra
                </a>
              </p>
              <p>
                <a href="https://linktr.ee/gotbhangra" target="_blank" rel="noopener noreferrer"
                   className="font-semibold hover:underline" style={{ color: PEACOCK }}>
                  linktr.ee/gotbhangra
                </a>
              </p>
              <p>Location: Southern California</p>
            </div>
          </div>
          <div className="flex flex-col gap-2 border-t border-white/10 pt-8 text-xs text-white/20 md:flex-row md:justify-between">
            <p>© {new Date().getFullYear()} Got Bhangra. All rights reserved.</p>
            <p>Southern California Bhangra Dance Academy</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
