const BLACK = "#0D0D0D";
const GOLD = "#C9A84C";
const GOLD_GRADIENT = "linear-gradient(90deg, #A67208 0%, #D4A820 22%, #FBE96A 44%, #FFFAAA 52%, #F0CC40 68%, #C89010 84%, #A67208 100%)";

const goldText: React.CSSProperties = {
  background: GOLD_GRADIENT,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke={GOLD} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill={GOLD} stroke="none" />
    </svg>
  );
}

function LinktreeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke={GOLD} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2v20" />
      <path d="M5.5 8.5L12 13l6.5-4.5" />
      <path d="M7 15l5 3.5L17 15" />
    </svg>
  );
}

export function Footer() {
  return (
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
              <a
                href="https://instagram.com/gotbhangra"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold hover:underline"
              >
                <InstagramIcon />
                <span style={goldText}>Instagram: @gotbhangra</span>
              </a>
            </p>
            <p>
              <a
                href="https://linktr.ee/gotbhangra"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold hover:underline"
              >
                <LinktreeIcon />
                <span style={goldText}>linktr.ee/gotbhangra</span>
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
  );
}
