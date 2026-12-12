import { useLayoutEffect, useRef, useState } from "react";
import { statusLabels, tagLabels } from "@/src/data/loads";
import {
  countFilters,
  equipmentOptions,
  noFilters,
  sharedEquipment,
  statusOptions,
  typeOptions,
  yearOptions,
  type Filters,
} from "@/src/lib/filters";
import { useFilters } from "./FilterProvider";
import { FilterIcon } from "./icons/FilterIcon";

/** The checkbox groups. LoadBoard shows them in the sidebar, RefineSheet on smaller screens. */
export function RefineFilters() {
  const { filters } = useFilters();
  const [showAll, setShowAll] = useState(false);

  // A ticked tool stays visible in the short list, so it can always be unticked.
  const equipment = showAll
    ? equipmentOptions
    : equipmentOptions.filter(
        (tool) =>
          sharedEquipment.includes(tool) || filters.equipment.includes(tool),
      );

  return (
    <div className="space-y-2">
      <FilterGroup
        group="status"
        legend="Status"
        options={statusOptions}
        getLabel={(status) => statusLabels[status]}
      />
      <FilterGroup
        group="type"
        legend="Type"
        options={typeOptions}
        getLabel={(tag) => tagLabels[tag].name}
      />
      <FilterGroup group="equipment" legend="Equipment" options={equipment}>
        <button
          type="button"
          aria-expanded={showAll}
          onClick={() => setShowAll(!showAll)}
          className="min-h-11 cursor-pointer text-sm font-semibold text-dark-blue transition-colors duration-150 ease-out hover:text-navy xl:min-h-8"
        >
          {showAll ? "Show fewer" : `Show all ${equipmentOptions.length}`}
        </button>
      </FilterGroup>
      <FilterGroup group="year" legend="Start year" options={yearOptions} />
    </div>
  );
}

function FilterGroup<G extends keyof Filters>({
  group,
  legend,
  options,
  getLabel = (option) => option,
  children,
}: {
  group: G;
  legend: string;
  options: Filters[G][number][];
  getLabel?: (option: Filters[G][number]) => string;
  children?: React.ReactNode;
}) {
  const { filters, setFilters } = useFilters();
  const ticked: Filters[G][number][] = filters[group];

  return (
    <fieldset className="rounded bg-page px-3 py-2 text-navy">
      {/* Floated, because browsers otherwise place a legend on the fieldset's top edge. */}
      <legend className="float-left w-full pb-1 font-mono text-xs/5 font-semibold uppercase">
        {legend}
      </legend>
      <div className="clear-both">
        {options.map((option) => (
          <label
            key={option}
            className="flex min-h-11 cursor-pointer items-center gap-2.5 text-sm transition-colors duration-150 ease-out hover:text-dark-blue xl:min-h-7"
          >
            <input
              type="checkbox"
              checked={ticked.includes(option)}
              onChange={(event) =>
                setFilters({
                  ...filters,
                  [group]: event.target.checked
                    ? [...ticked, option]
                    : ticked.filter((other) => other !== option),
                })
              }
              className="size-5 shrink-0 cursor-pointer accent-blue xl:size-4"
            />
            {getLabel(option)}
          </label>
        ))}
        {children}
      </div>
    </fieldset>
  );
}

/** The Refine button and its bottom sheet, for screens without room for the sidebar. */
export function RefineSheet({ resultCount }: { resultCount: number }) {
  const { filters, setFilters } = useFilters();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const activeCount = countFilters(filters);

  // Next.js keeps this page mounted but hidden after a navigation, so close the sheet then.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, []);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className="ml-auto flex min-h-11 cursor-pointer items-center gap-2 rounded border border-line bg-white px-3 text-sm font-semibold transition-colors duration-150 ease-out hover:bg-blue/10 md:order-last md:ml-0 xl:hidden"
      >
        <FilterIcon className="size-5 text-dark-blue" />
        Refine
        {activeCount > 0 && (
          <span className="min-w-5 rounded-full bg-charcoal px-1.5 text-center font-mono text-xs/5 text-white">
            {activeCount}
            <span className="sr-only"> active</span>
          </span>
        )}
      </button>
      {/* Not inside an `xl:hidden` element: hiding an open modal leaves the page blocked. */}
      <dialog
        ref={dialogRef}
        aria-labelledby="refine-heading"
        // The content covers the whole dialog, so a click on the dialog itself is on the backdrop.
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="top-auto bottom-0 max-h-[85dvh] w-full max-w-none flex-col rounded-t-xl bg-charcoal text-white backdrop:bg-navy/50 open:flex"
      >
        <div className="flex items-center justify-between py-1 pr-1 pl-4">
          <h2 id="refine-heading" className="text-sm font-semibold uppercase">
            Refine your search
          </h2>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="min-h-11 cursor-pointer px-3 text-sm font-semibold text-white transition-colors duration-150 ease-out hover:text-blue"
          >
            Close
          </button>
        </div>
        <div className="min-h-0 overflow-y-auto overscroll-contain px-2">
          <RefineFilters />
        </div>
        <div className="flex gap-2 p-2">
          <button
            type="button"
            onClick={() => setFilters(noFilters)}
            className="min-h-11 flex-1 cursor-pointer rounded border border-white/40 text-sm font-semibold transition-colors duration-150 ease-out hover:border-blue hover:text-blue"
          >
            Clear filters
          </button>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="min-h-11 flex-1 cursor-pointer rounded bg-blue text-sm font-semibold text-navy transition-colors duration-150 ease-out hover:bg-white"
          >
            <span aria-live="polite">
              {`Show ${resultCount} ${resultCount === 1 ? "load" : "loads"}`}
            </span>
          </button>
        </div>
      </dialog>
    </>
  );
}
