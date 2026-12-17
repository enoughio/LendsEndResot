"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { leSiteClassName } from "@/components/landing/lands-end-fonts";
import {
  CALL,
  CALL_TEL,
  addDays,
  compute,
  initialBookingState,
  landsEndImage,
  pickExp,
  pickVisit,
  stepGuests,
  stepRoom,
  todayIso,
  type BookingModel,
  type BookingState,
} from "@/components/booking/experience-data";

const CARD =
  "flex w-full cursor-pointer overflow-hidden rounded-lg border-2 border-forest/20 bg-paper p-0 text-left text-forest transition-colors hover:border-forest/50 aria-pressed:border-forest aria-pressed:bg-highlight disabled:cursor-not-allowed disabled:hover:border-forest/20";
const META = "text-xs text-ink-soft";
const PILL = "shrink-0 rounded-full bg-forest px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-cream";
const BTN =
  "inline-flex min-h-12 w-full items-center justify-center rounded-full px-4 text-center text-sm font-semibold leading-tight no-underline";
const STEP =
  "inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-forest text-xl text-cream disabled:cursor-not-allowed disabled:bg-forest/30";
const EXP_IMAGE_SIZES = "(min-width: 1280px) 250px, (min-width: 640px) 45vw, 96px";
const ROOM_IMAGE_SIZES = "(min-width: 1280px) 200px, (min-width: 640px) 45vw, 112px";

