# Vaultline changelog

Every update to `v4ultline/` is logged here, newest first.
Live: http://funstat.xyz/v4ultline/

---

## 2026-12-11 · Lighter site, Spin on its own page

- New page **Spin** (`spin.html`): Vaults with odds, the roulette, rarities, all Spin cars. It has its own link in the header on every page.
- How it works no longer has anything about the Spin. It is now: steps, costs, voting, exit.
- FAQ removed from How it works and from the footer.
- Less text everywhere, except the roadmap:
  - Home: shorter intro, cards and safety rules; the vault block is three lines.
  - How it works: one line per step; the worked example, the second timeline and the extra intros are gone.
  - Car page: the "What you own" block is gone, with one line about risk in the buy panel instead; the backers list is shorter.
  - Profile: achievements hidden; section subtitles removed.
  - Market: the rules are now four short points instead of two 6-step lists and six cards.

## 2026-12-11 · Two ways to join, header split by function

### Main page
- The hero stays "A share of the whole car". The text now names both options: invest in a car you choose, or let the Spin pick one. Buttons: **Browse cars** and **Two ways to join ↓**.
- New **Two ways to join** block right under the hero:
  - **Invest in a car you choose** (main, marked "Investment"):
    - from 100 USDC, you pick the car, full refund if the pool doesn't fill;
    - main risk: the car's price moves;
    - three steps, then Browse cars and How investing works.
  - **Let the Spin pick** (marked "Game of chance"):
    - from 50 USDC, the Spin picks at shown odds, full refund if the pool doesn't fill;
    - main risk: you don't choose the car;
    - "Only play with money you can afford to lose. 18+";
    - Try the Spin and See the odds.
- This replaces the earlier "How Vaultline works" row.

### Header on every page: page actions on the left, site navigation on the right
- **Left, after the logo:** small links and buttons for the page you are on. The one you are reading is highlighted as you scroll.
  - Home: Two ways · Pipeline · Safety · Vault · What's next
  - How it works: Steps · Costs · Project · Exit · Spin · FAQ
  - Cars: Results · Filters · Compare
  - Car page: Pool · Specs · Dealer · Inspection · Costs · Documents · Questions
  - Profile: Pools · Profit · Cards · Activity · Copy link
  - Roadmap: Phases · Shipped · Vote · Ideas · FAQ
  - Market: breadcrumb
- **Right:** Cars · How it works · Market · Roadmap (current page marked), Profile with the balance inside it, and Pick a car.
- The second row under the header is gone, so the header is one line on every page. The separate balance pill is merged into Profile.
- Phones: logo, Pick a car and a menu. The menu shows "On this page" buttons first, then the site pages and the balance.

---

## 2026-12-09 · How it works rebuilt for the chip-in model, car page Q&A

### How it works (explore.html)
- Intro: how a car is listed, funded, bought and owned, what it costs and how you get your money out. The Spin comes last.
- **Six steps** rewritten: Pick a car → Chip in → The pool fills (deadline, full refund) → The car is bought (within 5 days) → Vote with your share → Earn or exit. The example uses a real listing (the 911 from Northgate Motors).
- New **What it costs** table: every cost, who pays it and how much, including Market fees and costs from year two. Under it, a timeline: listed → up to day 40 → +5 days → +7–10 days → in the vault.
- New **Getting your money out**: sell your share, owners vote to sell the car, or Recycle.
- The Spin now sits under its own heading, **The Spin, optional**, followed by the Vaults, the Spin and its cars.
- FAQ rewritten for the new model, 9 questions:
  - what you own, and what happens if the pool does not fill;
  - where the cars come from, who checks them, and whether the mileage is verified;
  - selling your share;
  - repairs, insurance and storage;
  - whether you can drive the car;
  - the minimum, and who can take part.
- The section row reads: Six steps, Costs, Your project, Exit, Spin, Spin cars, FAQ.

