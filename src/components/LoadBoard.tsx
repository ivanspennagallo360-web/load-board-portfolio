import { loads, sortLoads, statusLabels, type Load } from "@/src/data/loads";
import { LoadRow } from "./LoadRow";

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

/** One group per status, in the order the statuses first appear, so the featured load's group leads. */
function groupByStatus(sorted: Load[]) {
  const statuses = [...new Set(sorted.map((load) => load.status))];

  return statuses.map((status) => ({
    status,
    loads: sorted.filter((load) => load.status === status),
  }));
}

/** `today` is a date such as "2026-12-12", used by the Age column. */
export function LoadBoard({ today }: { today: string }) {
  return (
    <section
      aria-labelledby="board-heading"
      className="rounded-lg border border-line bg-white"
    >
      <h2
        id="board-heading"
        className="px-3 py-4 text-xl font-semibold tracking-wide uppercase"
      >
        {loads.length} total loads
      </h2>
      {/* Narrow screens scroll the table sideways; phones get cards in Phase 4.
          `relative` keeps the sr-only texts inside, or the whole page would scroll too. */}
      <div className="relative overflow-x-auto rounded-b-lg">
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
            {groupByStatus(sortLoads(loads)).map((group) => (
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
    </section>
  );
}
