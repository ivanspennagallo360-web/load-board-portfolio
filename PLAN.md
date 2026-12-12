# Load board portfolio site plan

Dec 12, 2026 · @Ivan Spennagallo

## Concept and headline

The site is a one-page dispatch load board where each project is a load, built in Next.js on Vercel so the site itself is a fifth project.

A recruiter should get your story in five seconds: dispatcher who now ships software. The board look does that without a paragraph of explanation.

**Headline:** 9 years keeping trucks on time. Now I build the software.

**Subline:** Dispatcher in Kragujevac, Serbia, moving into web development and AI engineering. Next.js, Supabase, Python.

**Two buttons under it:** View loads (scrolls to the board) and Contact dispatch (scrolls to contact).

The joke stays light. Every load still says plainly what the project does, so it reads fine to someone who has never seen a DAT board.

## Pages and sections

One main page with five sections, plus one detail page per project. Nothing else for version 1.

| Route | Section | What it holds |
| --- | --- | --- |
| `/` | Header bar | Name, a live-looking clock (Europe/Belgrade), links: Loads, About, Contact, GitHub |
| `/` | Hero | Headline, subline, two buttons |
| `/` | Load board | Filter chips + table of project loads (the core of the site) |
| `/` | Driver profile (About) | Short story, skills as "endorsements", the logistics tools you use daily |
| `/` | Dispatch log (optional) | 3 to 5 dated lines: what you shipped or learned lately |
| `/` | Contact dispatch | Email link, GitHub, LinkedIn, CV download |
| `/loads/[slug]` | Load detail | Bill-of-lading style page for one project: problem, route, result, stack, links, screenshots |

**Driver profile copy (draft):** I've spent about 9 years in logistics: dispatch, track-and-trace, and keeping loads moving with Samsara, DAT and TMS platforms. That job taught me to spot problems early and fix them under pressure. Now I build software, mostly with Next.js, Supabase and Python, and I use AI tools like Claude Code every day to plan and ship it.

**Skills as endorsements:** Next.js · React · Supabase · Python · Git · Vercel · Claude Code · Samsara · DAT · TMS.

## Load board layout and components

The board is a dense table on desktop and a stack of cards on mobile, with filters around it. The filters and the final columns are in the DAT layout table under Styling.

**Desktop board, one row per load:**

```
LOAD #   STATUS        ORIGIN (problem)          DEST (result)              EQUIPMENT            ACTIONS
DK-001   IN TRANSIT    Pickups tracked by hand   App for the whole round  Next.js Supabase     [Details] [Code]
CF-002   DELIVERED     Flight deals missed       SMS below target price   Python Twilio        [Details] [Code]
PF-005   IN TRANSIT    No portfolio              This site                Next.js Vercel       [Details] [Code]
RP-004   AT PICKUP     Routes planned by hand    Route prototype          Python Streamlit     [Details] [Code]
JS-003   PLANNED       Job ads spread over pages One JSON of jobs + salary Python BS4          [Details]
```

Clicking a row opens `/loads/[slug]`. The ORIGIN and DEST columns together are the "route".

**Status colours:** Delivered = green, In transit = DAT blue, At pickup = orange, Planned = grey.

| Component | Job |
| --- | --- |
| `HeaderBar` | Name, Belgrade clock, nav links, GitHub icon |
| `Hero` | Headline, subline, two buttons |
| `BoardFilters` | The quick filters (rows on desktop, chips on phones) and the All / Delivered / In transit tabs |
| `RefineFilters` | The Status, Type, Equipment and Start year checkboxes, in the sidebar or in the Refine bottom sheet |
| `FilterProvider` | Holds the filters above the page sections, so the Equipment tiles can filter the board too |
| `LoadBoard` | Reads the loads file, applies filters, renders the table, the cards and the sidebar |
| `LoadRow` | One desktop row |
| `LoadCard` | Same data as a mobile card; type, start and last update share one small line |
| `StatusBadge` | Coloured pill with the status word |
| `EquipmentTags` | Small mono tags for the stack |
| `RouteLine` | Origin dot, line, destination dot, top to bottom: road dashes first, circuit trace at the end (used on cards and the detail page) |
| `LoadDetail` | Detail page body: problem, what you built, result, stack, links, screenshots |
| `DriverProfile` | About section with endorsements |
| `DispatchLog` | Short dated update list (optional) |
| `ContactDispatch` | Contact links and CV download |
| `Footer` | Built with Next.js on Vercel, link to this site's repo |

