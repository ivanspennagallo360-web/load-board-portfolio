import { loads, type LoadStatus, type LoadTag } from "@/src/data/loads";
import { noFilters } from "@/src/lib/filters";
import { useFilters } from "./FilterProvider";

const quickFilters: { label: string; tag: LoadTag }[] = [
  { label: "Web apps", tag: "web" },
  { label: "Python tools", tag: "python" },
  { label: "AI and ML", tag: "ai" },
];

const tabs: { label: string; status: LoadStatus[] }[] = [
  { label: "All", status: [] },
  { label: "Delivered", status: ["delivered"] },
  { label: "In transit", status: ["in_transit"] },
];

// Focus rings sit inside the buttons, because the rounded boxes around them clip the outside.
const selected =
  "bg-charcoal text-white focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white";
const unselected = "hover:bg-blue/10 focus-visible:-outline-offset-2";

/** True when `ticked` holds exactly the options in `wanted`. Neither list has duplicates. */
function isExactly<T>(ticked: T[], wanted: T[]) {
  return (
    ticked.length === wanted.length &&
    wanted.every((option) => ticked.includes(option))
  );
}

/**
 * Rows like DAT's saved searches; on phones, chips that scroll sideways. A click starts a
 * new search, so the count always matches the result. Clicking the active one clears it.
 * `relative` keeps the sr-only texts inside the scrolling row, as in LoadTable.
 */
export function QuickFilters() {
  const { filters, setFilters } = useFilters();

  return (
    <div
      role="group"
      aria-label="Quick filters"
      className="relative flex gap-2 max-md:-mx-4 max-md:scrollbar-none max-md:overflow-x-auto max-md:px-4 max-md:py-1 md:flex-col md:gap-0 md:divide-y md:divide-line md:overflow-hidden md:rounded-lg md:border md:border-line md:bg-white"
    >
      {quickFilters.map(({ label, tag }) => {
        const active = isExactly(filters.type, [tag]);
        const count = loads.filter((load) => load.tags.includes(tag)).length;

        return (
          <button
            key={tag}
            type="button"
            aria-pressed={active}
            onClick={() =>
              setFilters(active ? noFilters : { ...noFilters, type: [tag] })
            }
            className={`flex min-h-11 shrink-0 cursor-pointer items-center gap-2.5 px-3 text-sm font-semibold whitespace-nowrap transition-colors duration-150 ease-out max-md:rounded-full max-md:border max-md:border-line max-md:pr-4 xl:min-h-10 ${
              active ? selected : `bg-white ${unselected}`
            }`}
          >
            <span
              className={`min-w-8 rounded-full border border-green px-2 text-center font-mono text-xs/5 font-semibold ${
                count > 0 ? "bg-green text-navy" : ""
              }`}
            >
              {count}
              <span className="sr-only"> loads:</span>
            </span>
            {label}
          </button>
        );
      })}
    </div>
  );
}

/** Shortcuts to the two statuses people look for first. The Refine filters have all four. */
export function StatusTabs() {
  const { filters, setFilters } = useFilters();

  return (
    <div
      role="group"
      aria-label="Status"
      className="flex divide-x divide-line overflow-hidden rounded border border-line bg-white max-md:w-full"
    >
      {tabs.map(({ label, status }) => {
        const active = isExactly(filters.status, status);

        return (
          <button
            key={label}
            type="button"
            aria-pressed={active}
            onClick={() => setFilters({ ...filters, status })}
            className={`min-h-11 cursor-pointer px-4 text-xs font-semibold whitespace-nowrap uppercase transition-colors duration-150 ease-out max-md:flex-1 max-md:px-2 xl:min-h-8 ${
              active ? selected : unselected
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
