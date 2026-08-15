"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

const BLACK         = "#0D0D0D";
const GOLD          = "#C9A84C";
const GOLD_GRADIENT = "linear-gradient(90deg, #A67208 0%, #D4A820 22%, #FBE96A 44%, #FFFAAA 52%, #F0CC40 68%, #C89010 84%, #A67208 100%)";

const goldText: React.CSSProperties = {
  background: GOLD_GRADIENT,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};
const goldBg: React.CSSProperties = { background: GOLD_GRADIENT };

const EVENT_TYPES = [
  "Wedding", "Birthday", "School Event",
  "Corporate Event", "Cultural Show", "Private Party", "Other",
];

const iconProps = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none" as const,
  stroke: GOLD,
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const PERFORM_CATEGORIES = [
  {
    title: "Weddings & Sangeets",
    text: "High-energy Bhangra performances that get the whole dance floor moving, from the baraat to the reception.",
    icon: (
      <svg {...iconProps}>
        <path d="M12 6.5c1.5-2.5 5.5-2.2 5.5 1.3 0 3.2-3.5 5.7-5.5 7.7-2-2-5.5-4.5-5.5-7.7 0-3.5 4-3.8 5.5-1.3Z" />
        <path d="M4 19h16" />
      </svg>
    ),
  },
  {
    title: "Corporate & Cultural Events",
    text: "Bring Punjabi culture and real stage energy to your company event, festival, or cultural celebration.",
    icon: (
      <svg {...iconProps}>
        <rect x="3.5" y="7.5" width="17" height="11" rx="2" />
        <path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5" />
      </svg>
    ),
  },
  {
    title: "School Events",
    text: "Assemblies, cultural days, and fundraisers — we bring the same energy to any school stage or gym.",
    icon: (
      <svg {...iconProps}>
        <path d="M2 9.5 12 5l10 4.5-10 4.5-10-4.5Z" />
        <path d="M6 11.5V16c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4.5" />
      </svg>
    ),
  },
  {
    title: "Birthdays & Private Parties",
    text: "Make any celebration unforgettable with a live Bhangra performance built around your event.",
    icon: (
      <svg {...iconProps}>
        <path d="M4 21V11l8-6 8 6v10" />
        <path d="M9 21v-6h6v6" />
        <circle cx="12" cy="4" r="1.2" fill={GOLD} stroke="none" />
      </svg>
    ),
  },
];

export default function BookingPage() {
  const [booking, setBooking] = useState({
    name: "", email: "", phone: "", eventType: "",
    eventDate: "", location: "", guestCount: "", message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const set = (field: string, value: string) =>
    setBooking((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(booking),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition focus:border-white/40";
  const labelClass = "mb-1.5 block text-xs font-bold uppercase tracking-widest text-white/50";

  return (
    <div className="relative min-h-screen" style={{ backgroundColor: BLACK }}>
      <div className="fixed inset-0 -z-10 bg-cover bg-center" style={{ backgroundImage: "url(/images/stars-bg.jpg)" }} />
      <div className="fixed inset-0 -z-10 bg-black/75" />

      <Navbar />

      {/* Banner */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="relative aspect-[16/8] w-full overflow-hidden rounded-3xl" style={{ border: `1px solid ${GOLD}40` }}>
            <Image src="/images/booking-banner.jpg" alt="Got Bhangra performers" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em]" style={goldText}>Book Us</p>
              <h1 className="max-w-lg text-3xl font-black leading-tight text-white sm:text-4xl md:text-5xl">
                Bhangra For Every Occasion
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Where We Perform */}
      <section className="px-6 py-12">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em]" style={goldText}>Where We Perform</p>
            <h2 className="text-3xl font-black text-white md:text-4xl">Events We Bring The Energy To</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/60">
              From wedding stages to school gyms and corporate stages, Got Bhangra brings the
              same high-energy performance everywhere we go.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {PERFORM_CATEGORIES.map((cat) => (
              <div
                key={cat.title}
                className="rounded-2xl p-6 transition hover:-translate-y-1 sm:p-7"
                style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)" }}
              >
                <div
                  className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{ backgroundColor: "rgba(255,255,255,0.06)", border: `1px solid ${GOLD}40` }}
                >
                  {cat.icon}
                </div>
                <h3 className="text-lg font-black text-white">{cat.title}</h3>
                <p className="mt-2 text-sm leading-6" style={{ color: "rgba(255,255,255,0.55)" }}>{cat.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <main className="mx-auto max-w-3xl px-6 py-16">
        <div className="rounded-3xl p-6 sm:p-10" style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)" }}>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em]" style={goldText}>
            Tell Us About Your Event
          </p>
          <h2 className="mb-2 text-3xl font-black text-white md:text-4xl">
            Send a Booking Inquiry
          </h2>
          <p className="mb-10 text-sm leading-7 text-white/50">
            Share a few details and we&apos;ll put together the perfect performance for you.
          </p>

          {submitted ? (
            <div
              className="rounded-3xl p-14 text-center"
              style={{ backgroundColor: "rgba(255,255,255,0.05)", border: `1px solid ${GOLD}40` }}
            >
              <p className="text-2xl font-black text-white">We got your message!</p>
              <p className="mt-3 text-white/50">
                Got Bhangra will be in touch within 24–48 hours.
              </p>
              <Link
                href="/"
                className="mt-8 inline-block rounded-full px-8 py-3.5 text-sm font-bold text-black transition hover:opacity-85"
                style={goldBg}
              >
                Back to Home
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Name *</label>
                  <input
                    required value={booking.name} onChange={(e) => set("name", e.target.value)}
                    className={inputClass}
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className={labelClass}>Email *</label>
                  <input
                    required type="email" value={booking.email} onChange={(e) => set("email", e.target.value)}
                    className={inputClass}
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Phone *</label>
                  <input
                    required type="tel" value={booking.phone} onChange={(e) => set("phone", e.target.value)}
                    className={inputClass}
                    placeholder="(555) 000-0000"
                  />
                </div>
                <div>
                  <label className={labelClass}>Event Type *</label>
                  <select
                    required value={booking.eventType} onChange={(e) => set("eventType", e.target.value)}
                    className={inputClass}
                  >
                    <option value="" className="bg-neutral-900">Select event type</option>
                    {EVENT_TYPES.map((t) => <option key={t} value={t} className="bg-neutral-900">{t}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Event Date *</label>
                  <input
                    required type="date" value={booking.eventDate} onChange={(e) => set("eventDate", e.target.value)}
                    className={`${inputClass} [color-scheme:dark]`}
                  />
                </div>
                <div>
                  <label className={labelClass}>Guest Count (optional)</label>
                  <input
                    type="number" min="1" value={booking.guestCount} onChange={(e) => set("guestCount", e.target.value)}
                    className={inputClass}
                    placeholder="Approx. number of guests"
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Event Location *</label>
                <input
                  required value={booking.location} onChange={(e) => set("location", e.target.value)}
                  className={inputClass}
                  placeholder="City, venue, or address"
                />
              </div>

              <div>
                <label className={labelClass}>Additional Info</label>
                <textarea
                  rows={4} value={booking.message} onChange={(e) => set("message", e.target.value)}
                  className={inputClass}
                  placeholder="Anything else we should know?"
                />
              </div>

              {error && <p className="text-sm text-red-400">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="rounded-full px-8 py-4 text-sm font-bold text-black transition hover:opacity-85 disabled:opacity-50"
                style={goldBg}
              >
                {submitting ? "Sending…" : "Send Booking Inquiry"}
              </button>
            </form>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