## Project loads: wording for each

Five loads, Dobar Komšija first because it is the biggest project. Statuses were confirmed on Dec 12, 2026. The final wording lives in `src/data/loads.ts`; if the two ever differ, that file wins.

**DK-001 · Dobar Komšija · In transit (featured)**

- **Route:** A local business in Kragujevac tracks clients and waste pickups by hand → a web app for the whole round, designed to handle over 100 pickups a month.
- **Cargo:** Client list with a map, regular and one-off pickup scheduling, today's route in driving order, works on a phone and offline, admin-only login.
- **Equipment:** Next.js, React, TypeScript, Tailwind, Supabase, Leaflet, Vercel, Claude Code.
- **Driver's note:** I planned it as a written spec split into tasks and built it with Claude Code, from first page to deploy.
- **Links:** GitHub now; Try the demo (no login) once demo mode works.
- **Don't claim daily use:** it was built for the business, which doesn't use it yet. The 100 pickups are what it is designed for, not a result.

**CF-002 · Cheap Flight Search · Delivered**

- **Route:** Good flight prices come and go before you see them → each run checks every route and sends an SMS when a price is below your target.
- **Cargo:** Destinations in a Google Sheet, Google Flights prices for a date 30 days ahead, SMS alerts, environment variables for keys, error handling.
- **Equipment:** Python, SerpApi, Sheety, Twilio.
- **Driver's note:** Started in the 100 Days of Code course, then extended.
- **Links:** GitHub.

**JS-003 · Job ad scraper · Planned**

- **Route:** Job ads spread over many pages with salaries buried in the text → the goal is one clean JSON file of listings with salaries pulled out.
- **Cargo:** Multi-page scraping, regex salary extraction, JSON export.
- **Equipment:** Python, BeautifulSoup, regex.
- **Links:** none yet. Don't name the job site.

**RP-004 · Route planner prototype · At pickup**

- **Route:** Pickup routes around Kragujevac planned by hand → a phone-friendly prototype that draws the driving route between two stops.
- **Cargo:** Customer list, driving route with distance and time, interactive map. Pairs with Dobar Komšija.
- **Equipment:** Python, Streamlit, openrouteservice, Folium.
- **Links:** GitHub (garbage\_disposal repo).

**PF-005 · This site · In transit**

- **Route:** A career switch that's hard to explain on a CV → a portfolio that explains it in one look.
- **Cargo:** Load board UI, filters, detail pages, data in one file.
- **Equipment:** Next.js, React, TypeScript, Tailwind, Vercel, Claude Code.
- **Links:** GitHub, you're on it.

Later loads to add when ready: a logistics ML project from your DataCamp track (for example, predicting late deliveries) would fit the theme perfectly.

## Data model for loads

All loads live in one typed file, `src/data/loads.ts`, so adding a project means adding one object and nothing else. No database needed.

I'd use a TypeScript file over JSON or MDX: you get type checking for free, and the detail text is short enough not to need MDX.

```ts
export type LoadStatus = "delivered" | "in_transit" | "at_pickup" | "planned";

export type Load = {
  id: string;            // "DK-001"
  slug: string;          // "dobar-komsija" -> /loads/dobar-komsija
  title: string;         // "Dobar Komšija"
  status: LoadStatus;
  origin: string;        // the problem, one short line
  destination: string;   // the result, one short line
  cargo: string[];       // features, 3 to 5 items
  equipment: string[];   // tech stack
  tags: ("web" | "python" | "ai" | "automation")[]; // for filter chips; "ai" = AI inside the product, not built with AI tools
  driverNote?: string;   // one or two sentences, first person
  links: { live?: string; github?: string };
  images?: { src: string; alt: string }[]; // files in /public/loads/<slug>/
  pickupDate?: string;   // "2026-10" when you started; for planned loads, the planned start
  deliveryDate?: string; // "2026-11" when it was finished
  updatedDate?: string;  // "2026-12-06" last change, used by the Age column
  featured?: boolean;    // pins it to the top
};

export const loads: Load[] = [ /* one object per project */ ];
```

