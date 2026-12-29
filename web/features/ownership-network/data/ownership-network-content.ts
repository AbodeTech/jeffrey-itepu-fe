/**
 * Ownership Network page, set as "The Ownership Annual".
 * Member-facing copy is carried over from the previous page; new copy only describes what
 * the photos show. Photos with `src: null` have not been supplied yet (the car, Kenya,
 * Rwanda, prize winners) and render as labelled "photo coming" mounts. Drop the file
 * into public/ownership/annual/ and set the path to replace one.
 * Bracketed values like [Year] are placeholders for the client to confirm.
 */

import type { AnnualContentsEntry, AnnualFrame, AnnualPhoto, AnnualPortrait } from "@/features/annual";

export const ownershipOpening = {
  masthead: { title: "The Ownership Annual", edition: "Members' edition · [Year]" },
  lede: "A year inside the Abode Ownership Network: the trips, the prize nights, the allocations and the car, told through the members who earned them.",
  photo: {
    src: "/ownership/annual/allocation-handover.webp",
    alt: "Two members holding a Shared Prosperity bag together in front of the Aviation City billboard",
    position: "50% 30%",
  },
  caption: {
    title: "Allocation day, Aviation City",
    body: "Members met on the land, signed their documents and went home with Shared Prosperity bags.",
    folio: "p. 03",
  },
  print: {
    photo: { src: "/assets/associate-gallery-2.png", alt: "An associate at the National Museum of Qatar", position: "50% 60%" },
    caption: "p. 01 · Qatar",
  },
} as const;

export const ownershipContents: readonly AnnualContentsEntry[] = [
  { id: "qatar-rwanda", number: "01", title: "Qatar & Rwanda", note: "Recognition trips", href: "#qatar-rwanda" },
  { id: "prize-nights", number: "02", title: "Prize nights", note: "On stage", href: "#prize-nights" },
  { id: "allocation-day", number: "03", title: "Allocation day", note: "Aviation City", href: "#allocation-day" },
  { id: "kenya", number: "04", title: "Kenya", note: "Recognition trip", href: "#kenya" },
  { id: "the-car", number: "05", title: "The car", note: "Top associate", href: "#the-car" },
  { id: "apply", number: "06", title: "Your chapter", note: "Apply to join", href: "#apply", action: true },
];

export const ownershipRail = [
  { id: "foreword", number: "i", title: "Foreword" },
  { id: "qatar-rwanda", number: "01", title: "Qatar & Rwanda" },
  { id: "prize-nights", number: "02", title: "Prize nights" },
  { id: "allocation-day", number: "03", title: "Allocation day" },
  { id: "kenya", number: "04", title: "Kenya" },
  { id: "the-car", number: "05", title: "The car" },
  { id: "who-its-for", number: "ii", title: "Who it's for" },
  { id: "apply", number: "06", title: "Your chapter" },
  { id: "notes", number: "iii", title: "Questions" },
] as const;

export const ownershipForeword = {
  title: "Why this network exists",
  portrait: { src: "/about/about-hero-portrait.webp", alt: "Jeffrey Itepu, Co-Founder and CEO of Abode" },
  letter: [
    "Real estate participation should not be chaotic or confusing.",
    "The Ownership Network was built to provide clarity, coordination, and performance-based growth within the property ecosystem.",
    "Members operate within defined systems, receive structured guidance, and grow through measurable execution.",
    "This is organised opportunity.",
  ],
  signature: "Jeffrey Itepu",
  signatureRole: "Co-Founder & CEO, Abode",
  benefitsTitle: "What every member is given",
  benefits: [
    {
      title: "Structured Training",
      description: "Learn documentation, client positioning, disciplined sales processes, and long-term strategy.",
      photo: { src: "/ownership/annual/training-session.webp", alt: "A training session in a packed auditorium" },
    },
    {
      title: "Performance-Based Rewards",
      description: "Members are recognised and rewarded based on measurable performance.",
      photo: { src: "/ownership/annual/qatar-trip-winner.webp", alt: "A member holding an all-expense-paid trip to Qatar cheque" },
    },
    {
      title: "Global Exposure",
      description:
        "Top-performing members have travelled to destinations such as Qatar and Rwanda as part of structured recognition initiatives.",
      photo: { src: "/ownership/annual/qatar-world-cup.webp", alt: "A member at the FIFA World Cup Qatar 2022 sign" },
    },
    {
      title: "Access to Organised Opportunities",
      description: "Operate within coordinated property platforms aligned with defined systems.",
      photo: { src: "/ownership/annual/landlord-status.webp", alt: "Two members holding 'I own a piece of all' and 'Landlord status activated' signs" },
    },
    {
      title: "Community Support",
      description: "Work within a network that values accountability, clarity, and growth.",
      photo: { src: "/ownership/annual/community.webp", alt: "Network members together on stage" },
    },
  ],
} as const;

