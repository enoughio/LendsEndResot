"use client";

import { FormEvent, useState } from "react";

const WHATSAPP_NUMBER = "918109669604";

const fieldClass =
  "mt-1 block min-h-[48px] w-full rounded-xl border border-[#1F3D2E]/25 bg-white px-4 text-base text-[#1F3D2E] focus:border-[#1F3D2E] focus:outline-none focus:ring-2 focus:ring-[#D4A040]";

const areaClass =
  "mt-1 block w-full rounded-xl border border-[#1F3D2E]/25 bg-white px-4 py-3 text-base text-[#1F3D2E] focus:border-[#1F3D2E] focus:outline-none focus:ring-2 focus:ring-[#D4A040]";

const labelClass = "block text-sm font-semibold text-[#1F3D2E]";

const roomOptions = [
  { value: "AC dormitory, 6 sharing (₹23,000)", label: "AC dormitory, 6 sharing", price: "₹23,000" },
  { value: "AC dormitory, 4 sharing (₹27,000)", label: "AC dormitory, 4 sharing", price: "₹27,000" },
  { value: "AC room, 3 sharing (₹29,000)", label: "AC room, 3 sharing", price: "₹29,000" },
  { value: "AC room, 2 sharing (₹35,000)", label: "AC room, 2 sharing", price: "₹35,000" },
] as const;

const messageFields = [
  ["name", "Name"],
  ["phone", "WhatsApp"],
  ["city", "City"],
  ["age", "Age"],
  ["people", "Number of people"],
  ["room", "Room type"],
  ["emergency", "Emergency contact"],
  ["others", "Others coming"],
  ["health", "Health concerns"],
  ["medicines", "Medicines"],
  ["notes", "Notes"],
] as const;

type FieldName = (typeof messageFields)[number][0];
type FormValues = Record<FieldName, string>;

const initialValues: FormValues = {
  name: "",
  phone: "",
  city: "",
  age: "",
  people: "1",
  room: "",
  emergency: "",
  others: "",
  health: "",
  medicines: "",
  notes: "",
};