Sort order on the board (`sortLoads` in the same file): featured first, then delivered, in transit, at pickup, planned, then newest delivery date. Loads that aren't delivered use their start month.

## Styling and mobile

Blue and white like the DAT board, dense where it shows data and calm everywhere else. The site should feel like a dispatch screen that has started running on AI: trucking in the structure, software and AI in the details.

**Look**

- **Base:** white panels on a very light grey page (about `#F3F5F7`), thin grey borders (about `#E2E6EA`), as on DAT.
- **DAT blue:** `#12B5E5`, close to DAT's Edit button in your screenshot but not the same, for icons, borders, route lines, active filters and the In transit badge. Too light for text on white: text on top of it is navy. On navy bands it can be used for text and links.
- **Dark blue:** `#00728F`, for links on light backgrounds and for buttons with white text. Not on navy bands, where it is too dark to read.
- **Navy:** a deep navy (about `#0F2A44`) for headings and for the one or two dark bands on the page (stats strip, Equipment section), the way Swiftline uses a dark navy section.
- **Charcoal:** about `#3D4448` for the active tab, selected rows and the Refine sidebar, as on DAT.
- **Green:** `#84C62B`, close to DAT's New Load Search button but not the same, only for counts and the Delivered status, as DAT uses it for result counts. Use it as a badge background with navy text, never as text on white.
- **Orange:** `#EA6C13`, for featured hearts and as the At pickup badge background with navy text.
- **Grey:** `#CBD2D9`, as the Planned badge background with navy text.
- **Fonts:** a monospace font (JetBrains Mono or Geist Mono) for load IDs, status, tags and table headers; a geometric sans like Manrope for headings and body text, close to both template sites (assumed).
- **Board details:** uppercase column headers, zebra rows, row highlight on hover, a small pulsing dot next to In transit loads.
- **Restraint:** no stock truck photos or clip-art. The trucking feel comes from the board, route lines and the custom icons.
- **Dark mode:** skip for version 1.

The DAT blue and green are shifted slightly from the colours in your screenshots, so they aren't exact copies. The other hex values are close guesses.

**Mobile (under 768 px)**

- The table becomes a list of `LoadCard`s: ID and status badge on top, title, one small line with type, start and last update, `RouteLine` (origin → destination), equipment tags, then the action buttons sharing the full width. The status bands stay as small headings between the cards.
- The quick filters become chips with counts that scroll sideways in one row.
- Header collapses to name + a menu button.
- Tap targets at least 44 px high.

**Accessibility and speed**

- Status is shown as a word, not colour alone.
- Real `<table>` markup on desktop so screen readers read it as a table.
- Images through `next/image`, screenshots under 300 KB each.
- Aim for a Lighthouse score of 90+ on mobile; put the score on the PF-005 load once you have it.

**Design references**

Add sites here before Phase 1, one line each: the link and exactly what to take from it. Put a screenshot of each in a `references/` folder too, because Claude Code reads a screenshot's look but only a page's code from a link.

| Reference | Link or file | Take from it |
| --- | --- | --- |
| LogiXpress theme | https://reactheme.com/products/wordpress/landing/logixpress/ | The Features section (card grid), see Template sections below |
| Swiftline theme | https://swiftline.vamtam.com/landing-page/ | The Compatible Plugins tile grid and the stacked screens in the hero, see Template sections below |
| DAT load board | `references/dat-1.jpeg` to `dat-6.jpg` | The whole page structure, see DAT layout below |

Rules for the references:

- Take ideas only. No DAT logo, name, colours copied exactly, or layout copied pixel for pixel.
- Screenshots from your work account can show real loads and customers. Blur them, and add `references/` to `.gitignore` so they never reach GitHub.
- Tell Claude Code in each styling task: "Look at the screenshots in references/ and follow the Take from it column in PLAN.md."

**DAT layout: the structure of the whole site**

The main page copies the structure of the DAT load board's Search Loads screen, top to bottom. Where this differs from the Load board layout section above (filter chips, the column list), this part wins. Colours follow the Look list above: DAT's white and blue.

The DAT screenshots are `references/dat-1.jpeg` to `dat-6.jpg`.

| DAT element | What it looks like | On the portfolio |
| --- | --- | --- |
| Top nav | Thin white bar, uppercase grey text links split by thin vertical lines, active link dark and bold, icons and user name on the right | LOADS, ABOUT, CONTACT, GITHUB split the same way, your name on the right |
| Big tab buttons | Wide rounded buttons with an icon: Search Trucks, Post Trucks, Search Loads; active one dark charcoal with white text | SEARCH LOADS (projects, active), DRIVER PROFILE (about), CONTACT DISPATCH |
| Filter strip | Row of Min/Max inputs (Mileage, RPM, Rate) split by thin vertical lines | Stats strip instead: Years in logistics 9 \| Loads delivered \| Live apps \| Stack Next.js, Python. Count the loads from `loads.ts` |
| Saved searches panel | Green New Load Search button, then rows with a green count badge (filled when there are results, outline when 0), bell icon, truck, origin, avail date; selected row dark | Quick filter rows: Web apps, Python tools, AI and ML (0 for now, outline badge), each with a green count badge; clicking a row filters the board and turns it dark. A click starts a new search: it clears the tabs and the sidebar first, so the count always matches the result. Clicking the dark row again shows all loads. AI and ML says: "No AI loads on the board yet. Next up: a logistics ML project, such as predicting late deliveries." |
| Results header | "365 TOTAL RESULTS" in large uppercase, tabs All / Preferred / Blocked on the right | "5 TOTAL LOADS", or "2 OF 5 LOADS" and a Clear filters button while filtered; tabs All / Delivered / In transit. The tabs tick Status in the sidebar too |
| Group band | Grey full-width row: "233 EXACT MATCHES" | One band per status with its count, for example "2 IN TRANSIT" and "1 DELIVERED", splitting the table. The band with the featured load comes first, the rest follow the sort order |
| Results table | Dense white table, sortable headers with arrow, checkbox column, blue links for trip miles and company, heart for preferred, short codes (V, F) in narrow columns | Columns: Age (time since last update) · Start · Type (WEB, PY, AI, AUTO) · Status (the word in a coloured badge) · Origin (problem) · Destination (result) · Load (ID above the project name as a blue link, heart if featured) · Equipment · Links. Long texts wrap and every equipment tag shows. No sortable headers or checkboxes |
| Right sidebar | Dark grey "REFINE YOUR SEARCH" panel with stacked boxes: Age slider, Trip, Equipment, Availability, Company | "REFINE YOUR SEARCH": a charcoal panel with light boxes for Status, Type, Equipment and Start year, all checkboxes. Equipment shows the tools used in two or more loads, then "Show all". A load matches when it has at least one ticked option in every box that has ticks |
| Post form | Dark band with inline inputs, a Comments box with a character limit, blue "+ POST" button | Contact form in the same style: Name, Email, Message, blue "+ SEND" button |
| Accent colours | Green for actions and counts, bright blue for links and the Post button, orange for preferred hearts and delete | Same roles: green for counts and Delivered, blue for links and buttons, orange for featured hearts |

**Mobile:** below 1280 px, where it no longer fits beside the table, the right sidebar becomes a Refine button that opens a bottom sheet. On phones the big tab buttons become a scrollable row, and table rows become cards as in the Mobile list above.

**Contact form note:** a form needs somewhere to send messages. Start with a plain email link; a form service can come later (assumed, decide when you reach Phase 5).