export const ownershipCarChapter = {
  id: "the-car",
  number: "05",
  title: "A brand-new car, awarded.",
  highlight: "car",
  body: "The top of the climb, and the network's highest recognition so far: a brand-new car, awarded to a top-performing associate for measurable results.",
  photo: { src: null, alt: "The car handover" } satisfies AnnualPhoto,
  credits: [
    { label: "Awarded to", value: "[Associate name]" },
    { label: "Year", value: "[Year]" },
    { label: "Earned by", value: "Measurable performance" },
  ],
} as const;

export const ownershipKenyaChapter = {
  id: "kenya",
  number: "04",
  title: "Kenya, on the network.",
  highlight: "Kenya",
  body: "Top performers travelled to Kenya as part of the network's structured recognition initiatives.",
  prints: [
    { photo: { src: null, alt: "Kenya trip, arrival" }, caption: "Kenya · Arrival", tilt: -4 },
    { photo: { src: null, alt: "Kenya trip, the group" }, caption: "Kenya · The group", tilt: 2 },
    { photo: { src: null, alt: "Kenya trip, out and about" }, caption: "Kenya · [Place]", tilt: -1.5 },
  ] satisfies { photo: AnnualPhoto; caption: string; tilt: number }[],
} as const;

export const ownershipQatarChapter = {
  id: "qatar-rwanda",
  number: "01",
  title: "Qatar & Rwanda.",
  highlight: "Qatar",
  body: "Top-performing members have travelled to destinations such as Qatar and Rwanda as part of structured recognition initiatives.",
  lead: { src: "/assets/associate-gallery-2.png", alt: "An associate celebrating at the National Museum of Qatar", position: "50% 55%" },
  prints: [
    { photo: { src: "/assets/associate-gallery-3.webp", alt: "An associate seated by the waterfront in Qatar" }, caption: "Qatar · Waterfront" },
    { photo: { src: "/assets/associate-gallery-1.webp", alt: "An associate at a heritage building in Qatar" }, caption: "Qatar · Heritage quarter" },
    { photo: { src: null, alt: "Rwanda trip" }, caption: "Rwanda" },
  ] satisfies { photo: AnnualPhoto; caption: string }[],
  pullQuote: {
    photo: { src: "/ownership/annual/qatar-trip-winner.webp", alt: "A member presented with an all-expense-paid trip to Qatar" },
    caption: "The cheque that started it: an all-expense-paid trip to Qatar.",
  },
} as const;

export const ownershipPrizeChapter = {
  id: "prize-nights",
  number: "02",
  title: "Recognised on stage.",
  highlight: "on stage",
  body: "Members are recognised and rewarded based on measurable performance, in front of the people they built it with.",
  photos: [
    { src: "/images/landing/AUG_6547.png", alt: "Members cheering together in the audience" },
    { src: "/images/landing/AUG_0076.png", alt: "Four members holding their certificates and a Certified Realtor sign" },
    { src: null, alt: "Prize winners on stage" },
    { src: "/images/landing/AUG_0178.png", alt: "A member holding a Certified Realtor sign" },
  ] satisfies AnnualPhoto[],
  quote: {
    text: "The system is organised. If you execute properly, the results follow.",
    name: "Ayodeji Ojo",
    role: "Sales Associate",
  },
} as const;