function buildWhatsAppUrl(values: FormValues) {
  const lines = ["Registration: Life Without Medicine, 23–26 January 2027", ""];
  for (const [key, label] of messageFields) {
    const value = values[key].trim();
    if (value) lines.push(`${label}: ${value}`);
  }
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export default function LifeWithoutMedicineForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [submitting, setSubmitting] = useState(false);
  const [successUrl, setSuccessUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);

  function update(name: FieldName, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    setError(null);
    setSuccessUrl(null);
    setFallbackUrl(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccessUrl(null);
    setFallbackUrl(null);

    const age = Number(values.age);
    if (!values.name.trim() || !values.phone.trim() || !values.city.trim() || !values.age.trim() || !values.emergency.trim() || !values.room) {
      setError("Please fill in every required field.");
      return;
    }
    if (!Number.isInteger(age) || age < 15 || age > 100) {
      setError("Age needs to be between 15 and 100.");
      return;
    }

    setSubmitting(true);
    try {
      const url = buildWhatsAppUrl(values);
      const opened = window.open(url, "_blank");
      if (!opened) {
        setFallbackUrl(url);
        setError("WhatsApp didn't open. Use the link below to send your registration.");
        return;
      }
      opened.opener = null;
      setSuccessUrl(url);
    } catch {
      setError("We couldn't open WhatsApp. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form id="lwm-register" onSubmit={handleSubmit} className="mt-8 grid gap-5 rounded-2xl bg-[#F5EDDC] p-5 sm:grid-cols-2 sm:p-8" noValidate>
      <div>
        <label htmlFor="lwm-name" className={labelClass}>Full name</label>
        <input id="lwm-name" name="name" type="text" required autoComplete="name" value={values.name} onChange={(event) => update("name", event.target.value)} className={fieldClass} />
      </div>
      <div>
        <label htmlFor="lwm-phone" className={labelClass}>WhatsApp number</label>
        <input id="lwm-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" value={values.phone} onChange={(event) => update("phone", event.target.value)} className={fieldClass} />
      </div>
      <div>
        <label htmlFor="lwm-city" className={labelClass}>City</label>
        <input id="lwm-city" name="city" type="text" required autoComplete="address-level2" value={values.city} onChange={(event) => update("city", event.target.value)} className={fieldClass} />
      </div>
      <div>
        <label htmlFor="lwm-age" className={labelClass}>Your age</label>
        <input id="lwm-age" name="age" type="number" required min={15} max={100} inputMode="numeric" value={values.age} onChange={(event) => update("age", event.target.value)} className={fieldClass} />
      </div>
      <div>
        <label htmlFor="lwm-people" className={labelClass}>Number of people</label>
        <select id="lwm-people" name="people" value={values.people} onChange={(event) => update("people", event.target.value)} className={fieldClass}>
          {["1", "2", "3", "4", "5", "6"].map((count) => (
            <option key={count} value={count}>{count}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="lwm-emergency" className={labelClass}>Emergency contact (name and number)</label>
        <input id="lwm-emergency" name="emergency" type="text" required value={values.emergency} onChange={(event) => update("emergency", event.target.value)} className={fieldClass} />
      </div>
      <fieldset className="sm:col-span-2">
        <legend className={labelClass}>Room type, per person</legend>
        <div className="mt-2 grid gap-2">
          {roomOptions.map((option) => (
            <label key={option.value} className="flex min-h-[52px] cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#1F3D2E]/25 bg-white px-4 has-[:checked]:border-[#1F3D2E] has-[:checked]:ring-2 has-[:checked]:ring-[#D4A040]">
              <span className="flex items-center gap-3">
                <input type="radio" name="room" value={option.value} required checked={values.room === option.value} onChange={() => update("room", option.value)} className="h-5 w-5 accent-[#1F3D2E]" />
                {option.label}
              </span>
              <span className="font-semibold">{option.price}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="sm:col-span-2">
        <label htmlFor="lwm-others" className={labelClass}>Names and ages of others coming <span className="font-normal text-[#3A2317]/70">(optional)</span></label>
        <textarea id="lwm-others" name="others" rows={3} placeholder="For example: Sunita Sharma, 62" value={values.others} onChange={(event) => update("others", event.target.value)} className={areaClass} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="lwm-health" className={labelClass}>Health concerns we should know about <span className="font-normal text-[#3A2317]/70">(optional)</span></label>
        <textarea id="lwm-health" name="health" rows={3} placeholder="Helps the team plan meals and activities for you" value={values.health} onChange={(event) => update("health", event.target.value)} className={areaClass} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="lwm-medicines" className={labelClass}>Medicines you take regularly <span className="font-normal text-[#3A2317]/70">(optional)</span></label>
        <textarea id="lwm-medicines" name="medicines" rows={3} placeholder="Keep taking them as your own doctor advises" value={values.medicines} onChange={(event) => update("medicines", event.target.value)} className={areaClass} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="lwm-notes" className={labelClass}>Anything else <span className="font-normal text-[#3A2317]/70">(optional)</span></label>
        <textarea id="lwm-notes" name="notes" rows={3} placeholder="Travel plans, pickup needs, food preferences" value={values.notes} onChange={(event) => update("notes", event.target.value)} className={areaClass} />
      </div>
      <div className="sm:col-span-2">
        {error ? (
          <p role="alert" className="mb-3 rounded-xl bg-[#7A2E1F]/10 px-4 py-3 text-sm text-[#7A2E1F]">
            {error}
            {fallbackUrl ? (
              <>
                {" "}
                <a href={fallbackUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline">Open WhatsApp</a>
              </>
            ) : null}
          </p>
        ) : null}
        {successUrl ? (
          <p role="status" className="mb-3 rounded-xl bg-[#1F3D2E]/10 px-4 py-3 text-sm text-[#1F3D2E]">
            WhatsApp opened with your registration for +91 81096 69604. Send that message and we will reply with the payment link.{" "}
            <a href={successUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline">Open it again</a>
          </p>
        ) : null}
        <button type="submit" disabled={submitting} className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-[#1F3D2E] px-7 text-base font-semibold text-[#F5EDDC] hover:bg-[#2b5240] focus:outline-none focus:ring-2 focus:ring-[#D4A040] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60">
          {submitting ? "Opening WhatsApp…" : "Register on WhatsApp"}
        </button>
        <p className="mt-3 text-sm text-[#3A2317]/80">Your details go only to the Life Without Medicine team on +91 81096 69604 and are used only to organise your stay.</p>
      </div>
    </form>
  );
}