**Feel: trucking meets AI**

The site should read as trucking that is turning into software. Trucking gives the structure and the words; software and AI give the details.

- **From trucking:** the load board, load IDs, routes, equipment, dispatch log, counters styled like mile markers.
- **From software and AI:** monospace text, short terminal-style lines (for example `> route optimized`), thin lines connecting small nodes like a neural network.
- **Signature motif:** one route line used everywhere (hero background, `RouteLine`, section dividers). It starts as a road with lane dashes on the left and turns into a circuit trace with nodes on the right.
- **Keep it light:** at most one moving graphic in view at a time. Text, tables and forms stay plain and clean.

**Template sections**

Page order with the new sections: Hero (with screens) → stats strip → load board (tabs, saved searches, table, sidebar) → Capabilities → Equipment → Driver profile → Contact form → Footer.

The two template sites are paid themes, so take layout ideas only. Don't copy their code, images, text or icons.

| Section | Taken from | How it looks | What goes in it | Interaction |
| --- | --- | --- | --- | --- |
| Hero screens (`HeroScreens`) | Swiftline hero, right side | 3 or 4 screenshots stacked diagonally from top right to bottom left, each overlapping the one behind it, the front one largest; thin border, soft shadow, rounded corners | Screenshots of your apps, e.g. Dobar Komšija on desktop and phone, the flight search SMS, this board (decide later) | Screens slide in one after another on load; on hover the stack fans out and the hovered screen comes to the front. On mobile, one swipeable screen under the headline |
| Capabilities (`CapabilityGrid`) | LogiXpress "Features" section | Small blue eyebrow line, large centred heading, 3-column grid of rounded light-grey cards: big custom icon top left, title, two lines of grey text; 2 rows of 3; 1 column on mobile | Skills or projects, decide later. Skill example: Full-stack web, Python automation, AI-assisted building, Logistics know-how, Working under pressure, ML in progress | Card lifts slightly on hover, its icon draws itself and turns DAT blue |
| Equipment (`EquipmentGrid`) | Swiftline "Compatible Plugins" section | Dark navy band; heading on the left of the first row with 4 tiles beside it, then rows of 6 square tiles, each a slightly lighter navy with a centred icon and the name under it; 3 per row on tablet, 2 on phone | Skills or projects, decide later. Tech stack example: Next.js, React, TypeScript, Tailwind, Supabase, Vercel, Python, BeautifulSoup, Selenium, Git, Claude Code, plus Samsara, DAT, TMS | Tile border turns DAT blue and the icon draws itself on hover; clicking a tile filters the load board by that equipment |

Claude Code should ask you whether Capabilities and Equipment show skills or projects before it writes their content.

**Icons: custom thin-line SVG**

- Claude Code draws every icon itself as an inline SVG React component in `src/components/icons/`. No icon library, no brand logos in colour.
- One style for all: 24 × 24 grid, 1.5 px stroke, round caps and joins, no fills, `currentColor` so CSS sets the colour.
- Set to draw: truck, trailer, route, map pin, clock, box, headset, filter, search, bell, heart, GitHub, external link, email, code brackets, terminal, database, cloud upload, browser window, phone, spider (scraper), plane (flight search), SMS bubble, network nodes, chip, line chart, gear, plus one simple icon per tool in the Equipment section.

**Interaction rules**

- Every section with graphics or icons is interactive: icons draw themselves on hover, turn DAT blue and move 2 to 4 px; a small dot travels along route lines; hero screens fan out; tiles light up.
- Everything else stays still and clean: only a colour change on hover for rows, links and buttons.
- Animations last 150 to 300 ms with ease-out. The only loop is the pulsing In transit dot.
- With `prefers-reduced-motion`, nothing draws or moves; only colours change.
- Use CSS transitions and the Motion library for React (assumed).

**Phase 5b: icons and template sections**

Do these after Phase 5, one task per Claude Code session.