export const ownershipAllocationChapter = {
  id: "allocation-day",
  number: "03",
  title: "Owners, not just sellers.",
  highlight: "Owners",
  body: "At Aviation City's batch one allocation, members of the community met on the land, signed their documents and celebrated together.",
  photos: [
    { src: "/ownership/annual/allocation-celebration.webp", alt: "Two members celebrating with their documents and Shared Prosperity bags in front of the Aviation City billboard", position: "60% 30%" },
    { src: "/ownership/annual/allocation-trio.webp", alt: "Three members with their documents at the Aviation City billboard" },
    { src: "/ownership/annual/allocation-friends.webp", alt: "Three friends seated in front of the Aviation City billboard", position: "50% 30%" },
    { src: "/ownership/annual/allocation-gift-bags.webp", alt: "A member holding up two Shared Prosperity bags" },
    { src: "/ownership/annual/allocation-tent.webp", alt: "Members going through documents together under the tent" },
  ] satisfies AnnualPhoto[],
  estates: [
    { name: "Aviation City", href: "/aviation-city", note: "Batch one allocated" },
    { name: "Camelot", href: "/camelot", note: "Plots available" },
  ],
} as const;

export const ownershipWelcomes = {
  title: "A career that can fit your life.",
  intro: "This network welcomes:",
  items: [
    "Licensed realtors",
    "Entry-level professionals ready to learn",
    "Students and growth-minded individuals",
    "9–5 professionals seeking additional structured income",
    "Entrepreneurs expanding into real estate",
  ],
  note: "Many members begin part-time and grow steadily through consistent performance. If you are serious about growth, there is room for you.",
  quote: {
    text: "Before joining, I had interest but no structure. The training gave me clarity and direction.",
    name: "[Confirm member name]",
    role: "Sales Associate",
  },
  portraits: [
    { src: "/images/landing/AUG_8717.png", alt: "A graduate holding up her certificate", tag: "Certified", shape: "tall", dot: "orange", position: "50% 25%" },
    { src: "/images/landing/AUG_9388.png", alt: "A graduate celebrating in her cap and gown", tag: "Graduation day", shape: "round", dot: "blue", position: "50% 30%" },
    { src: "/ownership/annual/allocation-pair.webp", alt: "Two members at the Aviation City allocation", tag: "Allocation day", shape: "wide", dot: "ink", position: "50% 35%" },
  ] as const satisfies readonly [AnnualPortrait, AnnualPortrait, AnnualPortrait],
};

export const ownershipYourChapter = {
  title: "Your chapter starts here.",
  highlight: "Your chapter",
  cardTitle: "Apply to the Ownership Network",
  cardBody: "Apply in a few minutes. Selected applicants are contacted with onboarding information and next steps.",
  frames: [
    { photo: { src: "/images/landing/AUG_9543.png", alt: "Graduates celebrating together, certificates in the air" }, label: "Graduation day" },
    { photo: { src: "/ownership/annual/allocation-billboard.webp", alt: "A member with her Shared Prosperity bag at the Aviation City billboard" }, label: "Allocation · Aviation City" },
    { photo: { src: null, alt: "The car" }, label: "The car · awarded" },
    { photo: { src: "/images/landing/AUG_9402.png", alt: "Two graduates taking a selfie in their gowns" }, label: "Graduation" },
    { photo: { src: "/images/landing/AUG_8333.png", alt: "A graduate celebrating in front of a 'We have helped Nigerians become landowners' banner" }, label: "Landowner" },
  ] as const satisfies readonly [AnnualFrame, AnnualFrame, AnnualFrame, AnnualFrame, AnnualFrame],
};

export const ownershipNotes = {
  title: "Questions, answered.",
  intro: "Answers to common questions about joining and operating within the ownership network.",
  items: [
    {
      question: "Do I need experience?",
      answer:
        "No. The network is structured for both beginners and experienced professionals. You will follow clear onboarding and support systems.",
    },
    {
      question: "Can I participate alongside a 9–5 job?",
      answer:
        "Yes. Many associates begin part-time and grow with measurable routines designed to fit around existing work commitments.",
    },
    {
      question: "How do earnings work?",
      answer: "Earnings are tied to defined opportunities and verified execution, with performance tracked inside the network structure.",
    },
    {
      question: "Is training included?",
      answer:
        "Yes. Training is a core part of the network and covers positioning, communication, process flow, and execution standards.",
    },
    {
      question: "How are rewards earned?",
      answer: "Rewards are based on practical outcomes and accountability. Consistent performance unlocks increasing opportunities.",
    },
  ],
} as const;
