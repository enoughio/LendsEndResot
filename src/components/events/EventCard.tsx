"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

type EventCardProps = {
  image: string;
  title: string;
  shortDescription: string;
  startDate: string; // ISO
  endDate?: string; // ISO, optional for multi-day
  time: string;
  location: string;
  price?: string;
  earlyPrice?: string;
  regularPrice?: string;
  href?: string;
  openInNewTab?: boolean;
  registrationLink?: string;
  seats?: number;
  earlyBirdDeadline?: string;
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function calendarParts(iso: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  return { year, month, day };
}

const formatDate = (iso: string) => {
  if (iso.toLowerCase() === "year-round") return "Year-round";
  const parts = calendarParts(iso);
  if (!parts) return iso;
  return `${MONTHS[parts.month - 1]} ${parts.day}, ${parts.year}`;
};

const formatDay = (iso: string) => {
  if (iso.toLowerCase() === "year-round") return "ALL";
  const parts = calendarParts(iso);
  return parts ? String(parts.day).padStart(2, "0") : "--";
};

const formatMonth = (iso: string) => {
  if (iso.toLowerCase() === "year-round") return "OPEN";
  const parts = calendarParts(iso);
  return parts ? MONTHS[parts.month - 1].toUpperCase() : "Date";
};

export default function EventCard({
  image,
  title,
  shortDescription,
  startDate,
  endDate,
  time,
  location,
  price,
  earlyPrice,
  regularPrice,
  href = "#",
  openInNewTab = false,
  registrationLink,
  seats,
  earlyBirdDeadline,
}: EventCardProps) {
  const router = useRouter();
  const isMulti = !!endDate && endDate !== startDate;

  const openEvent = () => {
    if (openInNewTab) {
      window.open(href, "_blank", "noopener,noreferrer");
      return;
    }

    router.push(href);
  };

  const handleCardClick = (event: React.MouseEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest("a, button")) return;
    openEvent();
  };

  const handleCardKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openEvent();
    }
  };

  return (
    <article
      role="link"
      tabIndex={0}
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-forest/15 bg-paper shadow-sm transition-all duration-300 hover:border-gold/60 md:flex-row"
    >
      <div className="relative w-full md:w-[40%] h-80 md:h-auto shrink-0">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 200px"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 min-w-16 rounded-lg border border-gold/40 bg-cream px-3 py-2 text-center">
          <p className="font-display text-2xl font-semibold leading-none text-forest">{formatDay(startDate)}</p>
          <p className="text-[10px] font-medium tracking-[0.14em] text-gold">{formatMonth(startDate)}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between bg-cream p-5 md:p-7">
        <div>
          <h3 className="font-display text-2xl font-medium leading-snug text-forest md:text-3xl">{title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-forest md:text-base">{shortDescription}</p>

          <div className="mt-4 grid gap-2 text-sm text-bark">
            <div className="inline-flex items-start gap-2">
              <span className="min-w-16 font-medium text-forest">Date</span>
              <span>{formatDate(startDate)}{isMulti ? ` - ${formatDate(endDate as string)}` : ""}</span>
            </div>
            <div className="inline-flex items-start gap-2">
              <span className="min-w-16 font-medium text-forest">Time</span>
              <span>{time}</span>
            </div>
            <div className="inline-flex items-start gap-2">
              <span className="min-w-16 font-medium text-forest">Location</span>
              <span>{location}</span>
            </div>
            {earlyPrice || regularPrice || price ? (
              <div className="inline-flex items-start gap-2">
                <span className="min-w-16 font-medium text-forest">Tickets</span>
                {earlyPrice ? (
                  <span className="inline-flex flex-wrap items-baseline gap-2">
                    <span className="rounded-full border border-gold/50 bg-wheat px-2 py-0.5 text-xs font-semibold text-forest">Early Bird {earlyPrice}</span>
                    {regularPrice && <span className="text-sm text-bark/70 line-through">{regularPrice}</span>}
                  </span>
                ) : (
                  <span>{price || regularPrice}</span>
                )}
              </div>
            ) : null}
            {seats ? (
              <div className="inline-flex items-center gap-2">
                <span className="font-medium text-forest">Seats</span>
                <span>{seats} (limited)</span>
              </div>
            ) : null}
            {earlyBirdDeadline ? (
              <div>
                <span className="inline-block rounded-full border border-gold/50 bg-wheat px-2 py-0.5 text-xs text-forest">Early-bird valid till {earlyBirdDeadline}</span>
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-forest/15 pt-4 md:mt-7">
          <div className="flex items-center gap-3">
            <Link
              href={href}
              target={openInNewTab ? "_blank" : undefined}
              rel={openInNewTab ? "noopener noreferrer" : undefined}
              className="inline-flex min-h-11 items-center rounded-full bg-forest px-5 text-sm font-medium text-cream no-underline transition-colors hover:bg-forest/90"
            >
              View details
            </Link>
            {registrationLink ? (
              <a
                href={registrationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-full border border-forest bg-cream px-5 text-sm font-medium text-forest no-underline transition-colors hover:bg-wheat"
              >
                Register
              </a>
            ) : null}
          </div>
          <div className="text-xs text-bark/70">Flexible cancellation</div>
        </div>
      </div>
    </article>
  );
}
