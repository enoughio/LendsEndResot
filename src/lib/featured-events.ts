import type { Event } from "@/data/events";

function parseStartDate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }
  return date;
}

function startOfLocalDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

/**
 * Upcoming dated events first (soonest first), then past dated events (most recent first),
 * then entries whose startDate is not a real YYYY-MM-DD (original order kept).
 */
export function sortEvents(list: Event[], now = new Date()): Event[] {
  const today = startOfLocalDay(now);
  return list
    .map((event, index) => {
      const date = parseStartDate(event.startDate);
      if (!date) return { event, group: 2, key: index, index };
      const time = date.getTime();
      if (time >= today) return { event, group: 0, key: time, index };
      return { event, group: 1, key: -time, index };
    })
    .sort((a, b) => a.group - b.group || a.key - b.key || a.index - b.index)
    .map((item) => item.event);
}

/** Two cards: soonest upcoming, then the most recent past dated events if fewer than two are upcoming. */
export function pickFeaturedEvents(list: Event[], now = new Date()): Event[] {
  return sortEvents(list, now)
    .filter((event) => parseStartDate(event.startDate) !== null)
    .slice(0, 2);
}

export function featuredEventHref(event: Event) {
  return event.customPagePath ?? `/events/${event.slug}`;
}

export function featuredEventWhen(event: Event) {
  const start = parseStartDate(event.startDate);
  if (!start) return event.time;
  const end = event.endDate ? parseStartDate(event.endDate) : null;
  const month = (date: Date) => date.toLocaleDateString("en-GB", { month: "long" });
  let dates = `${start.getDate()} ${month(start)}`;
  if (end && event.endDate !== event.startDate) {
    dates =
      month(start) === month(end)
        ? `${start.getDate()} to ${end.getDate()} ${month(start)}`
        : `${start.getDate()} ${month(start)} to ${end.getDate()} ${month(end)}`;
  }
  return event.time ? `${dates} · ${event.time}` : dates;
}
