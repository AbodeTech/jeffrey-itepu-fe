# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Prospective associates** visiting /ownership-network: Nigerian professionals (9–5 workers, students, licensed realtors, entrepreneurs) weighing whether to join Abode's Ownership Network and sell real estate part-time or full-time. They want proof that effort turns into income and recognition.
- **Prospective land buyers** visiting estate pages (Aviation City, Camelot): people deciding whether to buy plots in an Abode development, often after an associate has shared the link.

## Product Purpose

Personal site of Jeffrey Itepu, Co-Founder & CEO of Abode. Alongside his story, speaking and mentorship, it recruits associates into the Abode Ownership Network and showcases Abode's estate developments. Success means completed Ownership Network applications and estate visitors moving on to AbodeFlex to buy.

## Positioning

The Ownership Network is a structured, performance-rewarded way into real estate sales. Training and systems come first, and top performers have earned real rewards: international trips (Qatar, Rwanda, Kenya), prizes at award events, and a car. Abode estates are developments where members of the community physically receive allocations of their land.

## Operating Context

- Ownership Network applications go through the on-page RegistrationForm (`variant="ownership-network"`) and the /ownership-network/apply page, then to Supabase via /api/ownership-network.
- Estate purchases happen on AbodeFlex, Abode's platform. Estate pages link out to it; they don't sell on-site.
- Allocation days are on-site events: buyers visit the land, sign documents under tents, collect branded "Shared Prosperity" gift bags and pose at the estate billboard.

## Capabilities and Constraints

- Next.js 16 App Router, React 19, Tailwind v4, framer-motion. Feature modules live in `features/<name>/` and pages in `app/`.
- Estates: **Aviation City** ("A Development by Abode", tagline on billboard "Access. Control. Legacy.", plots & acres, sizes on billboard 500 / 1000 / 1500 / 3000 sqm, nearby landmarks named on the billboard: Gateway Airport, Sagamu Interchange, Sagamu–Benin Expressway, Babcock University, IPR Free Trade Zone, Nigerian Customs Service; certification marks: Lagos State Co-operative, LASRERA, REDAN) and **Camelot**.
- **Undecided / placeholder:** estate locations, prices, exact plot sizes, title documents, payment plans, amenities and the AbodeFlex destination URL. Show these as clearly marked placeholders until the client supplies them.

## Brand Commitments

- Fonts: Agrandir (headings, real bold), Delight (body, single weight, never faux-bold), Photograph Signature (script).
- Brand blue #05AAFF for primary actions, orange #FF4F01 accent words, ink #233A4A.
- The Abode wordmark and the "A Development by Abode" lockup appear on estate signage.

## Evidence on Hand

- Ownership Network photos: `public/assets/` (structured-training, pbr, global-exposure, aoo, community-support, associate-gallery-*, ownership-join-network, founder) and speaking photos in `public/images/speaking/`.
- Rewards that have actually happened: Qatar trip, Rwanda trip, Kenya trip, prize winners at events, a car awarded. Photos of the Kenya trip, prize winners and the car are **not yet supplied**; use placeholders.
- Aviation City: drone aerials, a ground panorama and batch-one allocation-day photos (Google Drive, imported to `public/estates/aviation-city/`).
- Camelot: drone aerials, gate and road panoramas (Google Drive, imported to `public/estates/camelot/`).
- Testimonials: the existing two Ownership Network quotes use one name, "Ayodeji Ojo", for both. Don't invent more.

## Product Principles

1. Show real outcomes, not promises: rewards, allocations and trips are presented as things that happened to real members.
2. Structure before hype: excitement about rewards always sits on top of the training and systems that earn them.
3. Never fabricate facts: prices, sizes, locations and testimonials come from the client or stay visibly marked as placeholders.
4. One clear next step per surface: apply on the Ownership Network page, continue to AbodeFlex on estate pages.
