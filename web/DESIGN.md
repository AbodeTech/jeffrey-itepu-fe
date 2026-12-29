---
name: The Ownership Annual and The Listing
description: Two scoped worlds on Abode's site. The Annual is the printed members' annual on /ownership-network. The Listing is the premium property-listing template on /aviation-city and /camelot.
colors:
  annual-ink: "#102536"
  annual-ink-soft: "#4b5d6b"
  annual-mute: "#5b6b78"
  annual-table: "#e9eef2"
  annual-page: "#ffffff"
  annual-rule: "#d5dee5"
  annual-blue: "#05aaff"
  annual-blue-text: "#0072b0"
  annual-orange: "#ff4f01"
  annual-lounge: "#0d1c28"
  annual-lounge-soft: "#a9bccb"
  estate-ink: "#102536"
  estate-ink-soft: "#4b5d6b"
  estate-mute: "#5b6b78"
  estate-rule: "#d5dee5"
  estate-hairline: "#e6ecf2"
  estate-wash: "#f4f7f9"
  estate-page: "#ffffff"
  estate-blue: "#05aaff"
  estate-blue-hover: "#0499e5"
  estate-blue-text: "#0072b0"
  estate-orange-text: "#c73d00"
typography:
  display:
    fontFamily: "Agrandir, var(--font-agrandir), sans-serif"
    fontSize: "clamp(2.75rem, 5.4vw, 4.75rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Agrandir, var(--font-agrandir), sans-serif"
    fontSize: "clamp(2.4rem, 5.4vw, 4.6rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Agrandir, var(--font-agrandir), sans-serif"
    fontSize: "30px"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Delight, var(--font-delight), sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Delight, var(--font-delight), sans-serif"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.2em"
  folio:
    fontFamily: "Agrandir, var(--font-agrandir), sans-serif"
    fontSize: "13px"
    fontWeight: 400
    fontFeature: "\"tnum\" 1"
  listing-display:
    fontFamily: "Agrandir, var(--font-agrandir), sans-serif"
    fontSize: "clamp(2.25rem, 4vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  listing-section:
    fontFamily: "Agrandir, var(--font-agrandir), sans-serif"
    fontSize: "30px"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  listing-price:
    fontFamily: "Agrandir, var(--font-agrandir), sans-serif"
    fontSize: "34px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontFeature: "\"tnum\" 1"
  listing-fact:
    fontFamily: "Agrandir, var(--font-agrandir), sans-serif"
    fontSize: "19px"
    fontWeight: 700
    fontFeature: "\"tnum\" 1"
  listing-body:
    fontFamily: "Delight, var(--font-delight), sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  listing-label:
    fontFamily: "Delight, var(--font-delight), sans-serif"
    fontSize: "11px"
    fontWeight: 400
    letterSpacing: "0.16em"
rounded:
  mount: "2px"
  card: "4px"
  page: "6px"
  control: "10px"
  rail: "14px"
  quote: "24px"
  field-rise: "48px"
  pill: "999px"
  listing-tile: "6px"
  listing-photo: "8px"
  listing-segment: "10px"
  listing-button: "12px"
  listing-lead: "14px"
  listing-card: "16px"
spacing:
  gutter-mobile: "16px"
  gutter-tablet: "24px"
  gutter-desktop: "40px"
  section-top-mobile: "80px"
  section-top-tablet: "96px"
  section-top-desktop: "128px"
  container: "1320px"
  spread: "1480px"
  listing-gallery-gap: "8px"
  listing-section-gap: "64px"
  listing-card-column: "400px"
