import Link from "next/link";
import type { Load, LoadTag } from "@/src/data/loads";
import { formatAge, formatMonth } from "@/src/lib/dates";
import { EquipmentTags } from "./EquipmentTags";
import { HeartIcon } from "./icons/HeartIcon";
import { StatusBadge } from "./StatusBadge";

const typeCodes: Record<LoadTag, { code: string; name: string }> = {
  web: { code: "WEB", name: "Web app" },
  python: { code: "PY", name: "Python" },
  ai: { code: "AI", name: "AI inside the product" },
  automation: { code: "AUTO", name: "Automation" },
};

const cell = "px-2 py-3 align-top first:pl-3";

/**
 * One table row. The project link is stretched over the whole row, so a click anywhere
 * opens the project. It is anchored to its cell and clipped by LoadBoard, because Safari
 * before the 2026 fix ignores `position: relative` on a <tr>. Anything else that reacts
 * to the mouse needs `relative z-10` to sit above it.
 */
export function LoadRow({ load, today }: { load: Load; today: string }) {
  const { live, github } = load.links;

  return (
    <tr className="border-t border-line transition-colors duration-150 ease-out odd:bg-page/60 hover:bg-blue/10">
      <td className={`${cell} font-mono text-xs/5 whitespace-nowrap`}>
        {load.updatedDate ? (
          <time dateTime={load.updatedDate}>
            {formatAge(load.updatedDate, today)}
          </time>
        ) : (
          <Empty reason="Not updated yet" />
        )}
      </td>
      <td className={`${cell} font-mono text-xs/5 whitespace-nowrap`}>
        {load.pickupDate ? (
          <time dateTime={load.pickupDate}>{formatMonth(load.pickupDate)}</time>
        ) : (
          <Empty reason="No start date" />
        )}
      </td>
      <td className={`${cell} font-mono text-xs/5 whitespace-nowrap`}>
        {load.tags.map((tag) => (
          <abbr
            key={tag}
            title={typeCodes[tag].name}
            className="relative z-10 cursor-help no-underline"
          >
            {typeCodes[tag].code}{" "}
          </abbr>
        ))}
      </td>
      <td className={cell}>
        <StatusBadge status={load.status} />
      </td>
      <td className={cell}>{load.origin}</td>
      <td className={cell}>{load.destination}</td>
      <th
        scope="row"
        className={`${cell} relative min-w-32 text-left font-normal`}
      >
        <span className="block font-mono text-xs/5 text-navy/70">
          {load.id}
        </span>
        <Link
          href={`/loads/${load.slug}`}
          className="font-semibold text-dark-blue transition-colors duration-150 ease-out after:absolute after:-inset-x-[9999px] after:inset-y-0 hover:text-navy"
        >
          {load.title}
        </Link>
        {load.featured && (
          <>
            <HeartIcon className="ml-1 inline size-4 text-orange" />
            <span className="sr-only"> (featured)</span>
          </>
        )}
      </th>
      <td className={cell}>
        <EquipmentTags items={load.equipment} />
      </td>
      <td className="align-top whitespace-nowrap">
        {live && <OutsideLink href={live} text="Try the demo" load={load} />}
        {github && <OutsideLink href={github} text="Code" load={load} />}
        {!live && !github && (
          <div className="px-2 py-3">
            <Empty reason="No links yet" />
          </div>
        )}
      </td>
    </tr>
  );
}

function OutsideLink({
  href,
  text,
  load,
}: {
  href: string;
  text: string;
  load: Load;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className="relative z-10 block px-2 py-3 font-semibold text-dark-blue transition-colors duration-150 ease-out hover:text-navy"
    >
      {text}
      <span className="sr-only"> for {load.title} (opens in a new tab)</span>
    </a>
  );
}

function Empty({ reason }: { reason: string }) {
  return (
    <>
      <span aria-hidden="true">–</span>
      <span className="sr-only">{reason}</span>
    </>
  );
}
