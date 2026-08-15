"use client";

import { useEffect, useState } from "react";

const BLACK         = "#0D0D0D";
const GOLD_GRADIENT = "linear-gradient(90deg, #A67208 0%, #D4A820 22%, #FBE96A 44%, #FFFAAA 52%, #F0CC40 68%, #C89010 84%, #A67208 100%)";

const goldText: React.CSSProperties = {
  background: GOLD_GRADIENT,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};
const goldBg: React.CSSProperties = { background: GOLD_GRADIENT };

const navLinks = [
  { label: "Home",     href: "/#home"    },
  { label: "About Us", href: "/about"    },
  { label: "Classes",  href: "/#classes" },
  { label: "Events",   href: "/events"   },
  { label: "Gallery",  href: "/gallery"  },
  { label: "Book Us",  href: "/booking"  },
];

export function Navbar({ transparent = false }: { transparent?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(!transparent);

  // Only the homepage hero needs the fade-from-transparent-to-black effect.
  useEffect(() => {
    if (!transparent) return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparent]);

  return (
    <header
      className={`inset-x-0 top-0 z-50 transition-colors duration-300 ${transparent ? "fixed" : "sticky"}`}
      style={{ backgroundColor: scrolled ? BLACK : "transparent" }}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="/#home" className="text-xl font-black tracking-tight" style={goldText}>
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
  );
}
