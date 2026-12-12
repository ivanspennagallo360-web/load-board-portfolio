"use client";

import { useRef } from "react";
import { loads, sortLoads, statusLabels, type Load } from "@/src/data/loads";
import { countFilters, filterLoads, noFilters } from "@/src/lib/filters";
import { QuickFilters, StatusTabs } from "./BoardFilters";
import { useFilters } from "./FilterProvider";
import { LoadCard } from "./LoadCard";
import { LoadRow } from "./LoadRow";
import { RefineFilters, RefineSheet } from "./RefineFilters";

const columns = [
  { name: "Age", title: "Time since the last update" },
  { name: "Start" },
  { name: "Type" },
  { name: "Status" },
  { name: "Origin", note: "(problem)" },
  { name: "Destination", note: "(result)" },
  { name: "Load" },
  { name: "Equipment" },
  { name: "Links" },
];

const hasAiLoads = loads.some((load) => load.tags.includes("ai"));

type Group = { status: Load["status"]; loads: Load[] };

/** One group per status, in the order the statuses first appear, so the featured load's group leads. */
function groupByStatus(sorted: Load[]): Group[] {
  const statuses = [...new Set(sorted.map((load) => load.status))];

  return statuses.map((status) => ({
    status,
    loads: sorted.filter((load) => load.status === status),
  }));
}

/** `today` is a date such as "2026-12-12", used for the ages. */
export function LoadBoard({ today }: { today: string }) {
  const { filters, setFilters } = useFilters();
  const headingRef = useRef<HTMLHeadingElement>(null);

  const results = sortLoads(filterLoads(loads, filters));
  const groups = groupByStatus(results);
  const filtered = countFilters(filters) > 0;

  // The button that was clicked disappears, so keyboard focus moves to the heading.
  function clearFilters() {
    setFilters(noFilters);
    headingRef.current?.focus();
  }

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_15rem]">
      <div className="min-w-0 space-y-4">
        <QuickFilters />
        <section
          aria-labelledby="board-heading"
          className="md:rounded-lg md:border md:border-line md:bg-white"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 pb-3 md:p-3">
            <h2
              ref={headingRef}
              id="board-heading"
              tabIndex={-1}
              aria-live="polite"
              className="text-xl font-semibold tracking-wide uppercase outline-none"
            >
              {filtered
                ? `${results.length} of ${loads.length} loads`
                : `${loads.length} total loads`}
            </h2>
            {filtered && results.length > 0 && (
              <ClearButton onClick={clearFilters}>
                {/* Short on phones, so the Refine button stays on the same line. */}
                Clear<span className="max-md:sr-only"> filters</span>
              </ClearButton>
            )}
            <RefineSheet resultCount={results.length} />
            <div className="max-md:w-full md:ml-auto">
              <StatusTabs />
            </div>
          </div>
          {results.length > 0 ? (
            <>
              <LoadTable groups={groups} today={today} />
              <LoadCards groups={groups} today={today} />
            </>
          ) : (
            <div className="border-t border-line px-3 py-10 text-center">
              <p className="mx-auto max-w-md">
                {filters.type.join() === "ai" && !hasAiLoads
                  ? "No AI loads on the board yet. Next up: a logistics ML project, such as predicting late deliveries."
                  : "No loads match these filters."}
              </p>
              <ClearButton onClick={clearFilters}>Clear filters</ClearButton>
            </div>
          )}
        </section>
      </div>
      <aside
        aria-labelledby="sidebar-heading"
        className="hidden rounded-lg bg-charcoal p-2 xl:block"
      >
        <h2
          id="sidebar-heading"
          className="px-1 py-2 text-sm font-semibold text-white uppercase"
        >
          Refine your search
        </h2>
        <RefineFilters />
      </aside>
    </div>
  );
}

function ClearButton({
  onClick,
  children,
}: {
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="min-h-11 cursor-pointer text-sm font-semibold text-dark-blue transition-colors duration-150 ease-out hover:text-navy xl:min-h-8"
    >
      {children}
    </button>
  );
}

function LoadTable({ groups, today }: { groups: Group[]; today: string }) {
  return (
    // Tablets scroll the table sideways. `relative` keeps the sr-only texts inside, or the
    // whole page would scroll too.
    <div className="relative hidden overflow-x-auto rounded-b-lg md:block">
      {/* Clips the row links, which are wider than the table (see LoadRow). */}
      <div className="min-w-240 overflow-clip">
        <table className="w-full text-left text-[0.8125rem]/5">
          <caption className="sr-only">
            Projects shown as loads, grouped by status
          </caption>
          <thead className="border-t border-line bg-page font-mono text-xs text-navy/70 uppercase">
            <tr>
              {columns.map(({ name, title, note }) => (
                <th
                  key={name}
                  scope="col"
                  title={title}
                  className="px-2 py-2 font-medium first:pl-3"
                >
                  {note ? `${name} ${note}` : name}
                </th>
              ))}
            </tr>
          </thead>
          {groups.map((group) => (
            <tbody key={group.status}>
              <tr className="bg-line">
                <th
                  scope="rowgroup"
                  colSpan={columns.length}
                  className="px-3 py-1.5 font-mono text-xs font-semibold uppercase"
                >
                  {`${group.loads.length} ${statusLabels[group.status]}`}
                </th>
              </tr>
              {group.loads.map((load) => (
                <LoadRow key={load.id} load={load} today={today} />
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </div>
  );
}

/** The same groups as the table, as cards on phones. */
function LoadCards({ groups, today }: { groups: Group[]; today: string }) {
  return (
    <div className="space-y-3 md:hidden">
      {groups.map((group) => (
        <div key={group.status} className="space-y-3">
          <h3 className="rounded bg-line px-3 py-1.5 font-mono text-xs font-semibold uppercase">
            {`${group.loads.length} ${statusLabels[group.status]}`}
          </h3>
          {group.loads.map((load) => (
            <LoadCard key={load.id} load={load} today={today} />
          ))}
        </div>
      ))}
    </div>
  );
}
