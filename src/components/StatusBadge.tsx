import { statusLabels, type LoadStatus } from "@/src/data/loads";

const statusColors: Record<LoadStatus, string> = {
  delivered: "bg-green",
  in_transit: "bg-blue",
  at_pickup: "bg-orange",
  planned: "bg-grey",
};

export function StatusBadge({ status }: { status: LoadStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-xs font-medium whitespace-nowrap text-navy uppercase ${statusColors[status]}`}
    >
      {status === "in_transit" && (
        <span
          aria-hidden="true"
          className="size-1.5 rounded-full bg-navy motion-safe:animate-pulse"
        />
      )}
      {statusLabels[status]}
    </span>
  );
}
