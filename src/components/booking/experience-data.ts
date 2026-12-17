export { landsEndImage } from "@/lib/lands-end-image";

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
  includes: string;
};

export type RoomDef = {
  id: string;
  name: string;
  kind: string;
  img: string;
  blurb: string;
  perPerson?: boolean;
  price: number;
  extra?: number;
  max: number;
};

export type BookingState = {
  agreed: boolean;
  exp: string[];
  visit: VisitId | null;
  qty: Record<string, number>;
  guests: number;
  date: string;
  checkout: string;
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
  groupNote: string;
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
  qty: number;
  max: number;
  unit: string;
  priceLabel: string;
  sub: string;
  maxNote: string;
  selected: boolean;
  canAdd: boolean;
  canRemove: boolean;
};

export type BookingModel = {
  exps: ExperienceCard[];
  visits: VisitCard[];
  rooms: RoomCard[];
  overnight: boolean;
  isDay: boolean;
  ready: boolean;
  nights: number;
  estimate: string;
  breakdown: string;
  gst: string;
  warnings: string[];
  sumExp: string;
  sumVisit: string;
  sumRoom: string;
  sumDates: string;
  sumNights: string;
  sumRules: string;
  canSend: boolean;
  missingText: string;
  waHref: string;
  nightsLabel: string;
  dateHint: string;
};

export const WHATSAPP = "918109669604";
export const VNAMES: Record<VisitId, string> = {
  half: "Half Day",
  full: "Full Day",
  overnight: "Overnight",
};
export const ALLV: VisitId[] = ["half", "full", "overnight"];
export const GUIDE_FEE: Record<"half" | "full", number> = { half: 500, full: 750 };
export const CALL = "+91 81096 69604";
export const CALL_TEL = "tel:+918109669604";

export const EXPS: ExperienceDef[] = [
  { id: "walk", name: "Guided Forest Immersion Walk", img: "stone", blurb: "Every morning after half an hour of silence, with our naturalist. Slow, attentive, attuned to the season, ending at the water\u2019s edge.", inc: ["half", "full", "overnight"], addon: [] },
  { id: "kayak", name: "Kayaking", img: "kayak", blurb: "Paddle out on the 60-acre lake, with our team close by. Life jackets on, phones away, nothing but the water.", inc: ["full", "overnight"], addon: [] },
  { id: "archery", name: "Archery, Air-Rifle Shooting and Sports", img: "archery", blurb: "Learn to stand, breathe and release on an open meadow. Air rifles on the range only, with a trained instructor. Open to all ages.", inc: ["half", "full", "overnight"], addon: [] },
  { id: "farm", name: "Farm and Gaushala", img: "farm", blurb: "See where your lunch comes from, lend a hand in the kitchen garden, and meet the cows at the gaushala (full day and overnight).", inc: ["half", "full", "overnight"], addon: [] },
  { id: "lake", name: "Lake and Water Bodies", img: "pond", blurb: "Ninety acres of water: the lake, the weirs and Sumiran\u2019s quiet forest streams. Good for birding and long, still evenings.", inc: ["full", "overnight"], addon: [] },
  { id: "yoga", name: "Yoga and Meditation", img: "yoga", blurb: "Morning practice on the lawn as the forest wakes up. Guided, gentle, in the open air. An add-on for day visits.", inc: ["overnight"], addon: ["half", "full"] },
  { id: "night", name: "Bonfire, Night Walk and Stargazing", img: "telescope", blurb: "Dinner by the fire, then the forest after dark with a guide, and the Moon, planets and star clusters through our telescope.", inc: ["overnight"], addon: [], tag: "Seasonal sky nights, like the Geminid meteor shower, through the year" },
  { id: "story", name: "Storytelling Circle", img: "bonfire", blurb: "Quiet voices and slow listening around the fire, led by our storytellers. For groups of ten or more.", inc: [], addon: ["half", "full", "overnight"], minGroup: 10 },
  { id: "zip", name: "Zipline", img: "zipline", blurb: "A ride across the forest canopy, harnessed and supervised. Ten seconds of flight, and a view of Sumiran you won\u2019t get any other way.", inc: [], addon: ["half", "full", "overnight"] },
];

