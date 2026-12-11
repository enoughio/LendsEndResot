export type VisitId = "half" | "full" | "overnight";

export type ExperienceDef = {
  id: string;
  name: string;
  img: string;
  blurb: string;
  inc: VisitId[];
  addon: VisitId[];
  tag?: string;
  minGroup?: number;
};

export type VisitDef = {
  id: VisitId;
  name: string;
  when: string;
  price: number | null;
  min: number;
  includes: string;
};

export type RoomDef = {
  id: string;
  name: string;
  kind: string;
  img: string;
  blurb: string;
  perPerson?: boolean;
  prices: [number, number, number];
  extra?: number;
  max: number | null;
};

export type BookingState = {
  agreed: boolean;
  exp: string[];
  visit: VisitId | null;
  room: string | null;
  plan: number;
  nights: number;
  guests: number;
  date: string;
  name: string;
  phone: string;
  note: string;
};

export type ExperienceCard = {
  id: string;
  name: string;
  img: string;
  blurb: string;
  tag: string;
  selected: boolean;
  disabled: boolean;
  incLabel: string;
  addLabel: string;
};

export type VisitCard = {
  id: VisitId;
  name: string;
  when: string;
  includes: string;
  priceLabel: string;
  selected: boolean;
  disabled: boolean;
  note: string;
};

export type RoomCard = {
  id: string;
  name: string;
  kind: string;
  img: string;
  blurb: string;
  priceLabel: string;
  sub: string;
  selected: boolean;
  disabled: boolean;
};

export type PlanCard = {
  idx: number;
  name: string;
  price: string;
  selected: boolean;
  disabled: boolean;
};

export type BookingModel = {
  exps: ExperienceCard[];
  visits: VisitCard[];
  rooms: RoomCard[];
  plans: PlanCard[];
  overnight: boolean;
  isDay: boolean;
  ready: boolean;
  minGuests: number;
  estimate: string;
  breakdown: string;
  gst: string;
  warnings: string[];
  sumExp: string;
  sumVisit: string;
  sumRoom: string;
  sumRules: string;
  canSend: boolean;
  callNeeded: boolean;
  callHref: string;
  callLabel: string;
  missingText: string;
  waHref: string;
  dateHint: string;
};

export const WHATSAPP = "918871317382";
export const VNAMES: Record<VisitId, string> = {
  half: "Half Day",
  full: "Full Day",
  overnight: "Overnight",
};
export const ALLV: VisitId[] = ["half", "full", "overnight"];
export const CALL = "+91 88713 17382";
export const CALL_TEL = "tel:+918871317382";

export const EXPS: ExperienceDef[] = [
  { id: "walk", name: "Guided Forest Immersion Walk", img: "stone", blurb: "With our naturalist, attuned to the season, ending at the water\u2019s edge.", inc: ["half", "full", "overnight"], addon: [] },
  { id: "kayak", name: "Kayaking", img: "kayak", blurb: "On the 60-acre lake, with our team close by.", inc: ["full", "overnight"], addon: [] },
  { id: "archery", name: "Archery, Air-Rifle Shooting and Sports", img: "archery", blurb: "Supervised and open to all ages. Air rifles on the range only.", inc: ["half", "full", "overnight"], addon: [] },
  { id: "farm", name: "Farm and Gaushala", img: "farm", blurb: "The kitchen garden, the orchards and the cows. The gaushala is part of full-day and overnight visits.", inc: ["half", "full", "overnight"], addon: [] },
  { id: "lake", name: "Lake and Water Bodies", img: "pond", blurb: "The lake and Sumiran\u2019s quiet forest streams.", inc: ["full", "overnight"], addon: [] },
  { id: "yoga", name: "Yoga and Meditation", img: "yoga", blurb: "Guided, gentle, in the open air. Part of every stay, and an add-on for day visitors.", inc: ["overnight"], addon: ["half", "full"] },
  { id: "night", name: "Bonfire, Night Walk and Stargazing", img: "telescope", blurb: "Dinner by the fire, the forest after dark, then the sky through a telescope.", inc: ["overnight"], addon: [], tag: "Geminid meteor shower: 13 to 14 December" },
  { id: "story", name: "Storytelling Circle", img: "bonfire", blurb: "Quiet voices and slow listening around the fire. For groups of 10 or more.", inc: [], addon: ["half", "full", "overnight"], minGroup: 10 },
  { id: "zip", name: "Zipline", img: "zipline", blurb: "Across the forest canopy, harnessed and supervised.", inc: [], addon: ["half", "full", "overnight"] },
];