### Car pages
- **Watch** and **Copy link** buttons by the title. Watch is the same list as the heart in the catalogue.
- New **Questions about this car**: answered questions from the dealer and Vaultline, plus a form to ask your own.

---

## 2026-12-09 · A real opening page, stricter design

### Main page = the opening page
- The hero explains the product in one paragraph: buy real cars together, pick an inspected car from a dealer, chip in from $100, the car is bought, insured and stored, you own your share, vote, and can sell any time.
- Buttons: **Browse cars** (to the catalogue) and **How it works**.
- The "Cars being funded now" grid and its chip-in window moved off the main page. Picking and buying happens in the catalogue (cars.html) and on each car's page.
- The three hover cards are now a plain **How Vaultline works** row of 3 steps, each with a link to where you do it (Browse cars · See a listing · Open the Market). The Spin is one line under it.
- New **What protects your money** block, 6 rules: full refund, price fixed with the dealer, independent inspection, insured and stored, costs up front, exit when you want.
- Removed the "Everything else, on one page" tiles (the header already links every page).
- Page order: Hero → How it works → Pipeline → What protects your money → Where your car lives → Roadmap → Browse cars.
- Footer links: Cars, How it works, Spin, Market, Profile, Roadmap, FAQ.

### Stricter design (all pages)
- **No magnetic buttons** anywhere: buttons no longer follow the cursor.
- Cards and buttons no longer lift on hover. Only the colour and border change.
- Same corners everywhere: 8px buttons and fields, 6px small tags, 10px cards. No more round pills.
- Section headings are aligned left everywhere.
- The big footer wordmark is dimmer.

---

## 2026-12-09 · Car catalogue (cars.html)

A full catalogue page built on the patterns of real car marketplaces (mobile.de, AutoScout24, Carvana).

### Catalogue
- **13 cars.** Seven new listings, each with full data and its own page: Honda Civic Type R, Toyota GR86, Mazda MX-5 RF, Honda NSX, Ferrari SF90 Stradale (pool full, buying), McLaren 750S, Ford GT (bought, in the vault).
- **Search** by make, model, dealer or colour.
- **Tabs with counts:** All cars, Funding now, Ending soon (10 days or less), Watching, Bought or buying.
- **Filters:**
  - make and dealer country, with live counts;
  - pool target from/to, year from/to, mileage up to;
  - body type, gearbox, drive, fuel, and inspection score 95+ / 97+.
- **Active filter tags** you can remove one by one, plus Clear all and Reset all.
- **Sort:** Recommended, Newest listed, Ending soon, Most funded, Price low/high, Mileage lowest, Year newest.
- **Grid or list view.**
- **Each card:**
  - status badge (Funding / Ends in N days / Funded, buying / In the vault) and a watch heart;
  - trim, then year · km · hp · gearbox · drive;
  - dealer and country, inspection score, funding bar with % and amount, people;
  - Details and Chip in (Market for cars in the vault).
- **Compare up to 3 cars:** a tray at the bottom, then a side-by-side table (target, car price, funded, year, mileage, power, 0–100, gearbox, drive, fuel, owners, inspection, dealer, days left) with the best value in bold.
- **Empty state** with a clear button.
- Filters, view and watchlist are remembered in the browser.
- **Phones:** filters open as a full-screen panel with a "Show cars" button, and the tabs scroll sideways.

### Elsewhere
- New **Cars** link in the header on every page. **Pick a car** now opens the catalogue.
- The main page shows the 6 cars it showed before, plus an **All 13 cars** button.
- Car pages:
  - cars that are bought or buying show their state;
  - the Ford GT sends you to the Market;
  - the refund badge only shows while a pool is open;
  - "Other cars" lists the closest ones by price.
- Pool state lives in `VL_POOL()` in `cars-data.js`, shared by every page.

---

## 2026-12-09 · Full car listings you can trust

