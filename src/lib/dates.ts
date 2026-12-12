const DAY_MS = 24 * 60 * 60 * 1000;

/** "2026-10" -> "Oct 2026" */
export function formatMonth(month: string): string {
  return new Date(`${month}-01`).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Time from one "2026-12-06" date to another, in board style: "Today", "6d", "4mo", "1y". */
export function formatAge(date: string, today: string): string {
  // A date can be ahead of today, which is in UTC, just after midnight in Belgrade.
  const days = Math.max(0, (Date.parse(today) - Date.parse(date)) / DAY_MS);

  if (days === 0) return "Today";
  if (days < 31) return `${days}d`;
  if (days < 365) return `${Math.floor(days / 30.44)}mo`;
  return `${Math.floor(days / 365)}y`;
}
