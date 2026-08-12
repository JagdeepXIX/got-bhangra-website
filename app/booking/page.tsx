"use client";

import { useState } from "react";
import Link from "next/link";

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

      {/* Form */}
      <main className="mx-auto max-w-3xl px-6 py-20">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em]" style={goldText}>
          Book Us
        </p>
        <h1 className="mb-12 text-4xl font-black text-neutral-900 md:text-5xl">
          Send a Booking Inquiry
        </h1>

        {submitted ? (
          <div
            className="rounded-3xl p-14 text-center"
            style={{ backgroundColor: `${GOLD}0D`, border: `1px solid ${GOLD}40` }}
          >
            <p className="text-2xl font-black text-neutral-900">We got your message!</p>
            <p className="mt-3 text-neutral-500">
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
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-neutral-500">Name *</label>
                <input
                  required value={booking.name} onChange={(e) => set("name", e.target.value)}
                  className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-neutral-400"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-neutral-500">Email *</label>
                <input
                  required type="email" value={booking.email} onChange={(e) => set("email", e.target.value)}
                  className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-neutral-400"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-neutral-500">Phone *</label>
                <input
                  required type="tel" value={booking.phone} onChange={(e) => set("phone", e.target.value)}
                  className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-neutral-400"
                  placeholder="(555) 000-0000"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-neutral-500">Event Type *</label>
                <select
                  required value={booking.eventType} onChange={(e) => set("eventType", e.target.value)}
                  className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-neutral-400"
                >
                  <option value="">Select event type</option>
                  {EVENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-neutral-500">Event Date *</label>
                <input
                  required type="date" value={booking.eventDate} onChange={(e) => set("eventDate", e.target.value)}
                  className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-neutral-400"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-neutral-500">Guest Count *</label>
                <input
                  required type="number" min="1" value={booking.guestCount} onChange={(e) => set("guestCount", e.target.value)}
                  className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-neutral-400"
                  placeholder="Approx. number of guests"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-neutral-500">Event Location *</label>
              <input
                required value={booking.location} onChange={(e) => set("location", e.target.value)}
                className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-neutral-400"
                placeholder="City, venue, or address"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-neutral-500">Additional Info</label>
              <textarea
                rows={4} value={booking.message} onChange={(e) => set("message", e.target.value)}
                className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-neutral-400"
                placeholder="Anything else we should know?"
              />
            </div>

            {error && <p className="text-sm text-red-500">{error}</p>}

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
      </main>
    </div>
  );
}
