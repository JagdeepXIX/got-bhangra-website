export type EventData = {
  name: string;
  slug: string;
  description?: string;
  youtubeId: string;
  photos?: string[]; // paths relative to /public, e.g. "/images/events/aura-tour-1.jpg"
};

export const EVENTS: EventData[] = [
  {
    name: "GOT Bhangra | 2nd Place | Johr Jawani Da Mela 2026 | Music Bhangra Category",
    slug: "jjd-26",
    description: "Johr Jawani Da Mela 2026 was a junior Bhangra competition held in Elk Grove, California — and we brought our kids team to compete for the very first time. Over four months of dedicated training, our young dancers worked hard every single week, learning choreography, building stamina, and developing the stage presence it takes to perform in front of a real crowd and panel of judges. Watching them grow from the first rehearsal to stepping onto that stage was something truly special. When it was all said and done, we placed 2nd, a result that reflects not just the talent of our students, but the heart and effort they poured into every practice. A special shoutout goes to Guransh Bajwa, who was awarded Best Dancer at the competition — his dedication and energy on stage truly stood out. We couldn't be more proud of every single one of them.",
    youtubeId: "8zDVK4cy4ic",
  },
  {
    name: "Diljit Dosanjh's Aura World Tour 2026",
    slug: "aura-tour-26",
    description: "One of the most unforgettable moments in Got Bhangra? history — we had the incredible honor of performing on stage at Diljit Dosanjh's Aura Tour 2026. Sharing the stage with one of the biggest names in Punjabi music was a surreal experience for our dancers, one that none of us will ever forget. Our team brought everything they had — energy, passion, and pure joy — in front of a massive crowd of thousands. This was more than a performance; it was a moment that showed our Got Bhangra family what is possible when you put in the work and stay committed to the culture. We are beyond grateful for the opportunity and proud of every dancer who stepped onto that stage.",
    youtubeId: "",
    photos: ["/images/events/aura-tour.webp"],
  },
  {
    name: "GOT Bhangra at Bhangra in the Swamp 2026",
    slug: "bits-26",
    description: "Bhangra in the Swamp 2026 was a senior Bhangra competition and one of the most challenging stages our team has stepped onto. Competing at the senior level means going up against some of the most experienced and polished teams in Southern California, and our dancers rose to that challenge with everything they had. The preparation was intense — weeks of drilling choreography, tightening formations, and pushing stamina to match the demands of a senior-level performance. Every practice session was a step toward something bigger, and the growth we saw in our dancers throughout that process was incredible. Stepping onto that stage at Bhangra in the Swamp represented a milestone for Got Bhangra? — proof that our program is developing serious, competitive talent. We are proud of how hard our team worked and the heart they brought to every single moment of that performance.",
    youtubeId: "ScPTT9oCs5c",
  },
  {
    name: "Got Bhangra at GHG Bhangra 2025",
    slug: "ghg-2025",
    youtubeId: "CeP0dhc7lJw",
  },
  {
    name: "Got Bhangra at Eastside Bhangra 2025",
    slug: "eastside-bhangra-2025",
    youtubeId: "Xw3tXcffsbQ",
  },
  {
    name: "Got Bhangra (Junior Category) at Back to the Roots 2025",
    slug: "back-to-the-roots-2025",
    youtubeId: "H0GH3sLsnvo",
  },
  {
    name: "Got Bhangra at GHG Bhangra 2024",
    slug: "ghg-2024",
    youtubeId: "DxUl1wUoNXA",
  },
  {
    name: "Diljit Dosanjh's Dil-Luminati World Tour 2024",
    slug: "dil-luminati-tour-2024",
    description: "Insert description here.",
    youtubeId: "",
    photos: ["/images/events/dil-luminati-tour.jpg"],
  },
  {
    name: "Got Bhangra (Junior Category) at Back to the Roots 2024",
    slug: "back-to-the-roots-2024",
    youtubeId: "Qa3oRwuRi24",
  },
  {
    name: "Got Bhangra at GHG Bhangra 2023",
    slug: "ghg-2023",
    youtubeId: "rBMgavPu7a8",
  },
  {
    name: "Diljit Dosanjh's Born to Shine World Tour 2022",
    slug: "born-to-shine-tour-2022",
    description: "Insert description here.",
    youtubeId: "",
    photos: ["/images/events/born-to-shine-tour.jpg"],
  },
];