export const VISITS: VisitDef[] = [
  { id: "half", name: "Half Day", when: "12:30 PM to 5 PM", price: 1000, min: 4, includes: "Forest walk, archery, air-rifle shooting, sports and farm visit. Lunch and high tea." },
  { id: "full", name: "Full Day", when: "8:30 AM to 5 PM", price: 1500, min: 4, includes: "Forest walk, kayaking, archery, shooting, sports, farm, lake and gaushala visits. Breakfast, lunch and high tea." },
  { id: "overnight", name: "Overnight Stay", when: "Check in 12 PM, check out 11 AM", price: null, min: 1, includes: "Every experience except the zipline and storytelling, plus meals as per your plan." },
];

export const PLANS = ["Breakfast only", "Breakfast and one meal", "All meals"];

export const ROOMS: RoomDef[] = [
  { id: "sangat", name: "Sangat", kind: "Shared AC dormitory", img: "rsangat", blurb: "Dormitory rooms for friends and groups, each themed on a flock of birds.", perPerson: true, prices: [1200, 1600, 2000], max: null },
  { id: "nikunj", name: "Nikunj", kind: "AC double room, flower-themed", img: "rnikunj", blurb: "Sleeps two. Built from local wood, bamboo and stone.", prices: [3200, 4000, 4800], extra: 1800, max: 2 },
  { id: "aranya", name: "Aranya", kind: "AC double room, forest-themed", img: "raranya", blurb: "Sleeps two. Each room is named for a tree: Saal, Mahua, Saja, Sagaun and Palash.", prices: [4200, 5000, 5800], extra: 2000, max: 5 },
  { id: "vyom", name: "Vyom", kind: "AC tower room, the one with the view", img: "rvyom", blurb: "Sleeps two, high above the forest.", prices: [5200, 6000, 6800], extra: 2000, max: 1 },
];

export const initialBookingState: BookingState = {
  agreed: false,
  exp: [],
  visit: null,
  room: null,
  plan: 2,
  nights: 1,
  guests: 2,
  date: "",
  name: "",
  phone: "",
  note: "",
};

export function landsEndImage(key: string) {
  return `/lands-end/${key}.jpg`;
}

export function inr(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}

export function listJoin(items: string[]) {
  if (items.length < 2) return items.join("");
  return items.slice(0, -1).join(", ") + " and " + items[items.length - 1];
}

function fits(experience: ExperienceDef, visitId: VisitId) {
  return experience.inc.includes(visitId) || experience.addon.includes(visitId);
}