components:
  contents-action-chip:
    backgroundColor: "{colors.annual-ink}"
    textColor: "{colors.annual-page}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  contents-action-chip-hover:
    backgroundColor: "{colors.annual-blue-text}"
  print:
    backgroundColor: "{colors.annual-page}"
    padding: "12px 12px 14px"
  portrait-tag:
    backgroundColor: "{colors.annual-page}"
    textColor: "{colors.annual-ink}"
    rounded: "{rounded.pill}"
    padding: "6px 14px 6px 6px"
  quote-card:
    backgroundColor: "{colors.annual-page}"
    textColor: "{colors.annual-ink}"
    rounded: "{rounded.quote}"
    padding: "20px 24px"
  invitation-card:
    backgroundColor: "{colors.annual-page}"
    textColor: "{colors.annual-ink}"
    rounded: "{rounded.card}"
    padding: "8px"
  chapter-rail-active:
    backgroundColor: "{colors.annual-ink}"
    textColor: "{colors.annual-page}"
    rounded: "{rounded.control}"
  listing-cta:
    backgroundColor: "{colors.estate-blue}"
    textColor: "{colors.estate-ink}"
    rounded: "{rounded.listing-button}"
    height: "48px"
    padding: "0 24px"
  listing-cta-hover:
    backgroundColor: "{colors.estate-blue-hover}"
  listing-secondary:
    backgroundColor: "{colors.estate-page}"
    textColor: "{colors.estate-ink}"
    rounded: "{rounded.listing-button}"
    height: "44px"
  size-segment:
    backgroundColor: "{colors.estate-page}"
    textColor: "{colors.estate-ink}"
    rounded: "{rounded.listing-segment}"
    height: "40px"
  size-segment-selected:
    backgroundColor: "{colors.estate-ink}"
    textColor: "{colors.estate-page}"
  price-card:
    backgroundColor: "{colors.estate-page}"
    textColor: "{colors.estate-ink}"
    rounded: "{rounded.listing-card}"
    padding: "20px"
  listing-chip:
    backgroundColor: "{colors.estate-page}"
    textColor: "{colors.estate-ink}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
---

# Design System: The Ownership Annual and The Listing

## Overview

**Creative North Star: "The Ownership Annual" (with "The Listing" for estates)**

The site carries two scoped worlds. Each was chosen by the user for its own surface, and neither leaks into the other.

**The Ownership Annual** (`/ownership-network` only, under the `.annual` wrapper). The Ownership Network is presented as a glossy members' annual lying open on a cool table. Every reward is a chapter. The book is white pages on a pale blue-grey ground, with deep ink type at book-title scale. Photographs run full-bleed to the page edge, and loose white-bordered prints are laid across the seams. The book's own apparatus (running head, contents list, page-foot folios) does the navigating, so no labels need to shout over the titles. Three grounds give the book its rhythm. Page and table carry the chapters. A drenched Abode-blue field is the chapter divider, with members floating on it as rounded portraits. The deep-ink members' lounge is the close: a salon hang of framed moments, with a white invitation card holding the application form. Orange marks the one word that matters per spread. There is one motion idea: prints and portraits sit on their own planes and drift against the scroll.

**The Listing** (`/aviation-city` and `/camelot`, under the `.estate` wrapper). An estate is presented as a premium property listing, the format Nigerian buyers already use to shop for land online: a photo gallery, a facts row and a price card, done with more care than the portals. It is a white page with ink text and hairline rules. Agrandir names the estate and its sections, and Delight carries the reading. The page leads with a gallery (five tiles, four at desktop), and a sticky white price card rises into the gallery's corner. In that card, a segmented size picker updates the price in place. The Listing deliberately refuses the Annual's chapter structure: no folios, no prints, no drift.

**Scope.** Home, about, foundation, book-jeff, learn, webinar and admin are outside both worlds and keep the site's incumbent look. The shared Navbar and Footer are incumbent site chrome that sit above and below both worlds. They are not components of either world.

