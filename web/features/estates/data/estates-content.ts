/**
 * Estate listing pages (Aviation City, Camelot): one shared template.
 * Facts come only from what the client supplied or what is printed on the estate signage
 * (Aviation City billboard: tagline, landmarks, plot sizes, certification marks).
 * Everything in [brackets] is a placeholder for the client to confirm before launch.
 */

/** Where buyers complete a purchase. Swap for an estate-specific AbodeFlex link when one exists. */
export const ABODEFLEX_URL = "https://www.abodeflex.ng/";

export type EstatePhoto = {
  src: string;
  alt: string;
  caption: string;
  /** CSS object-position, for keeping faces in frame */
  position?: string;
};

export type EstateFact = { label: string; value: string };

export type EstatePlot = { size: string; use: string; price: string };

export type Estate = {
  slug: "aviation-city" | "camelot";
  name: string;
  tagline: string;
  metaDescription: string;
  developer: string;
  area: string;
  /** short landmark phrase for the header line, e.g. "near Gateway Airport" */
  near?: string;
  chips: readonly string[];
  overview: string;
  highlights: readonly string[];
  facts: readonly [EstateFact, EstateFact, EstateFact, EstateFact];
  /** every photo; the first five fill the header gallery */
  photos: readonly EstatePhoto[];
  location: {
    body: string;
    nearby: readonly EstateFact[];
    panorama: EstatePhoto;
  };
  plots: {
    rows: readonly EstatePlot[];
    paymentPlan: string;
    openCount: string;
  };
  documents: {
    body: string;
    items: readonly EstateFact[];
    certifiedBy?: readonly string[];
  };
  onSite?: {
    title: string;
    body: string;
    photos: readonly EstatePhoto[];
  };
};

const allocation = (file: string, alt: string, caption: string, position?: string): EstatePhoto => ({
  src: `/ownership/annual/${file}.webp`,
  alt,
  caption,
  position,
});

export const aviationCity: Estate = {
  slug: "aviation-city",
  name: "Aviation City",
  tagline: "Access. Control. Legacy.",
  metaDescription:
    "Aviation City, a development by Abode. Plots and acres near Gateway Airport, Sagamu Interchange and Babcock University.",
  developer: "A development by Abode",
  area: "[Area, Ogun State]",
  near: "near Gateway Airport",
  chips: ["Batch one allocated", "LASRERA", "REDAN"],
  overview:
    "Plots and acres in a development by Abode, close to Gateway Airport, the Sagamu Interchange and Babcock University. Batch one has already been allocated to its new owners.",
  highlights: [
    "Batch one already allocated on site",
    "Access roads already cut through the land",
    "Plots from 500 sqm, plus acres for investors",
    "Close to Gateway Airport and the Sagamu Interchange",
  ],
  facts: [
    { label: "Plot sizes", value: "500–3,000 sqm" },
    { label: "Gateway Airport", value: "[— min]" },
    { label: "Title", value: "[Confirm]" },
    { label: "Status", value: "Allocating" },
  ],
  photos: [
    { src: "/estates/aviation-city/aerial-ridge.webp", alt: "Drone view over the Aviation City land, access roads cut through green bush", caption: "The land from the air", position: "50% 60%" },
    allocation("allocation-celebration", "Two new owners celebrating with their documents at the Aviation City billboard", "Batch one allocation", "55% 35%"),
    { src: "/estates/aviation-city/site-panorama.webp", alt: "Panorama of the cleared Aviation City site, palm trees and perimeter wall on the horizon", caption: "On the ground" },
    { src: "/estates/aviation-city/aerial-road.webp", alt: "Aerial of the road running along the estate's edge", caption: "The boundary road" },
    allocation("allocation-signing", "An owner smiling while signing allocation documents under the tent", "Signing day", "45% 40%"),
    { src: "/estates/aviation-city/aerial-valley.webp", alt: "Aerial looking over the valley beyond the estate", caption: "The valley" },
    { src: "/estates/aviation-city/canopy-north.webp", alt: "Top-down view of the tree canopy on the north side", caption: "North canopy" },
    { src: "/estates/aviation-city/canopy-south.webp", alt: "Top-down view of the tree canopy on the south side", caption: "South canopy" },
    allocation("allocation-trio", "Three owners with their documents at the billboard", "New owners"),
    allocation("allocation-billboard", "An owner with her Shared Prosperity bag at the billboard", "Shared Prosperity"),
    allocation("allocation-owner", "A new owner standing in front of the Aviation City billboard", "New owner", "50% 40%"),
    allocation("allocation-proud", "An owner holding her Shared Prosperity bag at the billboard", "Batch one"),
    allocation("allocation-joy", "An owner posing with her Shared Prosperity bag", "Batch one"),
    allocation("allocation-tent", "Owners reviewing documents together under the tent", "Under the tent"),
  ],
  location: {
    body: "Aviation City sits on the growth corridor named on its own signage: the airport, the interchange, the university and the free trade zone are all its neighbours.",
    nearby: [
      { label: "Gateway Airport", value: "[— min]" },
      { label: "Sagamu Interchange", value: "[— min]" },
      { label: "Sagamu–Benin Expressway", value: "[— min]" },
      { label: "Babcock University", value: "[— min]" },
      { label: "IPR Free Trade Zone", value: "[— min]" },
      { label: "Nigerian Customs Service", value: "[— min]" },
    ],
    panorama: {
      src: "/estates/aviation-city/site-panorama.webp",
      alt: "Panorama of the cleared Aviation City site under the afternoon sun",
      caption: "The site today",
    },
  },
  plots: {
    rows: [
      { size: "500 sqm", use: "[Residential]", price: "[₦ —]" },
      { size: "1,000 sqm", use: "[Residential]", price: "[₦ —]" },
      { size: "1,500 sqm", use: "[Residential / commercial]", price: "[₦ —]" },
      { size: "3,000 sqm", use: "[Commercial]", price: "[₦ —]" },
      { size: "Acres", use: "[Investment]", price: "[₦ — per acre]" },
    ],
    paymentPlan: "[Outright or instalments over — months]",
    openCount: "[— plots open]",
  },
  documents: {
    body: "Every allocation is backed by documents. The billboard on site carries the certification marks below.",
    items: [
      { label: "Title", value: "[Confirm title type]" },
      { label: "Survey plan", value: "[Confirm]" },
      { label: "Deed of assignment", value: "[Confirm]" },
      { label: "Allocation letter", value: "Issued on allocation day" },
    ],
    certifiedBy: ["Lagos State Co-operative", "LASRERA", "REDAN"],
  },
  onSite: {
    title: "Batch one, allocated",
    body: "On allocation day, the first owners met on the land, signed their documents under the tent and went home with Shared Prosperity bags.",
    photos: [
      allocation("allocation-gift-bags", "An owner holding up two Shared Prosperity bags at the billboard", "Shared Prosperity"),
      allocation("allocation-handover", "Two owners holding a Shared Prosperity bag together", "Handover", "50% 35%"),
      allocation("allocation-pointing", "An owner pointing proudly at the Aviation City billboard", "Batch one", "12% 50%"),
      allocation("allocation-friends", "Three friends seated in front of the Aviation City billboard", "New neighbours", "50% 30%"),
    ],
  },
};

