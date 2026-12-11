"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { landsEndImage } from "@/components/booking/experience-data";
import { leSiteClassName } from "@/components/landing/lands-end-fonts";

const HERO_REMOTE = "https://landsend.storyretreat.in/mobileHero.jpeg";

function MenuIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M6 6l12 12M18 6L6 18" />
      </svg>
    );
  }
  return (
    <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export default function LandsEndLanding() {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroSrc, setHeroSrc] = useState(HERO_REMOTE);

  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "smooth";
    return () => {
      root.style.scrollBehavior = previous;
    };
  }, []);

  const closeMenu = () => {
    if (menuRef.current) menuRef.current.open = false;
    setMenuOpen(false);
  };

  return (
    <div className={leSiteClassName}>
      <header className="sticky top-0 z-40 bg-forest text-cream shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <a href="#top" className="flex flex-col leading-none text-cream no-underline">
            <span className="font-display text-2xl font-semibold sm:text-3xl">Land&apos;s End</span>
            <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">The Last Resort</span>
          </a>
          <nav aria-label="Main" className="hidden items-center gap-6 text-sm lg:flex">
            <a href="#visit" className="text-cream no-underline hover:text-gold">Visit</a>
            <a href="#experiences" className="text-cream no-underline hover:text-gold">Experiences</a>
            <a href="#stay" className="text-cream no-underline hover:text-gold">Stay</a>
            <a href="#schools" className="text-cream no-underline hover:text-gold">Schools</a>
            <a href="#events" className="text-cream no-underline hover:text-gold">Events</a>
            <a href="#contact" className="text-cream no-underline hover:text-gold">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/booking" className="inline-flex min-h-11 items-center justify-center rounded-full bg-gold px-4 text-sm font-semibold text-forest no-underline hover:bg-wheat sm:px-6">
              Book<span className="hidden sm:inline">&nbsp;an experience</span>
            </Link>
            <details
              ref={menuRef}
              className="group relative lg:hidden"
              onToggle={(event) => setMenuOpen(event.currentTarget.open)}
            >
              <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-full border border-cream/30 [&::-webkit-details-marker]:hidden" aria-label="Menu">
                <MenuIcon open={menuOpen} />
              </summary>
              <nav aria-label="Mobile" className="absolute right-0 top-14 flex w-56 flex-col rounded-xl bg-forest p-2 shadow-xl ring-1 ring-cream/15">
                <a href="#visit" onClick={closeMenu} className="rounded-lg px-4 py-3 text-cream no-underline hover:bg-cream/10">Visit</a>
                <a href="#experiences" onClick={closeMenu} className="rounded-lg px-4 py-3 text-cream no-underline hover:bg-cream/10">Experiences</a>
                <a href="#stay" onClick={closeMenu} className="rounded-lg px-4 py-3 text-cream no-underline hover:bg-cream/10">Stay</a>
                <a href="#schools" onClick={closeMenu} className="rounded-lg px-4 py-3 text-cream no-underline hover:bg-cream/10">Schools</a>
                <a href="#events" onClick={closeMenu} className="rounded-lg px-4 py-3 text-cream no-underline hover:bg-cream/10">Events</a>
                <a href="#contact" onClick={closeMenu} className="rounded-lg px-4 py-3 text-cream no-underline hover:bg-cream/10">Contact</a>
              </nav>
            </details>
          </div>
        </div>
      </header>

      <section id="top" className="relative flex min-h-[75svh] items-end text-cream md:min-h-[680px]">
        <img
          src={heroSrc}
          alt="Sumiran Forest at Land's End"
          className="absolute inset-0 size-full object-cover"
          onError={() => {
            if (heroSrc !== landsEndImage("kayak")) setHeroSrc(landsEndImage("kayak"));
          }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14261d]/85 via-[#14261d]/45 to-[#14261d]/20" />
        <div className="relative mx-auto w-full max-w-6xl px-5 pb-14 pt-28 sm:px-8 md:pb-22">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold sm:text-xs">Inside Sumiran Forest, near Bilkisganj · About an hour from Bhopal</p>
          <h1 className="m-0 max-w-4xl font-display text-5xl font-medium leading-[1.02] sm:text-6xl md:text-7xl lg:text-8xl">Nature is our finest luxury.</h1>
          <p className="mt-5 mb-8 max-w-xl text-base sm:text-lg">Where Nature, Silence, and Stories Meet. A small forest retreat for slow mornings, long walks and good conversation.</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/booking" className="inline-flex min-h-12 items-center justify-center rounded-full bg-cream px-6 text-sm font-semibold text-forest no-underline hover:bg-white">Book an experience</Link>
            <a href="#events" className="inline-flex min-h-12 items-center justify-center rounded-full border border-cream px-6 text-sm font-medium text-cream no-underline hover:bg-cream/10">Upcoming events</a>
          </div>
        </div>
      </section>

      <section aria-label="The property at a glance" className="bg-bark text-cream">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-5 gap-y-7 px-5 py-9 sm:px-8 md:grid-cols-4">
          <div><div className="font-display text-3xl leading-none text-gold sm:text-4xl">300 acres</div><div className="mt-2 text-sm">of community-conserved forest, farm and water</div></div>
          <div><div className="font-display text-3xl leading-none text-gold sm:text-4xl">60-acre lake</div><div className="mt-2 text-sm">for kayaking, birding and quiet evenings</div></div>
          <div><div className="font-display text-3xl leading-none text-gold sm:text-4xl">100 acres</div><div className="mt-2 text-sm">of organic farm that feeds the kitchen</div></div>
          <div><div className="font-display text-3xl leading-none text-gold sm:text-4xl">25-acre grove</div><div className="mt-2 text-sm">a sacred grove within 110+ acres of forest</div></div>
        </div>
      </section>

      <section id="about" className="mx-auto grid max-w-6xl scroll-mt-20 items-center gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 md:gap-14 md:py-26">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-bark">About Land&apos;s End</p>
          <h2 className="m-0 font-display text-4xl font-medium leading-[1.08] md:text-5xl">A forest, kept by a community. A retreat, kept simple.</h2>
          <p className="mt-6">Land&apos;s End, The Last Resort sits inside Sumiran Forest. Days here begin early, with silence and a walk under the trees. Meals are vegetarian, grown close by and served at fixed times. The rest of the day belongs to the lake, the farm, the grove, a book or a conversation.</p>
          <p className="mt-4">We welcome families, friends, schools, teams and anyone who needs to slow down for a while. Come for Nature. Stay for your Soul.</p>
        </div>
        <img src={landsEndImage("stone")} alt="A circle of stones in a forest clearing at Sumiran" className="aspect-[4/3] w-full rounded-lg object-cover" />
      </section>

      <section id="events" className="scroll-mt-20 bg-forest text-cream">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-gold">Coming up at Sumiran</p>
          <h2 className="m-0 max-w-3xl font-display text-4xl font-medium leading-[1.08] md:text-5xl">December under a clear forest sky</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-7">
            <article className="flex flex-col overflow-hidden rounded-lg bg-cream text-forest">
              <img src={landsEndImage("telescope")} alt="A telescope set up on the lawn at dusk" className="aspect-video w-full object-cover" />
              <div className="flex grow flex-col gap-2.5 p-6 sm:p-7">
                <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-bark">13 to 14 December · Overnight</p>
                <h3 className="m-0 font-display text-3xl font-medium leading-tight">Geminid Meteor Shower Night</h3>
                <p className="m-0">Watch one of the year&apos;s richest meteor showers from a dark forest sky, with telescopes, a bonfire and a warm dinner. Check in 12 PM, check out 11 AM.</p>
                <p className="mt-auto pt-2 text-sm"><strong>From ₹2,000 per person</strong>, including stay, meals and activities</p>
                <Link href="/booking" className="mt-2 inline-flex min-h-12 items-center justify-center self-start rounded-full bg-forest px-6 text-sm font-medium text-cream no-underline">Reserve a place</Link>
              </div>
            </article>
            <article className="flex flex-col overflow-hidden rounded-lg bg-cream text-forest">
              <img src={landsEndImage("bonfire")} alt="Guests sharing a meal around a fire pit in the evening" className="aspect-video w-full object-cover" />
              <div className="flex grow flex-col gap-2.5 p-6 sm:p-7">
                <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-bark">Sundays · 13 December and 10 January</p>
                <h3 className="m-0 font-display text-3xl font-medium leading-tight">The Forest Table</h3>
                <p className="m-0">A one-day round table for business owners. Structured one-to-one conversations inside the forest, away from the noise of a city venue.</p>
                <p className="mt-auto pt-2 text-sm"><strong>Fewer than 50 seats</strong> per edition</p>
                <a href="https://wa.me/918871317382?text=The%20Forest%20Table" className="mt-2 inline-flex min-h-12 items-center justify-center self-start rounded-full bg-forest px-6 text-sm font-medium text-cream no-underline">Ask for a seat</a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="visit" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:px-8 md:py-26">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-bark">Ways to visit</p>
        <h2 className="m-0 max-w-3xl font-display text-4xl font-medium leading-[1.08] md:text-5xl">Stay the night, or come for the day</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <div className="flex flex-col gap-2.5 rounded-lg border border-forest/25 p-6 sm:p-7">
            <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-bark">Overnight</p>
            <h3 className="m-0 font-display text-3xl font-medium leading-tight">Stay with us</h3>
            <p className="m-0 text-[15px]">Every experience is included except the zipline and storytelling: forest walk, yoga, kayaking, archery, shooting, farm, lake, night walk, stargazing and a bonfire dinner.</p>
            <p className="m-0 text-[13px]">Check in 12 PM · Check out 11 AM</p>
            <p className="mt-auto pt-3 font-display text-3xl">From ₹1,200 <span className="font-sans text-[13px]">per person per night</span></p>
          </div>
          <div className="flex flex-col gap-2.5 rounded-lg border border-forest/25 p-6 sm:p-7">
            <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-bark">8:30 AM to 5 PM</p>
            <h3 className="m-0 font-display text-3xl font-medium leading-tight">Full Day</h3>
            <p className="m-0 text-[15px]">Forest walk, kayaking, archery, air-rifle shooting, sports, farm, lake and gaushala visits.</p>
            <p className="m-0 text-[13px]">Breakfast, lunch and high tea · Min 4 guests</p>
            <p className="mt-auto pt-3 font-display text-3xl">₹1,500 <span className="font-sans text-[13px]">per person</span></p>
          </div>
          <div className="flex flex-col gap-2.5 rounded-lg border border-forest/25 p-6 sm:p-7">
            <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-bark">12:30 PM to 5 PM</p>
            <h3 className="m-0 font-display text-3xl font-medium leading-tight">Half Day</h3>
            <p className="m-0 text-[15px]">Forest walk, archery, air-rifle shooting, sports and a farm visit.</p>
            <p className="m-0 text-[13px]">Lunch and high tea · Min 4 guests</p>
            <p className="mt-auto pt-3 font-display text-3xl">₹1,000 <span className="font-sans text-[13px]">per person</span></p>
          </div>
        </div>
        <p className="mt-7 text-[15px]">Pre-bookings only. Zipline, storytelling circles (groups of 10 or more) and, for day visitors, guided yoga and meditation can be added, with prices on request. 5% GST extra on all tariffs.</p>
        <Link href="/booking" className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-forest px-6 text-sm font-medium text-cream no-underline sm:w-auto">Book an experience</Link>
      </section>

      <section id="experiences" className="scroll-mt-20 bg-sand">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-26">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-bark">Experiences</p>
          <h2 className="m-0 max-w-3xl font-display text-4xl font-medium leading-[1.08] md:text-5xl">Slow days, with a little adventure</h2>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-4 md:gap-7">
            <div><img src={landsEndImage("kayak")} alt="Kayaking on the lake" className="aspect-[4/3] w-full rounded-md object-cover" /><h3 className="mt-3 mb-1 font-display text-xl font-medium sm:text-2xl">Kayaking</h3><p className="m-0 text-sm">Paddle out on the 60-acre lake, with a guide close by.</p></div>
            <div><img src={landsEndImage("zipline")} alt="A guest on the zipline above the trees" className="aspect-[4/3] w-full rounded-md object-cover" /><h3 className="mt-3 mb-1 font-display text-xl font-medium sm:text-2xl">Zipline</h3><p className="m-0 text-sm">A ride through the canopy, harnessed and supervised.</p></div>
            <div><img src={landsEndImage("archery")} alt="A guest drawing a bow at the archery range" className="aspect-[4/3] w-full rounded-md object-cover" /><h3 className="mt-3 mb-1 font-display text-xl font-medium sm:text-2xl">Archery</h3><p className="m-0 text-sm">Learn to stand, breathe and release on an open meadow.</p></div>
            <div><img src={landsEndImage("target")} alt="An instructor guiding a guest at target shooting" className="aspect-[4/3] w-full rounded-md object-cover" /><h3 className="mt-3 mb-1 font-display text-xl font-medium sm:text-2xl">Target shooting</h3><p className="m-0 text-sm">Air rifles, a trained instructor and a lesson in focus.</p></div>
            <div><img src={landsEndImage("pond")} alt="A pond surrounded by forest plants" className="aspect-[4/3] w-full rounded-md object-cover" /><h3 className="mt-3 mb-1 font-display text-xl font-medium sm:text-2xl">Forest walk</h3><p className="m-0 text-sm">Every morning, after a little silence.</p></div>
            <div><img src={landsEndImage("yoga")} alt="Guests doing yoga on mats on the lawn at sunrise" className="aspect-[4/3] w-full rounded-md object-cover" /><h3 className="mt-3 mb-1 font-display text-xl font-medium sm:text-2xl">Yoga and meditation</h3><p className="m-0 text-sm">Morning practice on the lawn as the forest wakes up.</p></div>
            <div><img src={landsEndImage("farm")} alt="Green crops on the organic farm at the forest edge" className="aspect-[4/3] w-full rounded-md object-cover" /><h3 className="mt-3 mb-1 font-display text-xl font-medium sm:text-2xl">Organic farm</h3><p className="m-0 text-sm">See where your lunch comes from, and lend a hand.</p></div>
            <div><img src={landsEndImage("telescope")} alt="A telescope pointed at the evening sky" className="aspect-[4/3] w-full rounded-md object-cover" /><h3 className="mt-3 mb-1 font-display text-xl font-medium sm:text-2xl">Stargazing and bonfires</h3><p className="m-0 text-sm">Dark skies, a telescope, and stories around the fire.</p></div>
          </div>
        </div>
      </section>

      <section id="stay" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:px-8 md:py-26">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-bark">Where you stay</p>
        <h2 className="m-0 max-w-3xl font-display text-4xl font-medium leading-[1.08] md:text-5xl">Four ways to rest in the forest</h2>
        <p className="mt-5 max-w-2xl">All built from local wood, bamboo and stone, and all air-conditioned. Choose a meal plan with your room: breakfast only, breakfast and one meal, or all meals.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex overflow-hidden rounded-lg bg-forest text-cream sm:flex-col"><img src={landsEndImage("rvyom")} alt="Vyom room" className="w-32 shrink-0 object-cover sm:aspect-[4/3] sm:w-full" /><div className="flex grow flex-col gap-1.5 p-4 sm:p-6"><p className="m-0 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">AC tower room</p><h3 className="m-0 font-display text-3xl font-medium leading-none sm:text-4xl">Vyom</h3><p className="m-0 text-sm">The one with the view. Sleeps two.</p><p className="mt-auto pt-2 text-sm"><strong>₹5,200 to ₹6,800</strong> per room per night</p></div></div>
          <div className="flex overflow-hidden rounded-lg bg-forest text-cream sm:flex-col"><img src={landsEndImage("raranya")} alt="Aranya room" className="w-32 shrink-0 object-cover sm:aspect-[4/3] sm:w-full" /><div className="flex grow flex-col gap-1.5 p-4 sm:p-6"><p className="m-0 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">AC double room, forest-themed</p><h3 className="m-0 font-display text-3xl font-medium leading-none sm:text-4xl">Aranya</h3><p className="m-0 text-sm">Sleeps two. Each room is named for a tree of Sumiran.</p><p className="mt-auto pt-2 text-sm"><strong>₹4,200 to ₹5,800</strong> per room per night</p></div></div>
          <div className="flex overflow-hidden rounded-lg bg-forest text-cream sm:flex-col"><img src={landsEndImage("rnikunj")} alt="Nikunj room" className="w-32 shrink-0 object-cover sm:aspect-[4/3] sm:w-full" /><div className="flex grow flex-col gap-1.5 p-4 sm:p-6"><p className="m-0 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">AC double room, flower-themed</p><h3 className="m-0 font-display text-3xl font-medium leading-none sm:text-4xl">Nikunj</h3><p className="m-0 text-sm">Sleeps two, simple and warm.</p><p className="mt-auto pt-2 text-sm"><strong>₹3,200 to ₹4,800</strong> per room per night</p></div></div>
          <div className="flex overflow-hidden rounded-lg bg-forest text-cream sm:flex-col"><img src={landsEndImage("rsangat")} alt="Sangat dormitory" className="w-32 shrink-0 object-cover sm:aspect-[4/3] sm:w-full" /><div className="flex grow flex-col gap-1.5 p-4 sm:p-6"><p className="m-0 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">Shared AC dormitory</p><h3 className="m-0 font-display text-3xl font-medium leading-none sm:text-4xl">Sangat</h3><p className="m-0 text-sm">For friends and groups who like company.</p><p className="mt-auto pt-2 text-sm"><strong>₹1,200 to ₹2,000</strong> per person per night</p></div></div>
        </div>
        <p className="mt-6 text-[15px]">Extra person in a double room: ₹1,800 in Nikunj and ₹2,000 in Aranya or Vyom, per night with all meals. Discounted tariffs for longer stays on request. 5% GST extra.</p>
      </section>

      <section id="schools" className="scroll-mt-20 bg-bark text-cream">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 md:gap-14 md:py-26">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-gold">EDUNIC · For schools</p>
            <h2 className="m-0 font-display text-4xl font-medium leading-[1.08] md:text-5xl">The forest as a classroom</h2>
            <p className="mt-6">EDUNIC is our nature and adventure learning programme for students of Class 4 and above, aligned with NEP 2020 and its Bagless Days. No activity is done for its own sake. Even a zipline ride is a lesson in how it works and why it matters.</p>
            <img src={landsEndImage("school")} alt="A group of students learning about plants beside a flower bed" className="mt-8 aspect-[4/3] w-full rounded-lg object-cover" />
          </div>
          <div className="flex flex-col gap-3.5">
            <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-gold">Young Explorers: A Forest Excursion</p>
            <div className="flex justify-between gap-4 border-b border-cream/25 pb-3.5"><span>Bagless Half-Day</span><span className="text-[15px]">₹800</span></div>
            <div className="flex justify-between gap-4 border-b border-cream/25 pb-3.5"><span>Full Day, 8 hours</span><span className="text-[15px]">₹1,200</span></div>
            <p className="mt-5 mb-0 text-xs font-semibold uppercase tracking-[0.14em] text-gold">EDUNIC immersions</p>
            <div className="flex justify-between gap-4 border-b border-cream/25 pb-3.5"><span>Night Wonder</span><span className="text-[15px]">₹3,300</span></div>
            <div className="flex justify-between gap-4 border-b border-cream/25 pb-3.5"><span>The Dip</span><span className="text-[15px]">₹6,000</span></div>
            <div className="flex justify-between gap-4 border-b border-cream/25 pb-3.5"><span>Deep Immersion</span><span className="text-right text-[15px]">₹15,000 to ₹20,000</span></div>
            <p className="mt-2 mb-0 text-[15px]">Per student. Minimum group of 25. We are happy to arrange a familiarisation visit for teachers before you book.</p>
            <a href="https://wa.me/918871317382?text=EDUNIC%20school%20visit" className="mt-3 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-gold px-6 text-sm font-semibold text-forest no-underline sm:w-auto sm:self-start">Plan a school visit</a>
          </div>
        </div>
      </section>

      <section id="food" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 md:gap-14 md:py-26">
        <img src={landsEndImage("bonfire")} alt="Dinner around a fire pit outside the cottages" className="aspect-[4/3] w-full rounded-lg object-cover" />
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-bark">The kitchen</p>
          <h2 className="m-0 font-display text-4xl font-medium leading-[1.08] md:text-5xl">Simple food, grown close by</h2>
          <p className="mt-6 mb-5">Our kitchen is pure vegetarian, with no eggs. Much of what we cook comes from the organic farm next door, prepared the way home food is meant to be. Meals are served at fixed times so the kitchen can cook fresh for everyone.</p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
            <div><strong>Breakfast</strong><br />8:30 to 10 AM</div>
            <div><strong>Lunch</strong><br />1 to 2:30 PM</div>
            <div><strong>Evening tea</strong><br />4:30 to 5:30 PM</div>
            <div><strong>Dinner</strong><br />7:30 to 9 PM</div>
          </div>
        </div>
      </section>

      <section id="good-to-know" className="bg-sand">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-bark">Before you come</p>
          <h2 className="m-0 max-w-3xl font-display text-4xl font-medium leading-[1.08] md:text-5xl">A forest, not a city hotel</h2>
          <div className="mt-9 grid gap-7 text-base sm:grid-cols-2 lg:grid-cols-4">
            <div><h3 className="mt-0 mb-1.5 font-display text-2xl font-semibold">A silent space</h3><p className="m-0">Please speak softly, so every guest can hear the forest.</p></div>
            <div><h3 className="mt-0 mb-1.5 font-display text-2xl font-semibold">Power and network</h3><p className="m-0">Power cuts happen and the generator runs at key hours. Airtel and Jio work in parts of the property.</p></div>
            <div><h3 className="mt-0 mb-1.5 font-display text-2xl font-semibold">Water with care</h3><p className="m-0">Water here is precious. We ask everyone to use it thoughtfully.</p></div>
            <div><h3 className="mt-0 mb-1.5 font-display text-2xl font-semibold">On the premises</h3><p className="m-0">Non-vegetarian food and alcohol are not permitted anywhere on the property.</p></div>
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 bg-forest text-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 pt-16 pb-12 sm:px-8 md:grid-cols-2 md:gap-14 md:pt-26 md:pb-18">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-gold">Find us</p>
            <h2 className="m-0 font-display text-4xl font-medium leading-[1.08] md:text-5xl">About an hour from Bhopal</h2>
            <p className="mt-6">Land&apos;s End, The Last Resort<br />Sumiran Ecological Foundation, Sagoni<br />Bilkisganj, Madhya Pradesh 466115</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="https://wa.me/918871317382" className="inline-flex min-h-12 items-center justify-center rounded-full bg-gold px-6 text-sm font-semibold text-forest no-underline">WhatsApp us</a>
              <a href="https://www.google.com/maps/search/?api=1&query=Sumiran+Ecological+Foundation+Sagoni+Bilkisganj" className="inline-flex min-h-12 items-center justify-center rounded-full border border-cream px-6 text-sm font-medium text-cream no-underline">Get directions</a>
            </div>
          </div>
          <div className="flex flex-col gap-5 text-[15px]">
            <div><p className="mt-0 mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-gold">Call</p><a href="tel:+918871317382" className="text-cream">+91 88713 17382</a><br /><a href="tel:+918109669604" className="text-cream">+91 81096 69604</a></div>
            <div><p className="mt-0 mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-gold">Email</p><a href="mailto:landsend.sumiran@gmail.com" className="break-all text-cream">landsend.sumiran@gmail.com</a></div>
            <div><p className="mt-0 mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-gold">Follow</p><a href="https://www.instagram.com/" className="text-cream">Instagram</a> · <a href="https://www.facebook.com/" className="text-cream">Facebook</a></div>
          </div>
        </div>
        <div className="mx-auto flex max-w-6xl flex-col gap-3 border-t border-cream/20 px-5 pt-6 pb-8 text-[13px] sm:flex-row sm:justify-between sm:px-8">
          <span>© 2026 Land&apos;s End, The Last Resort · Operated by Leaderverse Darshanam Private Limited</span>
          <span>
            <Link href="/terms-and-conditions" className="text-cream">Terms</Link>
            {" · "}
            <Link href="/privacy-policy" className="text-cream">Privacy</Link>
            {" · "}
            <Link href="/about/work-with-us" className="text-cream">Work with us</Link>
          </span>
        </div>
      </section>
    </div>
  );
}
