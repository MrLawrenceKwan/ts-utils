const UNITS: [string, number][] = [
  ['year', 31536000],
  ['month', 2592000],
  ['week', 604800],
  ['day', 86400],
  ['hour', 3600],
  ['minute', 60],
  ['second', 1],
];

/**
 * Return a human-readable relative time string (e.g. "3 days ago").
 */
export function relativeTime(date: Date, base: Date = new Date()): string {
  const diff = Math.floor((base.getTime() - date.getTime()) / 1000);
  const absDiff = Math.abs(diff);
  const suffix = diff >= 0 ? 'ago' : 'from now';

  for (const [unit, seconds] of UNITS) {
    const count = Math.floor(absDiff / seconds);
    if (count >= 1) {
      return `${count} ${unit}${count > 1 ? 's' : ''} ${suffix}`;
    }
  }
  return 'just now';
}

/**
 * Format a Date to YYYY-MM-DD string.
 */
export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Parse an ISO date string into a Date, throwing on invalid input.
 */
export function parseDate(iso: string): Date {
  const d = new Date(iso);
  if (isNaN(d.getTime())) throw new Error(`Invalid date: ${iso}`);
  return d;
}