**Shared ground.** Both worlds use the same ink (#102536), Abode Blue as a surface only, Deep Print Blue for blue text on white, the Agrandir 700 / Delight 400 pairing, a 2px Deep Print Blue focus ring at a 3px offset, and the same revert-layer reset.

**Key Characteristics:**
- Annual: white pages (#ffffff) on a cool table (#e9eef2), with numbering kept in folios and the contents list, never over a title.
- Annual: three grounds in order (page/table chapters, blue-field divider, ink lounge close), and scroll-linked plane drift as the only motion.
- Listing: a white page with hairline rules, a gallery (five tiles, four at desktop), a facts row and a sticky price card with a size picker.
- Listing: one blue action with ink text ("Reserve on AbodeFlex"), with "Book a site inspection" as the bordered alternative.
- Both: ink text, never pure black. Agrandir 700 for titles, Delight 400 for reading. Unknown facts stay visibly bracketed.

## Colors

The palette is cool paper and ink. One saturated brand blue is used as a surface or action fill, and orange is held to a narrow emphasis role.

### Primary
- **Abode Blue** (annual-blue / estate-blue): in the Annual, the chapter-divider ground and the lounge's focus ring. In the Listing, the fill of the Reserve action (main CTA, close band, phone bar). It is a surface, never text on white.
- **Abode Blue Hover** (estate-blue-hover): the hover state of the Listing's Reserve action.
- **Deep Print Blue** (annual-blue-text / estate-blue-text): every blue word or glyph on white. That covers the masthead title, contents hover, focus rings, the Listing's map-pin and document-check icons, and link hover.

### Secondary
- **Signal Orange** (annual-orange): Annual only. Marks the one emphasised word per spread at display and headline size ("feels"), plus the pull-quote marks in the prize chapter and one portrait-tag dot.
- **Burnt Orange** (estate-orange-text): Listing only. The estate's tagline under its name (Agrandir 700, 17px), where Signal Orange would fail contrast.

### Neutral
- **Ink** (annual-ink / estate-ink): all titles and body copy. It also provides the active chip and the selected size-segment fill, the ink rule above each Listing section and above the facts row, and the ink-outlined certification pills.
- **Soft Ink** (annual-ink-soft / estate-ink-soft): ledes, body paragraphs, captions, the folio number and table use columns.
- **Margin Grey** (annual-mute): Annual contents notes, running feet and fine print.
- **Listing Grey** (estate-mute): the breadcrumb, fact labels, table headers, travel times, photo captions and the price card's fine print.
- **Table** (annual-table): the surface the Annual book lies on, and an alternate chapter ground.
- **Page** (annual-page / estate-page): book pages, prints, the invitation card, the Listing page and the price card.
- **Hairline** (annual-rule / estate-rule): contents and folio rules, the Listing's chip borders, unselected size segments, the secondary button border and the table header rule.
- **Fine Hairline** (estate-hairline): Listing row dividers, the price card border and the phone bar's top rule.
- **Wash** (estate-wash): the Listing's closing band, photo-tile placeholders and the photo-count chip's hover state.
- **Lounge** (annual-lounge): the Annual's closing ground, lit by two faint radial glows.
- **Lounge Mist** (annual-lounge-soft): frame captions on the lounge.

### Named Rules
**The Ink-on-Blue Rule.** (Both worlds.) Text on Abode Blue is always Ink, never white. This covers the Annual's blue field, the Listing's Reserve buttons, and the shared Navbar CTA. White sits on the field only as a surface (portrait tags, the quote card).

**The Deep Blue Text Rule.** (Both worlds.) Blue text or a blue glyph on white is always Deep Print Blue. Abode Blue is never used as text on white.

**The One Orange Word Rule.** (Annual.) Signal Orange marks one word or phrase per spread, in the title. It is never a fill, a button or a border.

**The Blue Reserve Rule.** (Listing.) Abode Blue fills the Reserve action and nothing else on the Listing page. The CTA carries Ink text and an Ink arrow. Every other control is white, bordered, or Ink-filled.

## Typography

**Display Font:** Agrandir (400 and 700, both real cuts)
**Body Font:** Delight (400 only)

**Character:** Agrandir's wide, confident bold sets titles, names and figures. Delight's quiet single weight carries the reading. Emphasis in body text comes from colour or a switch to Agrandir, never from a heavier Delight.

### Hierarchy: the Annual
- **Display** (Agrandir 700, clamp 2.75–4.75rem, line-height 0.98, -0.035em, balanced wrap): the opening spread's title, one per page.
- **Headline** (Agrandir 700, clamp 2.4–4.6rem, same leading and tracking): chapter titles. Blue-field titles run slightly larger.
- **Title** (Agrandir 700, 24–30px, -0.02em): caption plates and the allocation chapter's estate links. Contents rows and pull quotes use the same face at 17–22px.
- **Body** (Delight 400, 17–18px, line-height 1.7, 42–52ch): chapter text.
- **Label** (Delight 400, 10–11px, uppercase, 0.14–0.24em tracking): used only in mastheads, running feet, print and frame captions, and data headers.
- **Folio** (Agrandir 400, 11–13px, tabular figures): page numbers ("p. 03") and contents numbers ("01").

### Hierarchy: the Listing
- **Listing Display** (Agrandir 700, clamp 2.25–3.25rem, line-height 1.02, -0.035em, balanced wrap): the estate name, once per page. The closing title ("Own a piece of …") uses the same face at clamp 2–2.9rem.
- **Listing Section** (Agrandir 700, 26px on phones, 30px from sm): section titles (Location, Plot sizes & pricing, Documents & certification, photos).
- **Listing Price** (Agrandir 700, 34px, line-height 1, -0.02em, tabular): the price card figure. Plot-table sizes and prices use Agrandir 700 at 16–20px.
- **Listing Fact** (Agrandir 700, 19px, tabular): facts-row values. Document names use Agrandir 700 at 16px.
- **Listing Body** (Delight 400, 16–17px, line-height 1.65, 62ch): the overview and section text. Rows and highlights are 15px, meta text is 13–14px.
- **Listing Label** (Delight 400, 11px, uppercase, 0.16em, Listing Grey): used only for facts-row terms and plot-table column headers.

### Named Rules
**The Revert-Layer Rule.** (Both worlds.) The site's global `p` and `h1–h3` sizes are unlayered. Inside `.annual` and `.estate` they are rolled back with `revert-layer` (font-size, line-height, letter-spacing, text-align), so utility classes set the type. Each world then sets its own heading leading and tracking in `@layer base`. Never fight the globals with `!important`.

**The No Faux-Bold Rule.** (Both worlds.) Delight ships only at 400. Never apply a bold weight to it. Set the text in Agrandir 700 instead.

**The Naira Sign Rule.** (Listing.) Neither brand font contains the naira sign (U+20A6). Every price renders through the EstatePrice component, which swaps each ₦ for a drawn SVG sign matched to Agrandir Bold's N. A raw ₦ string in markup falls back to a system face and is a defect.

## Layout

**Annual.** Chapters sit in a 1320px container with 16 / 24 / 40px side gutters (phone / tablet / desktop) and 80 / 96 / 128px top padding. The opening spread is wider (1480px) and inset on the table. On desktop it fills the viewport below the nav as two pages: text on the left, one full-bleed photo on the right, with a soft shaded gutter between them. Chapters split asymmetrically. On phones, spreads stack and scattered prints fall into a two-column grid. Every chapter ends with a folio row. The floating chapter rail appears only at 1280px and up.

**The Folio Rule.** (Annual.) Chapter numbers live in the page foot, the contents list and the chapter rail. They are never set as a label above a title.

**Listing.** The page uses the same 1320px container and 16 / 24 / 40px gutters. The page opens with a breadcrumb ("Estates / name"), then the name block on the left and the certification chips on the right. Next comes the gallery, an 8px-gap grid. On desktop the gallery is a 2fr / 1fr / 1fr, two-row grid, clamp(360px, 44vh, 420px) tall. The lead aerial spans both rows. The fifth tile hides at lg, so the price card can rise into that corner. From sm to lg the gallery is four tiles in a row under a 16:9 lead. Below sm, only the 4:3 lead shows. Below the gallery is a two-column grid (minmax(0,1fr) and a 400px card column, 56px gap). The price card is sticky at 96px from the top and lifted 160px into the gallery. The main column stacks the facts row, the overview, and sections 64px apart. Each section opens with a 1px Ink rule and a 24px top pad. The page closes on a full-width Wash band. On phones, a fixed bottom bar (name, "From" price, Reserve) slides in only after the price card has scrolled above the viewport.

**The Bracket Rule.** (Listing.) A fact the client has not confirmed renders as a visible bracketed placeholder in the data file ("[₦ —]", "[— min]", "[Confirm]"). Never invent a price, travel time, title or count, and never hide an empty field.

## Elevation & Depth

**Annual.** Depth is physical: paper objects resting on a surface. Shadows are long, soft and tinted with ink, cast downward. Nothing glows and nothing is hard-offset. The ink lounge deepens its shadows to near-black.

**Listing.** The page is flat. Depth is limited to two floating things: the price card and the photo-count chip on the lead tile. The phone bar uses a hairline and a 95% white backdrop blur instead of a shadow.

### Shadow Vocabulary
- **Open book** (`0 30px 60px -20px rgba(16,37,54,0.28), 0 2px 0 rgba(16,37,54,0.05)`): the Annual's opening spread.
- **Loose print** (`0 22px 40px -12px rgba(16,37,54,0.38), 0 2px 6px rgba(16,37,54,0.12)`): Annual prints.
- **Floating portrait** (`0 28px 50px -18px rgba(4,52,86,0.55)`): portraits and the quote card on the blue field.
- **Framed on the wall** (`0 30px 50px -16px rgba(0,0,0,0.6)`): lounge frames.
- **Invitation card** (`0 40px 80px -20px rgba(0,0,0,0.65)`): the lounge card.
- **Rail** (`0 14px 34px -12px rgba(16,37,54,0.35)`): the chapter rail.
- **Price card** (`0 24px 50px -22px rgba(16,37,54,0.32)`): the Listing's price card.
- **Photo-count chip** (`0 8px 20px -8px rgba(16,37,54,0.45)`): the "View all N photos" chip on the Listing's lead tile.

**The Paper Rule.** (Both worlds.) A shadow means an object that floats (a page, print, portrait, frame, card or chip). Flat type, rules, tiles and sections never carry one.

## Shapes

**Annual.** Paper is nearly square: pages 6px, the invitation card 4px outside and 2px inside, photo windows at 3px or unrounded. Prints sit slightly off square (rotated -3° to 4°). Controls are 10px. Members on the blue field are the soft exception: full capsules and circles, tagged with white pills. The section after a blue field rises into it on a 48px rounded top.

**Listing.** Photo tiles are 6px. The gallery's outer corners are 14px (the lead tile's left side and the top-right tile), so the gallery reads as one rounded block. Section photos are 8px and the location panorama is 10px. Buttons are 12px, size segments 10px, and the price card 16px. Chips and certification marks are full pills with a 1px border (Hairline for status chips, Ink for certification marks). Highlight bullets are 20px Ink discs with a white check.

## Components

### Annual: Contents list
The opening spread's table of contents is the page's navigation and its primary call. Rows are separated by hairlines: folio number, Agrandir 700 title, small grey note. The last row is the action: a Deep Print Blue title and an Ink pill ("Apply to join") that turns Deep Print Blue on hover.

### Annual: Prints
White-bordered photographs (10–12px border, slightly deeper at the foot), with an optional uppercase caption, tilted and drifting.

### Annual: Photo-pending mount
A client photo that hasn't been supplied yet renders as an empty album mount. It has a pale ground, an inset dashed frame, an image-plus line icon and the uppercase label "[subject] photo coming". It must read as unfinished, never as a finished image.

### Annual: Blue field
The chapter divider. It has an Abode Blue ground, an Ink title and Ink copy, and floating member portraits with white pill tags (a coloured dot plus a short label). An optional white quote card sits at a 24px radius.

### Annual: Estate index
In the allocation chapter, a white page lists the estates as links. Each row has an Agrandir 700 name (24–28px), a grey note, and an Ink-outlined 44px circle with an arrow. On hover, the name turns Deep Print Blue and the circle fills Deep Print Blue with a white arrow. This is the Annual's hand-off to the Listing pages.

### Annual: Members' lounge
The closing chapter. It has an Ink ground, a white headline, and a salon hang of framed photos with Lounge Mist captions. A sticky white invitation card holds the shared RegistrationForm. Inside the lounge, the form is re-inked: Ink fills wherever it hard-codes #05AAFF, and Deep Print Blue for its blue text and radio states. Focus rings switch to Abode Blue.

### Annual: Chapter rail, masthead and folio
The chapter rail is a fixed left tab (xl and up): white at 95% with a backdrop blur and a 14px radius. Its folio numbers expand to titles, and the current chapter shows as an Ink chip. The masthead is one Ink rule under a tracked uppercase line. The folio is one hairline over a running foot on the left and "p. 03" on the right.

### Annual: Motion (plane drift)
Prints, portraits and frames travel -20 to -110px as they pass through the viewport. Content is fully visible at rest. Under reduced motion every plane stays still.

### Listing: Buttons
- **Reserve (primary):** Abode Blue fill, Ink text and Ink up-right arrow, 12px radius. It is 48px tall in the price card and close band, and 44px in the phone bar. Hover moves the fill to Abode Blue Hover. It always opens AbodeFlex in a new tab.
- **Book a site inspection (secondary):** white with a 1px border, Ink text, 12px radius. In the price card it is 44px tall with a Hairline border that darkens to Ink on hover. In the close band it is 48px tall with an Ink border and a Wash fill on hover.
- **Focus:** 2px Deep Print Blue outline, 3px offset, 6px radius.

### Listing: Price card
The signature component. It is a white card with a 16px radius, a Fine Hairline border, the price-card shadow and 20px padding. It shows a "{size} plots from" line, the price in Listing Price type, then use and open count. Next comes the size picker. Native radio inputs are visually hidden behind 40px segments (Hairline border, 10px radius, up to five per row). The selected segment is an Ink fill with white text, and hover darkens the border to Ink. Keyboard focus shows the Deep Print Blue ring on the segment. The price element is keyed to the selection, so each new size settles in: 320ms on cubic-bezier(0.16, 1, 0.3, 1), from 0 opacity, 6px down and a 3px blur. Under reduced motion there is no animation. The price is announced politely to screen readers. Below the picker sit Reserve, then Book a site inspection, then a hairline and the payment-plan fine print.

### Listing: Gallery
This is five tiles from the estate's photo set (layout in Layout). The lead tile carries a white "View all N photos" chip with a 10px radius, 13px text and an images icon. The chip sits bottom-right on phones and bottom-left on desktop, so the overlapping price card never covers it. The chip links to the full photo grid lower on the page.

### Listing: Facts row and data rows
The facts row is a definition list between two Ink rules: two columns on phones, four from sm. Each fact has a Listing Label term over a Listing Fact value. Location, documents and the plot table use Fine Hairline row dividers. Plots render as a table from sm and as a stacked list on phones. Document names carry a Deep Print Blue badge-check icon.

### Listing: Chips
Full-pill status and certification marks: 13px Delight Ink text and a 1px border, 6px by 14px padding. Status chips use a Hairline border, and the "On the estate signage" marks use an Ink border.

### Listing: Phone reserve bar
A phone-only (below lg) bar fixed to the bottom. It is white at 95% with a backdrop blur and a Fine Hairline top border. It holds the estate name in Agrandir 700, a "From" price through EstatePrice, and a compact Reserve button. The bar slides up (300ms, the same settle curve) only once the price card has scrolled above the viewport, and it is removed from the tab order while hidden.

### Navigation (shared incumbent chrome)
The site Navbar sits above both worlds and is not part of either. It includes an Estates dropdown. Its #05AAFF CTA carries Ink text (#0F2433), following the Ink-on-Blue Rule. The Footer is likewise incumbent.

## Do's and Don'ts

### Do:
- **Do** wrap Annual surfaces in `.annual` and Listing surfaces in `.estate`, and use each wrapper's custom properties rather than raw hex.
- **Do** set text on Abode Blue (#05aaff) in Ink (#102536), in both worlds.
- **Do** use Deep Print Blue (#0072b0) for blue text and glyphs on white, in both worlds.
- **Do** mark exactly one word per Annual spread in Signal Orange (#ff4f01), inside the title.
- **Do** end each Annual chapter with a folio row and put chapter numbers there.
- **Do** render every Listing price through EstatePrice so the naira sign is drawn, not typed.
- **Do** keep unconfirmed estate facts as visible [bracketed] placeholders until the client confirms them.
- **Do** make Reserve on AbodeFlex the only Abode Blue control on a Listing page, with Ink text.
- **Do** keep each world's one motion idea still under reduced motion (plane drift in the Annual, the price settle and bar slide in the Listing).

### Don't:
- **Don't** put white text on Abode Blue (#05aaff), on a field, a button or the Navbar CTA.
- **Don't** set numbered or tracked uppercase labels above titles. Uppercase labels belong to mastheads, feet, captions, fact terms and data headers.
- **Don't** bold Delight. Switch to Agrandir 700.
- **Don't** use Signal Orange as a fill, border or button colour.
- **Don't** fake a member photo with stock or AI imagery. Use the pending mount.
- **Don't** type a raw ₦ in Listing markup, or invent a price, travel time or title to fill a placeholder.
- **Don't** carry Annual devices (folios, prints, drift, the blue field) onto the Listing, or Listing devices onto the Annual.
- **Don't** apply either world to routes outside its scope: the Annual is /ownership-network only, and the Listing is /aviation-city and /camelot only.
