import { Metadata } from "next";
import { connection } from "next/server";
import Fotter from "@/components/Fotter";
import EventCard from "@/components/events/EventCard";
import type { Event } from "@/data/events";
import { events } from "@/data/events";
import { leSiteClassName } from "@/components/landing/lands-end-fonts";
import { sortEvents } from "@/lib/featured-events";

export const metadata: Metadata = {
  title: "Land's End | Events",
  description: "Upcoming events at Land's End Resort — workshops, festivals, retreats and more.",
};

export default async function EventsPage() {
  await connection();
  const ordered = sortEvents(events, new Date());
  const upcomingCount = ordered.length;

  return (
    <div className={leSiteClassName}>
      <section className="bg-forest text-cream">
        <div className="mx-auto max-w-6xl px-5 py-7 sm:px-8 md:py-9">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold">At Sumiran Forest</p>
          <h1 className="m-0 max-w-3xl font-display text-4xl font-medium leading-[1.02] sm:text-5xl md:text-6xl">Retreats, Song Circles & Forest Gatherings</h1>
          <p className="mt-3 max-w-2xl text-base leading-snug text-cream/90 sm:text-lg">
            Step into curated experiences rooted in nature, storytelling and conservation at Land&apos;s End.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-xs sm:text-sm">
            <span className="rounded-full border border-gold/50 bg-cream/10 px-3 py-1.5 text-wheat">
              {upcomingCount} Retreat{upcomingCount === 1 ? "" : "s"}
            </span>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 md:py-10">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-bark">The calendar</p>
        <h2 className="m-0 font-display text-4xl font-medium leading-[1.02] md:text-5xl">Events</h2>
        <p className="mt-3 max-w-3xl text-base leading-snug">
          At Land&apos;s End, our retreats bring together nature, learning and community. From sunrise birding walks and hands-on eco-workshops to seasonal festivals, each gathering is designed to help visitors connect deeply with the forest, local traditions and sustainable living.
        </p>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-bark">
          Retreats may be single-day or multi-day. Every listing includes dates, timing, location and ticketing details so you can plan your stay with ease.
        </p>

        <div className="mt-10 space-y-5 md:space-y-7">
          {ordered.map((e: Event) => (
            <EventCard
              key={e.id}
              image={e.images?.[0] ?? "/about/aboutHero.png"}
              title={e.title}
              shortDescription={e.shortDescription}
              startDate={e.startDate}
              endDate={e.endDate}
              time={e.time}
              location={e.location}
              price={e.price}
              earlyPrice={e.earlyPrice}
              regularPrice={e.regularPrice}
              registrationLink={e.registrationLink}
              seats={e.seats}
              earlyBirdDeadline={e.earlyBirdDeadline}
              href={e.customPagePath ?? e.pdfUrl ?? `/events/${e.slug}`}
              openInNewTab={Boolean(!e.customPagePath && e.pdfUrl)}
            />
          ))}
        </div>
      </main>

      <Fotter />
    </div>
  );
}