- [ ] **5b-1 Icons.** "Draw the icon set listed under Icons in PLAN.md as React SVG components in `src/components/icons/`, in the style given there. Add a `/dev/icons` page that shows them all so I can check them."
- [ ] **5b-2 Hero screens.** "Build `HeroScreens` as described in the Template sections table, with placeholder images in `/public/screens/` that I'll replace with my screenshots."
- [ ] **5b-3 Capabilities.** "Build `CapabilityGrid` as described in PLAN.md. Ask me whether the cards show skills or projects before you write the content."
- [ ] **5b-4 Equipment.** "Build `EquipmentGrid` as described in PLAN.md. Ask me what goes in the tiles. Clicking a tile filters the load board by that equipment."
- [ ] **5b-5 Motion pass.** "Apply the Interaction rules from PLAN.md across the site, add reduced-motion support, and check that nothing moves outside sections with graphics or icons."

## Build phases as Claude Code tasks

Follow the start-up order first, then do the phases in this order: 1, 2, 3, 4, 5, 5b (in Styling), 6, 7, 8. Each phase is one Claude Code session.

**Start-up order**

1. Make an empty folder called `load-board-portfolio`, open it in VS Code and start Claude Code.
2. Paste: "Create a Next.js app in this folder with App Router, TypeScript, Tailwind and ESLint."
3. Export this doc as Markdown and save it in that folder as `PLAN.md`. Do this after step 2, because the Next.js setup won't run in a folder that already has files in it.
4. Make a `references/` folder, put the DAT and template screenshots in it, and add `references/` to `.gitignore`. Do this before any commit, so the screenshots never reach GitHub.
5. Run `/init`, then tell Claude Code: "Add the key rules from PLAN.md to CLAUDE.md (stack, colours, fonts, icon style, interaction rules) and keep it short. Also add this rule: at the end of every phase, tick it off in PLAN.md and list any manual steps I need to do before the next phase."
6. Say "Read PLAN.md and do the rest of Phase 1." Then run `npm run dev` and check the site at localhost:3000.
7. Make an empty repo on GitHub, commit and push.

**How to run each phase**

- Start each phase with `/clear`, then say "Read PLAN.md and do Phase N." No need to paste the phase text.
- For Phases 3, 4, 5, 5b and 6, press Shift+Tab for plan mode first, check Claude Code's plan, then let it build. Phases 1, 2, 7 and 8 can run straight away.
- Check the result in the browser, then commit and push after every phase.

* [x] **Phase 1: Set up the project.** "Create a Next.js app (App Router, TypeScript, Tailwind, ESLint) called `load-board-portfolio`. Add Manrope and Geist Mono fonts. Set the white, DAT blue, dark blue, navy, charcoal and green colours from PLAN.md as Tailwind theme colours. Push to a new GitHub repo."
* [x] **Phase 2: Add the data.** "Create `src/data/loads.ts` with the `Load` type from PLAN.md and fill it with the five loads from the 'Project loads' section. Add a helper that sorts loads: featured, then delivered, then newest."
* [x] **Phase 3: Build the board.** "Build `LoadBoard`, `LoadRow`, `StatusBadge` and `EquipmentTags`. Render loads as a real table on desktop with the columns in PLAN.md, under the '5 TOTAL LOADS' header and split into status bands. Each row links to `/loads/[slug]`."
* [x] **Phase 4: Mobile cards and filters.** "Add `LoadCard` and `RouteLine` and show cards instead of the table under 768 px. Add `BoardFilters` with the filters from the DAT layout table instead of chips: the All / Delivered / In transit tabs, the quick filter rows and the Refine sidebar. Filtering happens on the client, no page reload."
* [ ] **Phase 5: The rest of the main page.** "Build `HeaderBar` with a Europe/Belgrade clock, `Hero` with the headline and two buttons, the stats strip and big tab buttons from the DAT layout table, `DriverProfile`, `ContactDispatch` and `Footer`, using the copy in PLAN.md. Smooth scroll for the nav links. Then do the Phase 5b tasks under Template sections in Styling."
* [ ] **Phase 6: Detail pages.** "Create `/loads/[slug]` with `generateStaticParams` from `loads.ts`. Layout: ID and status, title, route, cargo list, equipment, driver's note, screenshots with `next/image`, live and GitHub buttons, back to board link. 404 for unknown slugs."
* [ ] **Phase 7: Polish and SEO.** "Add page titles and descriptions, an Open Graph image showing the headline, a favicon, and `sitemap.ts`. Check keyboard navigation and that every status has text, not only colour. Run Lighthouse and fix anything under 90."
* [ ] **Phase 8: Deploy.** Import the GitHub repo into Vercel (it picks up Next.js by itself) and deploy. Every push to `main` then redeploys.

