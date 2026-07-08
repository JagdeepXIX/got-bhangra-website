export type EventData = {
  name: string;
  slug: string;
  description: string;
  youtubeId: string;
  photos?: string[]; // paths relative to /public, e.g. "/images/events/aura-tour-1.jpg"
};

export const EVENTS: EventData[] = [
  {
    name: "Johr Jawani Da Mela 2026",
    slug: "jjd-26",
    description: "Johr Jawani Da Mela 2026 was a junior Bhangra competition held in Elk Grove, California — and we brought our kids team to compete for the very first time. Over four months of dedicated training, our young dancers worked hard every single week, learning choreography, building stamina, and developing the stage presence it takes to perform in front of a real crowd and panel of judges. Watching them grow from the first rehearsal to stepping onto that stage was something truly special. When it was all said and done, we placed 2nd, a result that reflects not just the talent of our students, but the heart and effort they poured into every practice. A special shoutout goes to Guransh Bajwa, who was awarded Best Dancer at the competition — his dedication and energy on stage truly stood out. We couldn't be more proud of every single one of them.",
    youtubeId: "8zDVK4cy4ic",
  },
  {
    name: "Aura Tour 26",
    slug: "aura-tour-26",
    description: "One of the most unforgettable moments in Got Bhangra? history — we had the incredible honor of performing on stage at Diljit Dosanjh's Aura Tour 2026. Sharing the stage with one of the biggest names in Punjabi music was a surreal experience for our dancers, one that none of us will ever forget. Our team brought everything they had — energy, passion, and pure joy — in front of a massive crowd of thousands. This was more than a performance; it was a moment that showed our Got Bhangra family what is possible when you put in the work and stay committed to the culture. We are beyond grateful for the opportunity and proud of every dancer who stepped onto that stage.",
    youtubeId: "",
    photos: [
      "/images/events/aura-tour-1.jpg",
      "/images/events/aura-tour-2.jpg",
      "/images/events/aura-tour-3.jpg",
      "/images/events/aura-tour-4.jpg",
      "/images/events/aura-tour-5.jpg",
      "/images/events/aura-tour-6.jpg",
    ],
  },
  {
    name: "Bhangra in the Swamp 2026",
    slug: "bits-26",
    description: "Bhangra in the Swamp 2026 was a senior Bhangra competition and one of the most challenging stages our team has stepped onto. Competing at the senior level means going up against some of the most experienced and polished teams in Southern California, and our dancers rose to that challenge with everything they had. The preparation was intense — weeks of drilling choreography, tightening formations, and pushing stamina to match the demands of a senior-level performance. Every practice session was a step toward something bigger, and the growth we saw in our dancers throughout that process was incredible. Stepping onto that stage at Bhangra in the Swamp represented a milestone for Got Bhangra? — proof that our program is developing serious, competitive talent. We are proud of how hard our team worked and the heart they brought to every single moment of that performance.",
    youtubeId: "ScPTT9oCs5c",
  },
  {
    name: "GHG 23/24/25",
    slug: "ghg",
    description: "Insert description here.",
    youtubeId: "",
  },
  {
    name: "Dil-Luminati Tour",
    slug: "dil-luminati-tour",
    description: "Insert description here.",
    youtubeId: "",
  },
];
