import fs from "fs";
import path from "path";
import Link from "next/link";
import Image from "next/image";

const ARTIST_PHOTO_EXTENSIONS = ["jpg", "jpeg", "png", "webp"];

function findArtistPhoto(name: string): string | null {
  const firstName = name.split(" ")[0].toLowerCase();
  for (const ext of ARTIST_PHOTO_EXTENSIONS) {
    const filePath = path.join(process.cwd(), "public", "images", "artists", `${firstName}.${ext}`);
    if (fs.existsSync(filePath)) return `/images/artists/${firstName}.${ext}`;
  }
  return null;
}

const BLACK = "#0D0D0D";
const GOLD_GRADIENT = "linear-gradient(90deg, #A67208 0%, #D4A820 22%, #FBE96A 44%, #FFFAAA 52%, #F0CC40 68%, #C89010 84%, #A67208 100%)";

const goldText: React.CSSProperties = {
  background: GOLD_GRADIENT,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};
const goldBg: React.CSSProperties = { background: GOLD_GRADIENT };

const artists = [
  "Diljit Doosanjh",
  "Karan Aujla",
  "Raf Sappera",
  "Ammy Virk",
  "Jazzy B",
  "Sukha",
  "Gurdas Maan",
  "Satinder Saartaj",
  "Nirvair Pannu",
  "Gurnam Bhullar",
];

export const metadata = {
  title: "About — Got Bhangra?",
};

export default function AboutPage() {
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
      <section className="px-6 py-24" style={{ borderBottom: `1px solid #f0f0f0` }}>
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em]" style={goldText}>
            Our Story
          </p>
          <h1 className="max-w-3xl text-5xl font-black leading-tight text-neutral-900 md:text-7xl">
            The Brothers Behind It All
          </h1>
        </div>
      </section>

      {/* Founders */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

            {/* Photo */}
            <div
              className="relative overflow-hidden rounded-3xl"
              style={{ aspectRatio: "4/5", backgroundColor: "#f5f5f5" }}
            >
              <Image
                src="/images/founders.jpg"
                alt="Got Bhangra founders"
                fill
                className="object-cover"
              />
            </div>

            {/* Text */}
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em]" style={goldText}>
                Founders
              </p>
              <h2 className="text-4xl font-black leading-tight text-neutral-900 md:text-5xl">
                Rattanjot & Harjot<br />Singh Chahal
              </h2>
              <div className="mt-8 space-y-5 text-sm leading-8 text-neutral-500">
                <p>
                  Rattanjot Singh Chahal and Harjot Singh Chahal have been dancing for as long as they can
                  remember. Bhangra was never just a hobby for them — it was a way of life, deeply tied to
                  their identity, their culture, and their love for the Punjabi community they grew up in.
                </p>
                <p>
                  It started simply: coaching a small group of kids who wanted to learn. No grand plan, no
                  academy — just two brothers sharing what they loved. But the passion was contagious. As more
                  students came, as more families believed in what they were building, Rattanjot and Harjot
                  took the leap and founded Got Bhangra? — an official home for Bhangra in Southern California.
                  They never did it for recognition. They did it because they couldn't imagine doing anything else.
                </p>
                <p>
                  What happened next, they never could have predicted. Got Bhangra? has grown into one of the
                  most respected Bhangra programs in the region — competing at junior and senior levels,
                  training students across Orange County and the Inland Empire, and performing alongside some
                  of the biggest names in Punjabi music. Rattanjot and Harjot have shared the stage with
                  several major Punjabi artists, including performing at three of Diljit Dosanjh's world
                  tours and his historic Coachella performance — moments that represent the pinnacle of what
                  this academy has become.
                </p>
                <p>
                  Through all of it, the mission has never changed: teach Bhangra the right way, love the
                  students, and keep the culture alive.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Goals */}
      <section className="px-6 py-24" style={{ backgroundColor: "#fafafa", borderTop: "1px solid #f0f0f0" }}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-16">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em]" style={goldText}>
              Mission & Goals
            </p>
            <h2 className="max-w-2xl text-4xl font-black leading-tight text-neutral-900 md:text-5xl">
              What We Are Building
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                num: "01",
                title: "Preserve the Culture",
                text: "Bhangra carries centuries of Punjabi heritage. Our mission is to teach it with accuracy, pride, and respect — so every student understands the tradition behind every move.",
              },
              {
                num: "02",
                title: "Develop Real Dancers",
                text: "We train students to compete and perform at the highest levels — building technique, stamina, stage presence, and the mental strength it takes to perform under pressure.",
              },
              {
                num: "03",
                title: "Build a Community",
                text: "Got Bhangra? is more than an academy. It is a family. We want every student to walk away not just as a better dancer, but as a more confident, connected, and culturally grounded person.",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="rounded-3xl border border-neutral-100 bg-white p-10 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-6 h-1 w-12 rounded-full" style={goldBg} />
                <p className="mb-3 text-xs font-bold tracking-widest text-neutral-400">{item.num}</p>
                <h3 className="text-xl font-black leading-snug text-neutral-900">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-neutral-500">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Artists */}
      <section className="px-6 py-24" style={{ backgroundColor: BLACK }}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-16">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em]" style={goldText}>
              Collaborations
            </p>
            <h2 className="max-w-2xl text-4xl font-black leading-tight text-white md:text-5xl">
              Proud to Have Danced For
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
            {artists.map((name) => {
              const photo = findArtistPhoto(name);
              const initials = name
                .split(" ")
                .map((w) => w[0])
                .slice(0, 2)
                .join("")
                .toUpperCase();
              return (
                <div key={name} className="text-center">
                  <div
                    className="relative overflow-hidden rounded-3xl"
                    style={{ aspectRatio: "5/6", backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}
                  >
                    {photo ? (
                      <Image src={photo} alt={name} fill className="object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <span className="text-6xl font-black" style={goldText}>{initials}</span>
                      </div>
                    )}
                  </div>
                  <p className="mt-5 text-lg font-black uppercase tracking-wide text-white">{name}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-10 text-center text-xs text-neutral-300" style={{ borderTop: "1px solid #f0f0f0" }}>
        © 2018–{new Date().getFullYear()} Got Bhangra. All rights reserved.
      </footer>
    </div>
  );
}