export const VISITS: VisitDef[] = [
  { id: "half", name: "Half Day", when: "12:30 PM to 5 PM", price: 1000, includes: "Forest walk, archery, air-rifle shooting, sports and farm visit. Lunch and high tea." },
  { id: "full", name: "Full Day", when: "8:30 AM to 5 PM", price: 1500, includes: "Forest walk, kayaking, archery, shooting, sports, farm, lake and gaushala visits. Breakfast, lunch and high tea." },
  { id: "overnight", name: "Overnight Stay", when: "Check in 12 PM, check out 11 AM", price: null, includes: "All meals (breakfast, lunch, evening tea and dinner) and every experience except the zipline and storytelling." },
];

export const ROOMS: RoomDef[] = [
  { id: "vyom", name: "Vyom", kind: "AC tower room, the one with the view", img: "rvyom", blurb: "Up in the tower, with big windows and a balcony looking out over the lawn and the forest. Sleeps two.", price: 6800, extra: 2000, max: 1 },
  { id: "aranya", name: "Aranya", kind: "AC double room", img: "raranya", blurb: "Sleeps two.", price: 5800, extra: 2000, max: 5 },
  { id: "nikunj", name: "Nikunj", kind: "AC double room", img: "rnikunj", blurb: "Simple and warm, under a woven bamboo ceiling. Sleeps two.", price: 4800, extra: 1800, max: 2 },
  { id: "sangat", name: "Sangat", kind: "Shared AC dormitory", img: "rsangat", blurb: "For friends and groups who like company.", perPerson: true, price: 2000, max: 30 },
];

export const initialBookingState: BookingState = {
  agreed: false,
  exp: [],
  visit: null,
  qty: {},
  guests: 2,
  date: "",
  checkout: "",
  name: "",
  phone: "",
  note: "",
};

export function inr(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}

export function listJoin(items: string[]) {
  if (items.length < 2) return items.join("");
  return items.slice(0, -1).join(", ") + " and " + items[items.length - 1];
}

export function addDays(iso: string, n: number) {
  const date = new Date(iso + "T00:00:00");
  date.setDate(date.getDate() + n);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return date.getFullYear() + "-" + (month < 10 ? "0" : "") + month + "-" + (day < 10 ? "0" : "") + day;
}

export function todayIso(add = 0) {
  const now = new Date();
  const iso = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
  return addDays(iso, add);
}

function fits(experience: ExperienceDef, visitId: VisitId) {
  return experience.inc.includes(visitId) || experience.addon.includes(visitId);
}

function nightsBetween(start: string, end: string) {
  if (!start || !end) return 0;
  const days = (Date.parse(end + "T00:00:00") - Date.parse(start + "T00:00:00")) / 86400000;
  return days > 0 ? Math.round(days) : 0;
}