### New page: car.html (one per car)
Opened from "Details", the photo or the name on any card in "Cars being funded now". `car.html#911`, `#rs6`, `#supra`, `#huracan`, `#gtr` and `#m3`.
- **Header:** trim, year, mileage and city, plus badges: Inspected 96/100, Documents checked, Full refund if not funded, and the dealer.
- **Photo** with the mileage on it, and key facts: mileage, year, power, owners before.
- **Where this pool stands:** a timeline from Listed to Funding (with % and days left), then Purchase, Inspection and transport, In the vault.
- **Specification:** year, mileage, owners, exterior, interior, engine, power, gearbox, drive, 0–100, fuel, VIN (masked).
- **Where the car comes from:**
  - the dealer, its city and how long it has traded;
  - how many cars it has sold through Vaultline, the agreed price and the date it is held until;
  - a note that the price is fixed in a reservation agreement.
- **Independent inspection:**
  - a 120-point score ring and a 10-item checklist with values (paint thickness, tyre tread and more);
  - remarks highlighted, e.g. a stone chip or a repainted bumper.
- **Service history** table: date, mileage, work, workshop.
- **What the pool pays for:** car price, inspection and transport, first-year insurance, storage, repair reserve and the 2% fee, which add up to the pool target.
- **Documents:** inspection report, registration, dealer agreement, insurance quote and service history. Each has a Preview with the key fields.
- **What you own:** share, votes, income, exit on the Market, plus an honest risks note.
- **Who is in:** recent backers with amounts and times. Your own line appears at the top once you chip in.
- **Other cars being funded,** and a demo disclaimer.
- **Sticky side panel:**
  - pool target, funding bar, % / people / days left;
  - amount with quick buttons, your share live, what is left in the pool, your balance after;
  - **Chip in**, with checks;
  - a full-refund guarantee with the date.

  After chipping in: a "You own X%" box and a link to the profile.

### Main page cards
- Show the year and mileage on the photo, and "dealer · city · inspected N/100" under the name.
- A **Details** button next to Chip in.
- Prices are now the full pool target (car + first-year costs), the same as on the car page.

### Profile
- New **Cars you chipped in on** section (and a "Pools" link in the section row). It shows each car with its funding bar, your % and amount, and links to its page.

### Shared
- All listing data lives in `cars-data.js`, used by the main page, car.html and the profile.

---

## 2026-12-09 · New concept: chip in on a car, the Spin is optional

### The main way in is now picking a car
- Hero text: "Pick a real car and chip in with other people. When the pool is full, the car is bought and you own your share of it."
- Hero buttons: **Pick a car** (main) and **Or let the Spin pick** (second).
- The header button on every page is now **Pick a car**. Spin has its own link in the menu.

### The 3D car shows the funding
- The car starts as a grid and fills with real metal from the nose up to how much is funded (911: 74%). The grid that is left is what is still open.
- The chips read "Funding now · Porsche 911 Carrera · $90,000 car" and "Funded 74% · $66,600 of $90,000 · 214 people".
- The legend reads "Real metal: funded so far · Grid: still open, chip in".
- When you chip in on the car shown, the percentage goes up and the car fills further.

### New block: Cars being funded now
- Six cars, each with a photo, price, funding bar, % and amount raised, and number of people.
- **Chip in** opens a window:
  - amount, with quick buttons 100 / 1,000 / 5,000 / Max;
  - your share live, and your balance after;
  - checks for the minimum, what is left in the pool and your balance.
- After chipping in, the card shows "You own X% · $Y", the balance updates in the header, and a full pool turns into "Funded, buying now". Everything is saved in the browser.
- Under the cars, a quieter dashed block: "Can't pick? Let the Spin choose" → the Spin.

### Copy
- Guide card 1: "Pick a car, chip in".
- Pipeline step 1: "You pick the car", with the Spin shown as the optional route.
- Step 2: "Chip in, own a share".