export function compute(s: BookingState): BookingModel {
  const chosen = EXPS.filter((e) => s.exp.includes(e.id));
  const visit = VISITS.find((v) => v.id === s.visit) ?? null;
  const room = ROOMS.find((r) => r.id === s.room) ?? null;
  const overnight = s.visit === "overnight";
  const isDay = !!visit && !overnight;
  const addons = visit ? chosen.filter((e) => e.addon.includes(visit.id)) : [];

  const exps: ExperienceCard[] = EXPS.map((e) => ({
    id: e.id,
    name: e.name,
    img: e.img,
    blurb: e.blurb,
    tag: e.tag || "",
    selected: s.exp.includes(e.id),
    disabled: !s.agreed,
    incLabel: e.inc.length ? "Included with: " + e.inc.map((v) => VNAMES[v]).join(", ") : "",
    addLabel: e.addon.length
      ? "Add-on, price on request: " + (e.addon.length === ALLV.length ? "any visit" : e.addon.map((v) => VNAMES[v]).join(", "))
      : "",
  }));

  const visits: VisitCard[] = VISITS.map((v) => {
    const ok = chosen.length > 0 && chosen.every((e) => fits(e, v.id));
    const extras = chosen.filter((e) => e.addon.includes(v.id)).map((e) => e.name);
    const missing = chosen.filter((e) => !fits(e, v.id)).map((e) => e.name);
    return {
      id: v.id,
      name: v.name,
      when: v.when,
      includes: v.includes,
      priceLabel: v.price ? inr(v.price) + " per person · min " + v.min + " guests" : "From ₹1,200 per person per night",
      selected: s.visit === v.id,
      disabled: !ok,
      note: !chosen.length ? "" : !ok ? "Does not include " + listJoin(missing) : extras.length ? "Add-on on request: " + listJoin(extras) : "Includes everything you chose",
    };
  });

  const rooms: RoomCard[] = ROOMS.map((r) => ({
    id: r.id,
    name: r.name,
    kind: r.kind,
    img: r.img,
    blurb: r.blurb,
    priceLabel: r.perPerson
      ? inr(r.prices[0]) + " to " + inr(r.prices[2]) + " per person per night"
      : inr(r.prices[0]) + " to " + inr(r.prices[2]) + " per room per night, for two",
    sub: r.perPerson ? "Depends on your meal plan" : "Extra person " + inr(r.extra ?? 0) + " per night, all meals",
    selected: s.room === r.id,
    disabled: !overnight,
  }));

  const plans: PlanCard[] = PLANS.map((p, idx) => ({
    idx,
    name: p,
    price: room ? inr(room.prices[idx]) + (room.perPerson ? " per person" : " per room") : "",
    selected: s.plan === idx,
    disabled: !overnight,
  }));

  let estimate = "Choose your visit";
  let breakdown = "";
  let exact = false;
  let callNeeded = false;

  if (isDay && visit && visit.price) {
    estimate = inr(visit.price * s.guests);
    exact = true;
    breakdown = s.guests + " guests × " + inr(visit.price);
  } else if (overnight && !room) {
    estimate = "Choose a room";
  } else if (overnight && room) {
    const n = s.nights;
    const p = room.prices[s.plan];
    const planName = PLANS[s.plan].toLowerCase();
    if (room.perPerson) {
      estimate = inr(p * s.guests * n);
      exact = true;
      breakdown = s.guests + " guests × " + n + (n > 1 ? " nights" : " night") + " × " + inr(p) + ", " + planName;
    } else {
      const roomCount = Math.max(1, Math.floor(s.guests / 2));
      const extra = Math.max(0, s.guests - roomCount * 2);
      if (roomCount > 1) {
        callNeeded = true;
        estimate = "Please call us";
        breakdown = s.guests + " guests need more than one " + room.name + " room. For bookings of more than one room, please call " + CALL + ".";
      } else {
        estimate = inr((roomCount * p + extra * (room.extra ?? 0)) * n);
        exact = true;
        breakdown = roomCount + (roomCount > 1 ? " rooms" : " room") + (extra ? " + " + extra + " extra person" : "") + " × " + n + (n > 1 ? " nights" : " night") + ", " + planName;
      }
    }
  }

  const minGuests = visit ? visit.min : 1;
  const warnings: string[] = [];
  if (isDay) warnings.push("Day visits are for groups of 4 or more.");
  if (addons.length) {
    warnings.push(listJoin(addons.map((e) => e.name)) + (addons.length > 1 ? " are add-ons" : " is an add-on") + " and not in this estimate. We will share the price.");
  }
  if (chosen.some((e) => e.minGroup && s.guests < e.minGroup)) warnings.push("Storytelling circles are for groups of 10 or more.");
  if (overnight && s.nights >= 3) warnings.push("Discounted tariffs for longer stays are available on request.");

  const ready = !!(s.agreed && chosen.length && visit && (!overnight || room));
  const miss: string[] = [];
  if (!chosen.length) miss.push("an experience");
  else if (!visit) miss.push("a visit");
  else if (overnight && !room) miss.push("a room");
  if (!s.date) miss.push("a date");
  if (!s.name.trim()) miss.push("your name");
  if (!s.phone.trim()) miss.push("your phone");
  const canSend = s.agreed && ready && miss.length === 0 && !callNeeded;

  const lines = [
    "Hello Land's End, I would like to book:",
    (chosen.length > 1 ? "Experiences: " : "Experience: ") + chosen.map((e) => e.name).join(", "),
    "Visit: " + (visit ? visit.name : ""),
    overnight && room ? "Room: " + room.name + " (" + room.kind + "), " + PLANS[s.plan] : null,
    overnight ? "Nights: " + s.nights : null,
    "Date: " + s.date,
    "Guests: " + s.guests,
    addons.length ? "Add-ons (price on request): " + addons.map((e) => e.name).join(", ") : null,
    "Estimate: " + estimate + (exact ? " plus 5% GST" : ""),
    "Name: " + s.name,
    "Phone: " + s.phone,
    s.note ? "Note: " + s.note : null,
    "I have read the house guidelines and will do my part to keep Land's End peaceful.",
  ].filter((line): line is string => Boolean(line));

  return {
    exps,
    visits,
    rooms,
    plans,
    overnight,
    isDay,
    ready,
    minGuests,
    estimate,
    breakdown,
    gst: exact ? "Plus 5% GST." : "",
    warnings,
    sumExp: chosen.length ? chosen.map((e) => e.name).join(", ") : "Not chosen yet",
    sumVisit: visit ? visit.name : "Not chosen yet",
    sumRoom: room ? room.name + ", " + PLANS[s.plan].toLowerCase() : "Not chosen yet",
    sumRules: s.agreed ? "Agreed" : "Not yet agreed",
    canSend,
    callNeeded,
    callHref: CALL_TEL,
    callLabel: "Call " + CALL + " to book",
    missingText: !s.agreed ? "Tick the box above to continue" : "Add " + miss.slice(0, 2).join(" and "),
    waHref: "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(lines.join("\n")),
    dateHint: overnight
      ? "Check in 12 PM, check out 11 AM. We recommend arriving before sunset."
      : "Pre-bookings only. We recommend arriving before sunset.",
  };
}

export function pickExp(s: BookingState, id: string): Pick<BookingState, "exp" | "visit" | "room" | "guests"> {
  const ids = s.exp.includes(id) ? s.exp.filter((x) => x !== id) : s.exp.concat(id);
  const chosen = EXPS.filter((e) => ids.includes(e.id));
  const available = ALLV.filter((v) => chosen.length > 0 && chosen.every((e) => fits(e, v)));
  const visit = s.visit && available.includes(s.visit) ? s.visit : available.length === 1 ? available[0] : null;
  return {
    exp: ids,
    visit,
    room: visit === "overnight" ? s.room : null,
    guests: visit && visit !== "overnight" ? Math.max(4, s.guests) : s.guests,
  };
}

export function pickVisit(s: BookingState, id: VisitId): Pick<BookingState, "visit" | "room" | "guests"> {
  return {
    visit: id,
    room: id === "overnight" ? s.room : null,
    guests: id !== "overnight" ? Math.max(4, s.guests) : s.guests,
  };
}

export function stepGuests(s: BookingState, delta: number) {
  const min = s.visit && s.visit !== "overnight" ? 4 : 1;
  return { guests: Math.min(60, Math.max(min, s.guests + delta)) };
}
