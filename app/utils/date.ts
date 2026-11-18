const monthYearFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/**
 * Formats a YYYY-MM value (for example "2025-02") as "Feb 2025".
 * Falls back to the original value when the input is not a valid month.
 */
export function formatMonthYear(value: string): string {
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) return value;

  const year = Number(match[1]);
  const month = Number(match[2]);
  if (month < 1 || month > 12) return value;

  return monthYearFormatter.format(new Date(Date.UTC(year, month - 1, 1)));
}

/**
 * Formats a start/end pair as "Sep 2019 – Feb 2022" or "Feb 2025 – Present".
 */
export function formatDateRange(startDate: string, endDate: string | null): string {
  return `${formatMonthYear(startDate)} – ${endDate ? formatMonthYear(endDate) : "Present"}`;
}