**Custom domain (optional, later):** a domain with your name, such as `yourname.dev` or yourname`.com` costs roughly $10 to $15 a year (approximate). Buy it from any registrar, then add it under the Vercel project's Domains settings and copy the DNS records Vercel shows. Until then the free `*.vercel.app` address works fine on a CV.

Between phases, ask Claude Code to check its own work against PLAN.md before you commit. That keeps it from drifting from the plan.

## Dobar Komšija demo mode

The deployed Dobar Komšija is a demo, so it gets a demo mode that skips the login and lets visitors click around. Do these tasks in the Dobar Komšija repo, before Phase 6 here, so the Try it button has somewhere to go.

- [ ] **Demo task 1: Skip the login.** "Add a `DEMO_MODE` environment variable. When it's `true`, skip the login page and sign in on the server as a demo admin user, using `DEMO_EMAIL` and `DEMO_PASSWORD` from server-only env vars. Show a thin banner: Demo version, data resets every night. When `DEMO_MODE` is missing or false, nothing changes."
- [ ] **Demo task 2: Made-up data.** "Write `scripts/seed-demo.ts` that clears the tables and adds about 20 made-up clients and 40 pickups around Kragujevac, with fake names and phone numbers."
- [ ] **Demo task 3: Nightly reset.** "Add `/api/reset-demo` that runs the seed, only when `DEMO_MODE` is true and the request carries `CRON_SECRET`. Add a Vercel cron in `vercel.json` that calls it once a night."
- [ ] **Demo task 4: Lock risky actions.** "In demo mode, hide or disable changing the admin password, deleting all data, and anything that sends real messages."
- [ ] **Demo task 5: Turn it on.** In the Vercel project settings, add `DEMO_MODE`, `DEMO_EMAIL`, `DEMO_PASSWORD` and `CRON_SECRET`, create the demo user in Supabase, redeploy, and check it on your phone.

No keys or passwords go in the code or on GitHub; they live only in Vercel's environment variables.

On the board, DK-001's links become **Try the demo** (no login) and **Code**.

## Assumptions and open questions

Answered on Dec 12, 2026, except the unticked ones.

- [x] **Statuses:** Dobar Komšija in transit, Cheap Flight Search delivered, job scraper planned, route planner at pickup, this site in transit.
- [x] **SMS provider:** Twilio.
- [x] **Repo links:** Dobar Komšija, Cheap Flight Search, garbage\_disposal and this site are public. The job scraper has no repo yet.
- [ ] **Dobar Komšija live link:** once demo mode is in, add the address as `links.live` on DK-001. Until then the app stops at a login page. Check first that the demo's database holds no real client data.
- [x] **Client permission:** the business can be named. Blur client names in screenshots either way.
- [x] **A number for DK-001:** designed to handle over 100 pickups a month.
- [ ] **Dates:** the start and finish months in `loads.ts` are placeholders. Replace them with the real ones before Phase 8 (deploy).
- [x] **Headline:** "9 years keeping trucks on time. Now I build the software."
- [x] **Contact links:** ivanspennagallo360@gmail.com and https://www.linkedin.com/in/ivan-spennagallo-74bb6722b/
- [ ] **CV file:** an English PDF for the Contact section's download button. Use a web version without the home address, phone numbers and date of birth, because this repo is public. Leave the button out until that file is there.