### Fix
- Demo balance starts at 25,000 USDC everywhere (the main page used to start at 100,000).

---

## 2026-12-09 · Brand on the first screen

- The first screen now opens with the brand: the V mark and a spaced VAULTLINE wordmark, the same as the signage on the vault render, above "A share of the whole car".
- The headline is a step smaller, so the brand leads.

---

## 2026-12-06 · One header on every page, first cleanup pass

### Same top on every page
- New shared header on all five pages (`vl.css` + `vl.js`):
  - logo;
  - Home · How it works · Market · Roadmap, with the current page marked;
  - demo balance · Profile (with project count) · Join Spin.
- Pages with sections get a second row of section links in the same style, which follows the scroll:
  - explore: Six steps … FAQ;
  - profile: Profit, Cards, Achievements, Activity, plus "Copy profile link";
  - roadmap: its phases;
  - market: the breadcrumb.
- Phones: logo, Join Spin and a menu button that opens a full list of pages with the balance.
- One demo notice on every page instead of three different ones.
- The demo balance is shared: the market now trades with the same USDC as the Spin and the profile (it used to start its own 100,000).
- Anchor jumps account for the header height on every page.

### Cleanup ("AI look")
- Headings are one plain line in one colour. The grey second half is gone, as are the closing periods (e.g. "From pool to payout in six steps", "What ships next", "Where your profit came from").
- Hero headline: "A share of the whole car", solid colour, no gradient.
- Small labels are no longer UPPERCASE with wide tracking on any page. The Spin garage signage keeps its caps, because it is a sign.
- Display headings drop from 760–800 to 600.
- Primary buttons are a flat off-white with dark text: no gradient, no shine sweep, no glow.
- Removed: floating hero chips, pulsing turntable rings, glow blob under the vault, hotspot pings, glow on the share chip and bars, looping glow on the PIPELINE word, film grain, hero parallax.
- Removed the 01 / 02 / 03 numbers on cards, tiles and Pipeline steps, and the duplicate jump-chips on explore (the section row replaces them).
- Cards use a 16px radius, and hover is a 2px lift instead of a big jump.

---

## 2026-12-06 · Lighter, smoother, calmer car

### Hero car
- Turns about half as fast (0.2 rad/s, was 0.42), and it is about 15% smaller on the hero stage.
- Softer easing on the turn, and dragging coasts to a stop the same way at any frame rate.

### Less work per frame
- 3D renders at a pixel ratio of up to 1.25. If frames run slow, it steps down on its own (to 1 on retina screens, 0.85 on others).
- The grid copy of the car is only drawn while the split is on screen, which halves draw calls in the Pipeline.
- PIPELINE word: letters only repaint when their fill actually changes, and the fill eases by time instead of by frame.
- Every endless animation that repainted each frame now runs on the GPU or is gone:
  - the breathing glow on Join buttons (now a static glow);
  - the hotspot pings (now a scaling ring);
  - the share-bar glow (now static);
  - the step sheen (now a transform).
- Smooth scroll is a touch softer.

---

## 2026-12-06 · Bigger grid zone

