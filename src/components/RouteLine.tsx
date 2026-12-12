/**
 * The site's route motif, top to bottom: it leaves the origin as a road with lane dashes
 * and arrives at the destination as a circuit trace with nodes.
 */
export function RouteLine({
  origin,
  destination,
}: {
  origin: string;
  destination: string;
}) {
  return (
    <div className="grid grid-cols-[1rem_1fr] gap-x-3 text-sm/5">
      <div aria-hidden="true" className="flex flex-col items-center">
        <RouteSvg height={20}>
          <circle cx="8" cy="10" r="4.5" />
        </RouteSvg>
        {/* The road stretches with the text; its gradient draws the dashes. */}
        <div className="w-2.5 flex-1 border-x border-dark-blue/40 bg-[repeating-linear-gradient(var(--color-blue)_0_6px,transparent_6px_11px)] bg-size-[2px_100%] bg-center bg-no-repeat" />
        <RouteSvg height={32}>
          <path d="M8 0v6l4 4v7l-4 4v11M8 6l-4.5 4.5V14" />
          <circle cx="3.5" cy="16" r="2" />
        </RouteSvg>
      </div>
      <Stop label="Origin" note="(problem)" text={origin} className="pb-4" />
      <div aria-hidden="true" className="flex flex-col items-center">
        <RouteSvg height={20}>
          <path d="M8 0v5" />
          <circle cx="8" cy="10" r="5" />
          <circle cx="8" cy="10" r="1.5" />
        </RouteSvg>
      </div>
      <Stop label="Destination" note="(result)" text={destination} />
    </div>
  );
}

function Stop({
  label,
  note,
  text,
  className,
}: {
  label: string;
  note: string;
  text: string;
  className?: string;
}) {
  return (
    <p className={className}>
      <span className="block font-mono text-xs/5 text-navy/70 uppercase">
        {label} {note}
      </span>{" "}
      {text}
    </p>
  );
}

function RouteSvg({
  height,
  children,
}: {
  height: number;
  children: React.ReactNode;
}) {
  return (
    <svg
      width="16"
      height={height}
      viewBox={`0 0 16 ${height}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0 text-blue"
    >
      {children}
    </svg>
  );
}