export const camelot: Estate = {
  slug: "camelot",
  name: "Camelot",
  tagline: "[Camelot tagline]",
  metaDescription: "Camelot, an Abode estate. Walled, gated land with plots available through AbodeFlex.",
  developer: "An Abode estate",
  area: "[Area, State]",
  chips: ["Walled & gated", "[Status]"],
  overview:
    "A walled and gated estate with its access road already laid out along open land. [One line on what makes Camelot the right buy.]",
  highlights: [
    "Perimeter wall and gate in place",
    "Plots marked out across open land",
    "Laterite access road along the boundary",
    "[One more reason to buy]",
  ],
  facts: [
    { label: "Plot sizes", value: "[— sqm]" },
    { label: "[Landmark]", value: "[— min]" },
    { label: "Title", value: "[Confirm]" },
    { label: "Status", value: "[Status]" },
  ],
  photos: [
    { src: "/estates/camelot/aerial-plots.webp", alt: "Drone view over Camelot, plots marked out in the green with the access road along the edge", caption: "The plots from the air" },
    { src: "/estates/camelot/gate.webp", alt: "The green gate set into Camelot's perimeter wall", caption: "The gate" },
    { src: "/estates/camelot/horizon.webp", alt: "Low aerial over the estate towards the horizon", caption: "To the horizon" },
    { src: "/estates/camelot/aerial-site.webp", alt: "Aerial of the first structure going up beside the road", caption: "First structure" },
    { src: "/estates/camelot/aerial-foundation.webp", alt: "Top-down view of a foundation being laid beside the road", caption: "First foundations" },
    { src: "/estates/camelot/aerial-road.webp", alt: "Aerial of the access road curving past the plots", caption: "The access road" },
    { src: "/estates/camelot/aerial-plots-2.webp", alt: "Plots marked out in the green", caption: "The plots" },
    { src: "/estates/camelot/aerial-wide.webp", alt: "Wide aerial of Camelot and the surrounding land", caption: "The wider area" },
    { src: "/estates/camelot/road-panorama.webp", alt: "The laterite road running past Camelot's perimeter wall and gate", caption: "The road in" },
  ],
  location: {
    body: "[Two lines on the area: the roads, towns and landmarks that make this location valuable.]",
    nearby: [
      { label: "[Landmark]", value: "[— min]" },
      { label: "[Landmark]", value: "[— min]" },
      { label: "[Landmark]", value: "[— min]" },
      { label: "[Landmark]", value: "[— min]" },
    ],
    panorama: {
      src: "/estates/camelot/road-panorama.webp",
      alt: "Panorama of the laterite road running past Camelot's perimeter wall and gate",
      caption: "The road in",
    },
  },
  plots: {
    rows: [
      { size: "[Size A]", use: "[Residential]", price: "[₦ —]" },
      { size: "[Size B]", use: "[Residential]", price: "[₦ —]" },
      { size: "[Size C]", use: "[Commercial]", price: "[₦ —]" },
    ],
    paymentPlan: "[Outright or instalments over — months]",
    openCount: "[— plots open]",
  },
  documents: {
    body: "Every allocation is backed by documents. [Confirm which documents Camelot buyers receive.]",
    items: [
      { label: "Title", value: "[Confirm title type]" },
      { label: "Survey plan", value: "[Confirm]" },
      { label: "Deed of assignment", value: "[Confirm]" },
    ],
  },
};

export const estates = { "aviation-city": aviationCity, camelot } as const;