function fmtDate(value: string) {
  if (!value) return "";
  return new Date(value + "T00:00:00").toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function compute(s: BookingState): BookingModel {
  const chosen = EXPS.filter((e) => s.exp.includes(e.id));
  const visit = VISITS.find((v) => v.id === s.visit) ?? null;
  const overnight = s.visit === "overnight";
  const isDay = !!visit && !overnight;
  const addons = visit ? chosen.filter((e) => e.addon.includes(visit.id)) : [];
  const qty = s.qty || {};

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
      priceLabel: v.price ? inr(v.price) + " per person" : "From \u20b92,000 per person per night",
      groupNote: v.id === "half" || v.id === "full" ? "For a group of 3 or less, add " + inr(GUIDE_FEE[v.id]) + " + GST for the guide. No guide fee on Sundays." : "",
      selected: s.visit === v.id,
      disabled: !ok,
      note: !chosen.length ? "" : !ok ? "Does not include " + listJoin(missing) : extras.length ? "Add-on on request: " + listJoin(extras) : "Includes everything you chose",
    };
  });

  let privRooms = 0;
  let beds = 0;
  let perNight = 0;
  const picked: string[] = [];
  const rooms: RoomCard[] = ROOMS.map((room) => {
    const n = qty[room.id] || 0;
    if (n) {
      perNight += n * room.price;
      if (room.perPerson) {
        beds += n;
        picked.push(room.name + " \u00d7 " + n + (n > 1 ? " beds" : " bed"));
      } else {
        privRooms += n;
        picked.push(room.name + " \u00d7 " + n + (n > 1 ? " rooms" : " room"));
      }
    }
    return {
      id: room.id,
      name: room.name,
      kind: room.kind,
      img: room.img,
      blurb: room.blurb,
      qty: n,
      max: room.max,
      unit: room.perPerson ? (n === 1 ? "bed" : "beds") : n === 1 ? "room" : "rooms",
      priceLabel: room.perPerson ? inr(room.price) + " per person per night" : inr(room.price) + " per room per night, for two",
      sub: room.perPerson ? "All meals included" : "All meals included \u00b7 Extra person " + inr(room.extra ?? 0) + " per night",
      maxNote: room.max === 1 ? "Only one " + room.name + " room" : "Up to " + room.max + (room.perPerson ? " beds online" : " rooms online"),
      selected: n > 0,
      canAdd: overnight && n < room.max,
      canRemove: overnight && n > 0,
    };
  });

  const baseCap = privRooms * 2 + beds;
  const maxCap = baseCap + privRooms;
  const extraGuests = Math.max(0, s.guests - baseCap);
  const tooMany = overnight && privRooms + beds > 0 && s.guests > maxCap;
  let extraCost = 0;
  let left = Math.min(extraGuests, privRooms);
  for (const room of ROOMS) {
    if (!room.perPerson && left > 0) {
      const used = Math.min(left, qty[room.id] || 0);
      extraCost += used * (room.extra ?? 0);
      left -= used;
    }
  }
  perNight += extraCost;

  const nights = overnight ? nightsBetween(s.date, s.checkout) : 0;
  const badDates = overnight && !!s.date && !!s.checkout && nights === 0;
  const extraLabel = extraGuests && privRooms ? " + " + Math.min(extraGuests, privRooms) + " extra " + (extraGuests > 1 ? "people" : "person") : "";

  let estimate = "Choose your visit";
  let breakdown = "";
  let exact = false;
  const sunday = s.date ? new Date(s.date + "T00:00:00").getDay() === 0 : false;
  const small = isDay && s.guests < 4;
  const guideVisit = visit && (visit.id === "half" || visit.id === "full") ? visit.id : null;
  const fee = small && !sunday && !!guideVisit;

  if (isDay && visit?.price && guideVisit) {
    estimate = inr(visit.price * s.guests + (fee ? GUIDE_FEE[guideVisit] : 0));
    exact = true;
    breakdown = s.guests + (s.guests > 1 ? " guests" : " guest") + " \u00d7 " + inr(visit.price) + (fee ? " + " + inr(GUIDE_FEE[guideVisit]) + " guide fee" : "");
  } else if (overnight && !(privRooms + beds)) {
    estimate = "Choose your rooms";
  } else if (overnight && tooMany) {
    estimate = "Add a room";
    breakdown = "Your rooms sleep up to " + maxCap + " guests. Add a room or a Sangat bed for " + (s.guests - maxCap) + " more.";
  } else if (overnight && !nights) {
    estimate = inr(perNight) + " a night";
    breakdown = listJoin(picked) + extraLabel + ". Add your check-out date for the total.";
  } else if (overnight) {
    estimate = inr(perNight * nights);
    exact = true;
    breakdown = listJoin(picked) + extraLabel + " \u00d7 " + nights + (nights > 1 ? " nights" : " night") + " (" + inr(perNight) + " a night), all meals";
  }

  const warnings: string[] = [];
  if (fee && guideVisit) {
    warnings.push("For a group of 3 or less, a guide fee of " + inr(GUIDE_FEE[guideVisit]) + " + GST is added. Come on a Sunday and there is no guide fee: small groups join together.");
  }
  if (small && sunday) warnings.push("No guide fee on Sundays. Small groups join together for the day.");
  if (addons.length) {
    warnings.push(listJoin(addons.map((e) => e.name)) + (addons.length > 1 ? " are add-ons" : " is an add-on") + " and not in this estimate. We will share the price.");
  }
  if (chosen.some((e) => e.minGroup && s.guests < e.minGroup)) warnings.push("Storytelling circles are for groups of 10 or more.");
  if (overnight && privRooms + beds > 0 && s.guests < baseCap) {
    warnings.push("Your rooms sleep " + baseCap + " guests and you have " + s.guests + ". The room price stays the same.");
  }
  if (badDates) warnings.push("Your check-out date must be after your check-in date.");
  if (overnight && nights >= 3) warnings.push("Discounted tariffs for longer stays are available on request.");

  const hasRooms = privRooms + beds > 0;
  const ready = !!(s.agreed && chosen.length && visit && (!overnight || (hasRooms && !tooMany)));
  const miss: string[] = [];
  if (!chosen.length) miss.push("an experience");
  else if (!visit) miss.push("a visit");
  else if (overnight && !hasRooms) miss.push("a room");
  else if (tooMany) miss.push("another room");
  if (!s.date) miss.push(overnight ? "a check-in date" : "a date");
  if (overnight && (!s.checkout || badDates)) miss.push("a check-out date");
  if (!s.name.trim()) miss.push("your name");
  if (!s.phone.trim()) miss.push("your phone");
  const canSend = s.agreed && ready && miss.length === 0;

  const lines = [
    "Hello Land's End, I would like to book:",
    (chosen.length > 1 ? "Experiences: " : "Experience: ") + chosen.map((e) => e.name).join(", "),
    "Visit: " + (visit ? visit.name : ""),
    overnight ? "Rooms: " + listJoin(picked) + extraLabel + ", all meals included" : null,
    overnight ? "Check-in: " + fmtDate(s.date) + ", 12 PM" : "Date: " + fmtDate(s.date),
    overnight ? "Check-out: " + fmtDate(s.checkout) + ", 11 AM" : null,
    overnight ? "Nights: " + nights : null,
    "Guests: " + s.guests + (fee && guideVisit ? " (group of 3 or less, guide fee " + inr(GUIDE_FEE[guideVisit]) + " + GST)" : small ? " (small group, Sunday: joins the Sunday group, no guide fee)" : ""),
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
    overnight,
    isDay,
    ready,
    nights,
    estimate,
    breakdown,
    gst: exact ? "Plus 5% GST." : "",
    warnings,
    sumExp: chosen.length ? chosen.map((e) => e.name).join(", ") : "Not chosen yet",
    sumVisit: visit ? visit.name : "Not chosen yet",
    sumRoom: hasRooms ? listJoin(picked) : "Not chosen yet",
    sumDates: overnight
      ? (s.date ? fmtDate(s.date) : "Check-in?") + " to " + (s.checkout ? fmtDate(s.checkout) : "check-out?")
      : s.date
        ? fmtDate(s.date)
        : "Not chosen yet",
    sumNights: nights ? nights + (nights > 1 ? " nights" : " night") : "Add dates",
    sumRules: s.agreed ? "Agreed" : "Not yet agreed",
    canSend,
    missingText: !s.agreed ? "Tick the box above to continue" : "Add " + miss.slice(0, 2).join(" and "),
    waHref: "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(lines.join("\n")),
    nightsLabel: nights ? nights + (nights > 1 ? " nights" : " night") : "",
    dateHint: overnight
      ? "Check in 12 PM, check out 11 AM. We recommend arriving before sunset."
      : "Pre-bookings only. We recommend arriving before sunset.",
  };
}

export function pickExp(s: BookingState, id: string): Pick<BookingState, "exp" | "visit"> {
  const ids = s.exp.includes(id) ? s.exp.filter((x) => x !== id) : s.exp.concat(id);
  const chosen = EXPS.filter((e) => ids.includes(e.id));
  const available = ALLV.filter((v) => chosen.length > 0 && chosen.every((e) => fits(e, v)));
  const visit = s.visit && available.includes(s.visit) ? s.visit : available.length === 1 ? available[0] : null;
  return { exp: ids, visit };
}

export function pickVisit(_state: BookingState, id: VisitId): Pick<BookingState, "visit"> {
  return { visit: id };
}

export function stepGuests(s: BookingState, delta: number) {
  return { guests: Math.min(60, Math.max(1, s.guests + delta)) };
}

export function stepRoom(s: BookingState, id: string, delta: number) {
  const room = ROOMS.find((item) => item.id === id);
  const qty = { ...s.qty };
  if (!room) return { qty };
  qty[id] = Math.max(0, Math.min(room.max, (qty[id] || 0) + delta));
  return { qty };
}