function CoverImage({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  return <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />;
}

function BookingAction({ model }: { model: BookingModel }) {
  if (model.canSend) {
    return (
      <a className={`${BTN} bg-gold text-forest`} href={model.waHref} target="_blank" rel="noopener">
        Send booking request
      </a>
    );
  }
  return (
    <button type="button" className={`${BTN} cursor-not-allowed bg-cream/15 text-cream`} disabled>
      {model.missingText}
    </button>
  );
}

export default function ExperienceBooking() {
  const [state, setState] = useState<BookingState>(initialBookingState);
  const model = useMemo(() => compute(state), [state]);
  const minDate = useMemo(() => todayIso(0), []);
  const checkoutMin = state.date ? addDays(state.date, 1) : todayIso(1);

  const patch = (next: Partial<BookingState> | ((current: BookingState) => Partial<BookingState>)) => {
    setState((current) => ({ ...current, ...(typeof next === "function" ? next(current) : next) }));
  };

  return (
    <div className={`${leSiteClassName} pb-32 lg:pb-0`}>
      <section className="bg-bark text-cream">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold">Book an experience</p>
          <h1 className="m-0 max-w-3xl font-display text-4xl font-medium leading-[1.05] sm:text-5xl md:text-6xl">
            Choose what you want to do. Then choose how long to stay.
          </h1>
          <p className="mt-4 mb-0 max-w-xl text-[15px] sm:text-base">
            Pick your experiences first. Then come for half a day or a full day, or stay the night in one of our forest rooms.
          </p>
        </div>
      </section>

      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-8 sm:px-8 md:py-14 lg:flex-row lg:items-start">
        <main className="flex min-w-0 flex-1 flex-col gap-12 md:gap-14">
          <section aria-labelledby="s0" className="rounded-xl border-2 border-forest bg-paper p-5 sm:p-7">
            <p className="mt-0 mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-rust">Before you book</p>
            <h2 id="s0" className="m-0 font-display text-3xl font-medium leading-tight sm:text-4xl">
              Looking after this place together
            </h2>
            <p className="mt-3 mb-6 text-[15px] sm:text-base">
              Land&apos;s End is less a hotel and more a home in the forest, shared by everyone who stays here. Like any home, it feels best when we all look after it a little. Here is how we do that together.
            </p>
            <ol className="m-0 grid list-decimal gap-x-9 gap-y-3.5 pl-5 text-[15px] leading-relaxed marker:font-display marker:font-semibold marker:text-amber md:grid-cols-2">
              <li><strong>Soft voices.</strong> The forest is the main event here. Speaking gently lets everyone, the birds included, be heard.</li>
              <li><strong>A vegetarian home.</strong> Our kitchen cooks vegetarian food without eggs. We keep non-vegetarian food and alcohol off the property, and we ask our guests to do the same.</li>
              <li><strong>Meals together, on time.</strong> Breakfast 8:30 to 10 AM, lunch 1 to 2:30 PM, evening tea 4:30 to 5:30 PM, dinner 7:30 to 9 PM. We cook fresh from a set menu for everyone, and the kitchen closes at 9 PM.</li>
              <li><strong>Power, the forest way.</strong> Power cuts happen often here. The generator runs at the hours that matter most, so a torch and a little patience go a long way.</li>
              <li><strong>A gentle break from the phone.</strong> Airtel and Jio work in some corners of the property. Many of our guests find this a welcome change.</li>
              <li><strong>Every drop counts.</strong> Water is precious in the forest. Using it with care keeps enough for everyone.</li>
              <li><strong>Leave only footprints.</strong> We keep the forest free of smoke, loud music and litter, and let its flowers, fruits and leaves stay where they grow.</li>
              <li><strong>Plan ahead with us.</strong> We take pre-bookings only, and weekend bookings close at 5 PM on Friday. Overnight guests check in at 12 PM and check out at 11 AM.</li>
            </ol>
            <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-lg bg-linen p-4 text-[15px] font-semibold">
              <input
                type="checkbox"
                className="mt-0.5 size-6 shrink-0 accent-forest"
                checked={state.agreed}
                onChange={(event) => {
                  const checked = event.target.checked;
                  setState((current) =>
                    checked
                      ? { ...current, agreed: true }
                      : { ...current, agreed: false, exp: [], visit: null, qty: {} }
                  );
                  if (checked) {
                    document.getElementById("sec1")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }}
              />
              <span>I have read these and will do my part to keep Land&apos;s End peaceful for everyone.</span>
            </label>
          </section>

          <section
            id="sec1"
            aria-labelledby="s1"
            className={`scroll-mt-20 transition-opacity ${state.agreed ? "" : "opacity-50"}`}
          >
            <div className="mb-5 flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
              <span className="font-display text-4xl leading-none text-amber">1</span>
              <h2 id="s1" className="m-0 font-display text-3xl font-medium">Choose your experiences</h2>
              <span className="text-[13px]">Pick one or more</span>
            </div>
            <p hidden={state.agreed} className="-mt-2 mb-4 text-[15px]">
              Please read the note above and tick the box to continue.
            </p>
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
              {model.exps.map((experience) => (
                <button
                  key={experience.id}
                  type="button"
                  className={`${CARD} flex-row sm:flex-col`}
                  disabled={experience.disabled}
                  aria-pressed={experience.selected}
                  onClick={() => patch((current) => pickExp(current, experience.id))}
                >
                  <span className="relative w-24 shrink-0 overflow-hidden sm:aspect-[16/10] sm:w-full">
                    <CoverImage src={landsEndImage(experience.img)} alt="" sizes={EXP_IMAGE_SIZES} />
                  </span>
                  <span className="flex min-w-0 flex-col gap-1.5 p-3.5 sm:p-4 sm:pb-5">
                    <span className="flex items-start justify-between gap-2">
                      <span className="font-display text-xl font-semibold leading-tight sm:text-[23px]">{experience.name}</span>
                      {experience.selected ? <span className={PILL}>Added</span> : null}
                    </span>
                    <span className="text-sm sm:text-[15px]">{experience.blurb}</span>
                    {experience.incLabel ? <span className={META}>{experience.incLabel}</span> : null}
                    {experience.addLabel ? <span className={META}>{experience.addLabel}</span> : null}
                    {experience.tag ? (
                      <span className="self-start rounded bg-wheat px-2 py-1 text-xs font-semibold">{experience.tag}</span>
                    ) : null}
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section
            id="sec2"
            aria-labelledby="s2"
            className={`scroll-mt-20 transition-opacity ${state.exp.length ? "" : "opacity-50"}`}
          >
            <div className="mb-5 flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
              <span className="font-display text-4xl leading-none text-amber">2</span>
              <h2 id="s2" className="m-0 font-display text-3xl font-medium">How long would you like to stay?</h2>
            </div>
            <p hidden={state.exp.length > 0 || !state.agreed} className="-mt-2 mb-4 text-[15px]">
              Choose one or more experiences above to see what is available.
            </p>
            <div className="grid gap-3 sm:gap-4 md:grid-cols-3">
              {model.visits.map((visit) => (
                <button
                  key={visit.id}
                  type="button"
                  className={`${CARD} flex-col gap-1.5 p-5 disabled:opacity-50`}
                  disabled={visit.disabled}
                  aria-pressed={visit.selected}
                  onClick={() => patch((current) => pickVisit(current, visit.id))}
                >
                  <span className="font-display text-[26px] font-semibold leading-tight">{visit.name}</span>
                  <span className="text-xs">{visit.when}</span>
                  <span className="text-sm sm:text-[15px]">{visit.includes}</span>
                  <span className="mt-1.5 text-[15px] font-semibold">{visit.priceLabel}</span>
                  {visit.groupNote ? <span className="text-xs">{visit.groupNote}</span> : null}
                  {visit.note ? <span className={META}>{visit.note}</span> : null}
                </button>
              ))}
            </div>
          </section>

          <section
            id="sec3"
            aria-labelledby="s3"
            className={`scroll-mt-20 transition-opacity ${model.overnight ? "" : "opacity-50"}`}
          >
            <div className="mb-5 flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
              <span className="font-display text-4xl leading-none text-amber">3</span>
              <h2 id="s3" className="m-0 font-display text-3xl font-medium">Choose your rooms</h2>
              <span className="text-[13px]">Overnight stays only. Book as many rooms as you need.</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
              {model.rooms.map((room) => (
                <div
                  key={room.id}
                  className={`flex overflow-hidden rounded-lg border-2 flex-row sm:flex-col ${room.selected ? "border-forest bg-highlight" : "border-forest/20 bg-paper"}`}
                >
                  <span className="relative w-28 shrink-0 overflow-hidden sm:aspect-[4/3] sm:w-full">
                    <CoverImage src={landsEndImage(room.img)} alt={`${room.name} room`} sizes={ROOM_IMAGE_SIZES} />
                  </span>
                  <span className="flex min-w-0 grow flex-col gap-1.5 p-3.5 sm:p-4">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft">{room.kind}</span>
                    <span className="font-display text-[26px] font-semibold leading-none">{room.name}</span>
                    <span className="text-sm sm:text-[15px]">{room.blurb}</span>
                    <span className="mt-1 text-sm font-semibold sm:text-[15px]">{room.priceLabel}</span>
                    <span className={META}>{room.sub}</span>
                    <span className="mt-auto flex items-center gap-3 pt-3" role="group" aria-label={`${room.name} ${room.unit}`}>
                      <button
                        type="button"
                        className={STEP}
                        aria-label={`One fewer ${room.name}`}
                        disabled={!room.canRemove}
                        onClick={() => patch((current) => stepRoom(current, room.id, -1))}
                      >
                        −
                      </button>
                      <span className="min-w-14 text-center">
                        <span className="block font-display text-2xl leading-none">{room.qty}</span>
                        <span className="text-[11px]">{room.unit}</span>
                      </span>
                      <button
                        type="button"
                        className={STEP}
                        aria-label={`One more ${room.name}`}
                        disabled={!room.canAdd}
                        onClick={() => patch((current) => stepRoom(current, room.id, 1))}
                      >
                        +
                      </button>
                    </span>
                    <span className="text-[11px] text-ink-soft">{room.maxNote}</span>
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-stretch">
              <p className="m-0 flex-1 rounded-lg bg-linen p-4 text-[15px]">
                <strong>Every stay includes all meals:</strong> breakfast, lunch, evening tea and dinner, whether you take them or not. Each private room sleeps two, with room for one extra person.
              </p>
              <p className="m-0 rounded-lg border border-forest/25 p-4 text-[15px] sm:max-w-64">
                Need more rooms than shown, or the whole property? Call <a href={CALL_TEL} className="font-semibold text-forest">{CALL}</a>.
              </p>
            </div>
          </section>

          <section
            id="sec4"
            aria-labelledby="s4"
            className={`scroll-mt-20 transition-opacity ${model.ready ? "" : "opacity-50"}`}
          >
            <div className="mb-5 flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
              <span className="font-display text-4xl leading-none text-amber">{model.overnight ? "4" : "3"}</span>
              <h2 id="s4" className="m-0 font-display text-3xl font-medium">Your details</h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-[13px] font-medium">
                <span>{model.overnight ? "Check-in date" : "Date of visit"}</span>
                <input
                  type="date"
                  min={minDate}
                  value={state.date}
                  onChange={(event) => {
                    const date = event.target.value;
                    patch((current) => {
                      const next: Partial<BookingState> = { date };
                      if (date && (!current.checkout || current.checkout <= date)) {
                        next.checkout = addDays(date, 1);
                      }
                      return next;
                    });
                  }}
                  className="min-h-12 w-full rounded-md border border-forest/35 bg-paper px-3.5 text-base text-forest"
                />
              </label>
              <label hidden={!model.overnight} className="flex flex-col gap-1.5 text-[13px] font-medium">
                <span>
                  Check-out date {model.nightsLabel ? <span className="font-semibold text-amber">· {model.nightsLabel}</span> : null}
                </span>
                <input
                  type="date"
                  min={checkoutMin}
                  value={state.checkout}
                  onChange={(event) => patch({ checkout: event.target.value })}
                  className="min-h-12 w-full rounded-md border border-forest/35 bg-paper px-3.5 text-base text-forest"
                />
              </label>
              <div className="flex flex-col gap-1.5 text-[13px] font-medium">
                <span id="glbl">Number of guests</span>
                <div role="group" aria-labelledby="glbl" className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Fewer guests"
                    className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full bg-forest text-2xl text-cream"
                    onClick={() => patch((current) => stepGuests(current, -1))}
                  >
                    −
                  </button>
                  <span className="min-w-10 text-center font-display text-3xl">{state.guests}</span>
                  <button
                    type="button"
                    aria-label="More guests"
                    className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full bg-forest text-2xl text-cream"
                    onClick={() => patch((current) => stepGuests(current, 1))}
                  >
                    +
                  </button>
                </div>
              </div>
              <label className="flex flex-col gap-1.5 text-[13px] font-medium">
                Your name
                <input
                  type="text"
                  autoComplete="name"
                  value={state.name}
                  onChange={(event) => patch({ name: event.target.value })}
                  className="min-h-12 w-full rounded-md border border-forest/35 bg-paper px-3.5 text-base text-forest"
                />
              </label>
              <label className="flex flex-col gap-1.5 text-[13px] font-medium">
                Phone (WhatsApp)
                <input
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  value={state.phone}
                  onChange={(event) => patch({ phone: event.target.value })}
                  className="min-h-12 w-full rounded-md border border-forest/35 bg-paper px-3.5 text-base text-forest"
                />
              </label>
            </div>
            <label className="mt-5 flex flex-col gap-1.5 text-[13px] font-medium">
              Anything we should know (optional)
              <textarea
                rows={3}
                value={state.note}
                onChange={(event) => patch({ note: event.target.value })}
                className="w-full rounded-md border border-forest/35 bg-paper p-3.5 text-base text-forest"
              />
            </label>
            <p className="mt-3.5 mb-0 text-[13px]">{model.dateHint}</p>
          </section>
        </main>

        <aside
          id="summary"
          aria-label="Booking summary"
          className="flex scroll-mt-20 flex-col gap-4 rounded-xl bg-forest p-6 text-cream sm:p-7 lg:sticky lg:top-24 lg:w-80 lg:shrink-0"
        >
          <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-gold">Your booking</p>
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">Experiences</div>
            <div className="font-display text-xl">{model.sumExp}</div>
          </div>
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">Visit</div>
            <div className="font-display text-xl">{model.sumVisit}</div>
          </div>
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">{model.overnight ? "Dates" : "Date"}</div>
            <div className="font-display text-xl">{model.sumDates}</div>
          </div>
          <div hidden={!model.overnight}>
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">Rooms</div>
            <div className="font-display text-xl">{model.sumRoom}</div>
          </div>
          <div hidden={!model.overnight}>
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">Nights</div>
            <div className="font-display text-xl">{model.sumNights}</div>
          </div>
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">Guests</div>
            <div className="font-display text-xl">{state.guests}</div>
          </div>
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">Our shared promise</div>
            <div className="font-display text-xl">{model.sumRules}</div>
          </div>
          <div className="border-t border-cream/25 pt-4">
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">Estimate</div>
            <div className="font-display text-3xl leading-tight">{model.estimate}</div>
            <div className="mt-1.5 text-xs">{model.breakdown}</div>
            <div className="mt-0.5 text-xs">{model.gst}</div>
          </div>
          <ul className="m-0 list-disc pl-4.5 text-xs leading-normal text-wheat">
            {model.warnings.map((warning) => (
              <li key={warning}>{warning}</li>
            ))}
          </ul>
          <div className="hidden lg:flex lg:flex-col">
            <BookingAction model={model} />
          </div>
          <p className="m-0 text-sm">Your request opens in WhatsApp. We confirm availability and the final amount before you pay.</p>
        </aside>
      </div>

      <footer className="bg-forest text-cream">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 text-[13px] sm:flex-row sm:justify-between sm:px-8">
          <span>Pre-bookings only. 5% GST extra on all tariffs.</span>
          <span>
            <a href={CALL_TEL} className="text-cream">{CALL}</a>
            {" · "}
            <a href="mailto:landsend.sumiran@gmail.com" className="text-cream">landsend.sumiran@gmail.com</a>
          </span>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-cream/15 bg-forest px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-cream shadow-[0_-8px_24px_rgba(0,0,0,0.18)] lg:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-3">
          <a href="#summary" className="flex min-w-0 flex-1 flex-col text-cream no-underline">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">Estimate · see details</span>
            <span className="truncate font-display text-2xl leading-tight">{model.estimate}</span>
          </a>
          <div className="flex w-[52%] shrink-0 flex-col">
            <BookingAction model={model} />
          </div>
        </div>
      </div>
    </div>
  );
}