- The grid on the hero car now covers the whole rear, up to and including the rear wheels (about 37% of the car's length, was 10%). The rest of the body stays real. The labels still describe the 10% share.

---

## 2026-12-06 · Rear 10% in grid, smoother scrolling, Pipeline plays itself

### Hero split, the right way round
- The body of the car is real and only the **rear 10% turns into the grid**: that is your share, marked on the car. The scan comes in from the tail and stops at the 10% line. The light pulses run from the tail into the line.
- Legend under the car: "Your 10%: marked on the car" · "The whole car: real, owned together". The share chip reads "$9,000 of this car".
- The scan is faster (1.7 s instead of 2.6 s).

### Smoother scrolling
- Removed every live blur (`backdrop-filter`) on the page. Glass panels, cards, the header and the Pipeline cards were re-blurring the moving video and the 3D canvas on every frame, which was the main cause of scroll stutter. They now use solid tinted glass that looks the same.
- The 3D car renders at a pixel ratio of up to 1.5 (was 2). If frames get slow, it drops the ratio step by step on its own.
- The Pipeline's scroll handler now runs once per frame, and it reads layout before writing styles instead of interleaving them.

### PIPELINE
- The steps play by themselves like a story while the section is on screen: 5.2 s per step, with the card's bar filling as a timer. The car turns, the reel spins, the share counts and the wraps cycle in sync.
- Hover pauses on a step. A tap or a swipe picks a step and holds it for 12 s.
- A light sweeps across a card when it becomes active, and the step cards fade in one after another.
- Step 1: the "Landed" tag no longer covers the car name.

### New vault picture
- "Where your car lives" now uses the new Vaultline bay render: a lit glass enclosure with one car.
- New hotspots placed for it: One car per bay, Check-up panel, Glass walls, Way out. The "Lift level" spot is gone, since this bay has no lift.

### Mobile
- The vault bay card no longer covers the vault photo. It now sits below the picture.
- The three guide cards show their details straight away (no hover on phones), without the empty space.

---

## 2026-12-06 · Real 10% at the rear, PIPELINE on one screen

### Hero split
- The real 10% is now the **rear** of the car (tail lights, plate, bumper). The other 90%, from the nose back, turns into the grid. The scan sweeps from the nose towards the tail, and the light pulses run the same way, into your share.

### PIPELINE redesigned for reading
- Before, the block was pinned for about 5 screens of scrolling and showed only one step at a time.
- Now it is a normal section, about 1.5 screens tall:
  - the PIPELINE word fills with light as you scroll past;
  - the 3D car sits under it;
  - all four steps sit side by side under the car (Spin, Share, Colour vote, Next move), each with its description on top and its example at the bottom.
- **Hover or tap a step** and the car reacts. Step 1 replays the Spin and the car does a full turn. Step 2 fills and counts the share. Step 3 cycles the wrap colours on the car, or shows your pick. Each step has its own camera angle. Without hovering, the lit step follows the scroll.
- Each card has its own progress bar (25 / 50 / 75 / 100%), which fills with the scroll.
- Colour vote: the options are listed one per row, so names and percentages no longer overlap.
- Phones: the steps are a swipeable row with dots under it, so there is no long vertical scroll.
- Drag the car to look around, as before.

---

## 2026-11-14 · Hover fixes, typography, page upgrades

### Bugs fixed
- **PIPELINE seams** (outlines showing through filled letters): the letters overlapped because of negative letter spacing, so the next letter's outline was drawn over the fill. The letters no longer overlap, and a filled letter drops its outline.
- **Guide cards pushed the page down on hover**: the details used to expand the card. Now they slide up inside the card and the short text fades out, so nothing around the card moves.
- **Hover jumped instantly on revealed blocks** (tiles, path cards and anything else that fades in on scroll): the reveal animation was overriding the element's own transitions. The reveal now hands the transitions back once it has finished, so hover is smooth everywhere.
- **Marketplace rows lost hover every ~5 s**: the whole list was redrawn on each live update. Rows are now updated in place, and only the cells that changed are touched.
- **Vault hotspots**: the always-open Bay B-14 tooltip now steps aside while you hover another hotspot, so they no longer overlap.
- **Profile header** overflowed by 1px on narrow phones: fixed.
- **Marketplace**: the "You own" badge was cut off: fixed.

### Typography (all pages)
- Display headings use the same width (Archivo at 112%), weight and tracking everywhere.
- Headings are balanced and paragraphs avoid orphans (`text-wrap`).
- Antialiased rendering, kerning, Geist stylistic set, tabular figures for every number.

### Page upgrades
- **Profile**
  - New "Coming up" row with live countdowns: the open vote you haven't cast yet, the next Yield payout with an estimate, and the Spin filling right now with a progress bar.
  - The stat numbers count up on load.
  - Home button in the header.
- **Marketplace**
  - **Watchlist**: star any project. Watched projects sort to the top and get their own "Watching" filter. The list is saved in your browser.
  - Cells flash softly when a live price or listing changes, new rows slide in, and the car photo zooms on row hover.
  - Home and Profile buttons in the header.

---

## 2026-11-13 · Liquid PIPELINE, glowing share grid, smoothness, spacing

### PIPELINE fill (stronger)
- Each letter of PIPELINE now fills one after another with liquid light. The surface is a rolling wave that moves sideways while a letter fills.
- A filled letter flashes, pops slightly larger, keeps a soft glow and its outline brightens.
- Once the whole word is full, a wave of light runs across the letters on a loop.
- The fill is eased toward the scroll position, so it glides instead of jumping on fast scrolls. The step scale under it uses the same easing.

### Share grid (hero)
- A glowing band sits on the grid lines right at the edge of your 10%. It is bright during the scan and breathes afterwards.
- After the first scan, a pulse of light runs through the grid from the back of the car into your 10% every ~4.6 s.
- The **Your share** chip lights up while the scan runs and every time a pulse reaches your 10%. It brightens, lifts and glows. The "Your 10%" key under the car lights up with it.
- Pipeline step 2: the share bar fills from 0 to 10% with a glow, a light runs across the grid part of the bar, and the 10% number counts up when the step opens.

### Smooth everywhere
- Cross-fade when moving between pages (home, explore, profile, roadmap, marketplace) in browsers that support it.
- Smooth wheel scrolling (Lenis) and gliding anchor links now also on profile, roadmap and marketplace (new shared file `soft.js`).
- Fade-up reveals added to the new blocks (tiles, roadmap window, page head, bay card) and to the profile and marketplace sections.
- Roadmap window bars fill up one after another when the block scrolls into view.
- Softer, longer easing on the step crossfade, buttons, hotspots and tooltips.

### Spacing
- One vertical rhythm for all sections: section padding `clamp(84px, 9vw, 128px)` (76px on phones), the same gap under every section head, and the same gap under title + button rows.
- Explore: tighter page head → first section, and the Spin sits right under the Vault picker.
- Profile and marketplace sections use the same rhythm.
- "Everything else" and "The roadmap" heads now break the same way (title, then the grey line under it).

### Bug fixes
- Project card on explore: "Your share 10% · $..." was cut off. The dollar amount now sits on its own line.

---

## 2026-11-13 · Two pages, roadmap window, button layout, cleanup (boss edits 6–8)

### New page: explore.html (How it works)
- Everything below the vault moved to **explore.html**: Six steps, Three Vaults, Pick a Vault (the Spin), Rarities, Your project, Thirteen cars, FAQ.
- New page head "How it all works." with jump links to every section.
- The main page now runs: hero → Pipeline → Where your car lives → Everything else → Roadmap → pre-footer → footer.
- On the main page, a new **"Everything else. On one page."** block has six tiles that open the matching section on explore.html, plus an **"Open how it works"** button styled like Join Spin.
- Every link to a section on the other page now goes there automatically (`explore.html#spin`, `index.html#showroom`), including links on profile, roadmap and marketplace.
- The 3D car is not downloaded on explore.html.
- Note: `explore.html` is a copy of `index.html`. The page picks its sections by its file name. **Edit index.html, then copy it to explore.html.**

### Profile
- "My projects" (side drawer) in the header is replaced by a **Profile** button that opens profile.html.

### Roadmap window (main page)
- New block "The roadmap. What ships next." It shows 5 phases on a timeline (Live, Share Market, 3D Showroom, Race Manager, Upgrade Spin) with target dates and progress bars.
- A **"Read the roadmap in detail"** button opens roadmap.html.

### Button layout across the site
- Header: in-page links on the left, compact; navigation buttons on the right. On the main page that is How it works, Profile and Join Spin. On explore.html it is Home, Profile and Join Spin.
- Hero: "See the pipeline ↓" (in-page) is compact and sits on the left. "How it works →" and "Join Spin" (other page) sit on the right.
- Pipeline step 4 and the section heads: navigation buttons are aligned right.

### Symmetry and polish
- Section heads are centered across the site (Six steps, Vaults, Spin, Rarities, Project, Cars, "Where your car lives", "The short version").
- Blocks that pair a title with a button keep the title on the left and the button on the right on desktop. On mobile they are centered with a full-width button.
- Mobile tiles show in a 2×3 grid instead of six stacked cards.
- The roadmap window scrolls sideways on tablet and phone, with the line running through the dots.

### Bug fixes
- Header overflowed the screen on phones (page scrolled sideways): fixed.
- Bay card covered the vault photo on phones: it now sits under the photo.
- On explore.html the logo goes to the main page.
- The "Simulated activity" ticker is hidden (filler, scrolled like a marquee).

### Palette (no yellow, no green)
- Legendary gold and its foils are now pearl/ice (#DCE4F4, #EEF2FB). Uncommon green is now glacier blue (#8FB2D2). The warm glows on the Spin bay are recoloured to match.
- The hero chip had a greenish background: it now uses the palette.
- Market up/down (gain/loss) colours are unchanged.

---

## 2026-11-13 · Pipeline and the vault bay (boss edits 4–5)

### Showroom → PIPELINE
- The Porsche step block is now a **PIPELINE**: a huge outlined word behind the car that fills with light as you scroll, with a bright leading edge.
- New progress scale at the bottom: 25% Spin · 50% Share · 75% Colour vote · 100% Next move. It fills continuously with scroll.
- Each step now has a **description on top** and an **example at the bottom**. Only the active step is shown, with a crossfade between steps.
  - **Step 01, The Spin picks the car.** A mini Spin reel runs through the vault's cars and lands on the Porsche 911 Carrera 4S. At the same time the 3D car does a full turn.
  - **Step 02, Your share is real metal.** Example: $9,000 into a $90,000 pool = 10%. The bar shows the real 10% next to the gridded 90%.
  - **Step 03, Owners vote on the colour.** The live wrap vote is unchanged.
  - **Step 04, Then on what it does next.** Text kept as before. Added a Yield / Hold / Recycle example and the Join Spin / See the project buttons.
- Mobile: the word sits above the car, the car moved down a little, and step labels are shortened.

### Where your car lives (redone)
- New lead: nobody takes the car home; it sits in its own bay, insured, logged and untouched.
- "A car's life in the vault" timeline: Day 0 inspection, Day 0 insurance, check-up every 30 days, leaves only on a vote.
- Hotspots on the vault image: Bay B-14, Lift level, Check-up station, Ramp. They show on hover or tap.
- **Bay B-14 card** with the project's car, status, insured value, odometer, last check-up and an "Open the bay log" link.

---

## 2026-11-12 · First screen and guide cards (boss edits 1–3)

### First screen
- Headline smaller and moved up (one line on desktop); lede and buttons compacted so the car is fully visible on load.
- The car spins straight away, about 2.5× faster than before.
- **10% split.** A scan frame sweeps the car and turns 90% of it into a grid in the palette colour #99B3C6. Your 10% stays real metal. Added a legend under the car. The grid fades out as you scroll to the showroom.
- Share chip now reads "Your share · 10% · $9,000 of real metal".

### Hint under the car
- Larger, brighter text and icon (icon unchanged).

### Three cards
- New heading "The short version. Three things to know."
- Bigger, taller rectangular cards numbered 01–03.
- Each card expands on hover with a detailed explanation; on touch screens the details are always open.
- Cards are opaque, so the 3D car passes behind them while scrolling.
