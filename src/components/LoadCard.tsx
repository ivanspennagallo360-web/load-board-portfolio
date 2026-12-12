import Link from "next/link";
import type { Load } from "@/src/data/loads";
import { formatAge, formatMonth } from "@/src/lib/dates";
import { EquipmentTags } from "./EquipmentTags";
import { HeartIcon } from "./icons/HeartIcon";
import { RouteLine } from "./RouteLine";
import { StatusBadge } from "./StatusBadge";
import { TypeCodes } from "./TypeCodes";

const button =
  "flex min-h-11 flex-1 items-center justify-center rounded border border-dark-blue px-3 text-sm font-semibold whitespace-nowrap transition-colors duration-150 ease-out";
const outlined = `${button} text-dark-blue hover:bg-blue/10`;

/** One load on phones: the same data as a LoadRow. */
export function LoadCard({ load, today }: { load: Load; today: string }) {
  const { live, github } = load.links;
  const age = load.updatedDate && formatAge(load.updatedDate, today);

  return (
    <article className="space-y-3 rounded-lg border border-line bg-white p-3">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs/5 text-navy/70">{load.id}</span>
          <StatusBadge status={load.status} />
        </div>
        <h4 className="mt-1 text-lg/6 font-semibold">
          {load.title}
          {load.featured && (
            <>
              <HeartIcon className="ml-1.5 inline size-5 text-orange" />
              <span className="sr-only"> (featured)</span>
            </>
          )}
        </h4>
        <p className="mt-1 font-mono text-xs/5 text-navy/70">
          <TypeCodes tags={load.tags} />
          {load.pickupDate && <>· Start {formatMonth(load.pickupDate)} </>}
          {age && <>· Updated {age === "Today" ? "today" : `${age} ago`}</>}
        </p>
      </div>
      <RouteLine origin={load.origin} destination={load.destination} />
      <EquipmentTags items={load.equipment} />
      <div className="flex flex-wrap gap-2">
        <Link
          href={`/loads/${load.slug}`}
          className={`${button} bg-dark-blue text-white hover:border-navy hover:bg-navy`}
        >
          Details
          <span className="sr-only"> for {load.title}</span>
        </Link>
        {live && (
          <a href={live} target="_blank" rel="noopener" className={outlined}>
            Try the demo
            <LinkNote title={load.title} />
          </a>
        )}
        {github && (
          <a href={github} target="_blank" rel="noopener" className={outlined}>
            Code
            <LinkNote title={load.title} />
          </a>
        )}
      </div>
    </article>
  );
}

function LinkNote({ title }: { title: string }) {
  return <span className="sr-only"> for {title} (opens in a new tab)</span>;
}
