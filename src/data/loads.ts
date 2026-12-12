export type LoadStatus = "delivered" | "in_transit" | "at_pickup" | "planned";

export type LoadTag = "web" | "python" | "ai" | "automation";

export type Load = {
  id: string; // "DK-001"
  slug: string; // "dobar-komsija" -> /loads/dobar-komsija
  title: string;
  status: LoadStatus;
  origin: string; // the problem, one short line
  destination: string; // the result, one short line
  cargo: string[]; // features, 3 to 5 items
  equipment: string[]; // tech stack; spell each name the same in every load, filters match on it
  tags: LoadTag[]; // for filters; "ai" means AI inside the product, not built with AI tools
  driverNote?: string; // one or two sentences, first person
  links: { live?: string; github?: string };
  images?: { src: string; alt: string }[]; // files in /public/loads/<slug>/
  pickupDate?: string; // "2026-10", when work started; for planned loads, the planned start
  deliveryDate?: string; // "2026-11", when it was finished
  updatedDate?: string; // "2026-12-06", last time the project changed; used by the Age column
  featured?: boolean; // pins it to the top
};

// TODO(Ivan): the pickupDate and deliveryDate months are placeholders. Replace them
// with the real ones before the site goes live. updatedDate is the last GitHub commit.
export const loads: Load[] = [
  {
    id: "DK-001",
    slug: "dobar-komsija",
    title: "Dobar Komšija",
    status: "in_transit",
    origin:
      "A local business in Kragujevac tracks clients and waste pickups by hand",
    destination:
      "A web app for the whole round, designed to handle over 100 pickups a month",
    cargo: [
      "Client list with every address on a map",
      "Regular and one-off pickup scheduling",
      "Today's route, put in driving order automatically",
      "Works on a phone, and pickups can be marked without internet",
      "Admin-only login",
    ],
    equipment: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind",
      "Supabase",
      "Leaflet",
      "Vercel",
      "Claude Code",
    ],
    tags: ["web"],
    driverNote:
      "I planned it as a written spec split into tasks and built it with Claude Code, from first page to deploy.",
    // Add links.live once the demo mode in PLAN.md works; today the app stops at a login page.
    links: {
      github: "https://github.com/ivanspennagallo360-web/dobar_komsija",
    },
    pickupDate: "2026-10",
    updatedDate: "2026-12-06",
    featured: true,
  },
  {
    id: "CF-002",
    slug: "cheap-flight-search",
    title: "Cheap Flight Search",
    status: "delivered",
    origin: "Good flight prices come and go before you see them",
    destination:
      "Each run checks every route and sends an SMS when a price is below your target",
    cargo: [
      "Destinations and target prices kept in a Google Sheet",
      "Google Flights prices for a date 30 days ahead",
      "SMS alerts through Twilio",
      "Keys kept in environment variables",
      "A failed price search is skipped, so the run carries on",
    ],
    equipment: ["Python", "SerpApi", "Sheety", "Twilio"],
    tags: ["python", "automation"],
    driverNote:
      "It started as a project in the 100 Days of Code course. I then added error handling and moved the settings into environment variables.",
    links: {
      github: "https://github.com/ivanspennagallo360-web/cheap-flight-search",
    },
    pickupDate: "2026-06",
    deliveryDate: "2026-07",
    updatedDate: "2026-07-14",
  },
  {
    id: "JS-003",
    slug: "job-ad-scraper",
    title: "Job ad scraper",
    status: "planned",
    origin: "Job ads spread over many pages, with salaries buried in the text",
    destination:
      "The goal: one clean JSON file of listings with the salaries pulled out",
    cargo: [
      "Scraping many pages of a Serbian job site",
      "Finding salaries in the ad text with regex",
      "JSON export",
    ],
    equipment: ["Python", "BeautifulSoup", "Regex"],
    tags: ["python", "automation"],
    driverNote:
      "Not built yet. The plan is to go through a job site page by page, pull the salaries out of the ad text and save it all as JSON.",
    links: {},
    pickupDate: "2027-01",
  },
  {
    id: "RP-004",
    slug: "route-planner",
    title: "Route planner prototype",
    status: "at_pickup",
    origin: "Pickup routes around Kragujevac planned by hand",
    destination:
      "A phone-friendly prototype that draws the driving route between two stops",
    cargo: [
      "Customer list with pending and completed pickups",
      "Driving route between two stops, with distance and time",
      "Route and customers on an interactive map",
    ],
    equipment: ["Python", "Streamlit", "openrouteservice", "Folium"],
    tags: ["python", "web"],
    driverNote:
      "I built it as a quick prototype to see how a small pickup business could plan its day from a phone. Next on the list: routes with more than two stops, in the best order.",
    links: {
      github: "https://github.com/ivanspennagallo360-web/garbage_disposal",
    },
    pickupDate: "2026-09",
    updatedDate: "2026-12-12",
  },
  {
    id: "PF-005",
    slug: "load-board-portfolio",
    title: "This site",
    status: "in_transit",
    origin: "A career switch that's hard to explain on a CV",
    destination: "A portfolio that explains it in one look",
    cargo: [
      "Projects shown as loads on a dispatch board",
      "Filters by status, type and equipment",
      "A detail page for every project",
      "All project data in one typed file",
    ],
    equipment: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind",
      "Vercel",
      "Claude Code",
    ],
    tags: ["web"],
    driverNote:
      "I've spent about 9 years in logistics, so I'm building my portfolio as a load board. This site is one of the loads on it.",
    links: {
      github: "https://github.com/ivanspennagallo360-web/load-board-portfolio",
    },
    pickupDate: "2026-12",
    updatedDate: "2026-12-12",
  },
];

export const statusLabels: Record<LoadStatus, string> = {
  delivered: "Delivered",
  in_transit: "In transit",
  at_pickup: "At pickup",
  planned: "Planned",
};

/** Short codes for the board's Type column, with the full names for filters and tooltips. */
export const tagLabels: Record<LoadTag, { code: string; name: string }> = {
  web: { code: "WEB", name: "Web app" },
  python: { code: "PY", name: "Python" },
  ai: { code: "AI", name: "AI inside the product" },
  automation: { code: "AUTO", name: "Automation" },
};

const statusOrder: Record<LoadStatus, number> = {
  delivered: 0,
  in_transit: 1,
  at_pickup: 2,
  planned: 3,
};

/**
 * Default board order: featured, then by status (delivered first), then newest.
 * Loads that aren't delivered yet use their start month; loads with no date go last.
 */
export function sortLoads(items: Load[]): Load[] {
  const date = (load: Load) => load.deliveryDate ?? load.pickupDate ?? "";

  return [...items].sort(
    (a, b) =>
      Number(b.featured ?? false) - Number(a.featured ?? false) ||
      statusOrder[a.status] - statusOrder[b.status] ||
      date(b).localeCompare(date(a)),
  );
}
