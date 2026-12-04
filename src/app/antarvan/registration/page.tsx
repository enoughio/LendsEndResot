"use client";
// Antarvan registration form
// Next.js App Router page: place at app/antarvan/register/page.tsx (route: /antarvan/register)
// Submits to /api/antarvan-register (see app/api/antarvan-register/route.ts).
// Self-contained: no Tailwind or extra packages required.

import { useState, type FormEvent } from "react";

const IMG = "/images/antarvan";

type Status = "idle" | "sending" | "done" | "error";

const CSS = `
.avr{--forest:#0F3D3A;--gold:#F4B13B;--clay:#E0745E;--linen:#FAF7F2;--sand:#F2E6D6;--deep:#0A2E2B;--line:#D9CBB6;
  font-family:'Mukta',system-ui,sans-serif;color:var(--forest);background:var(--linen);min-height:100vh;line-height:1.55}
.avr *{box-sizing:border-box}
.avr h1,.avr h2,.avr h3{font-family:'Lora',Georgia,serif;font-weight:600;margin:0;line-height:1.1}
.avr .hero{position:relative;isolation:isolate;overflow:hidden;color:var(--linen);padding:72px 24px 64px;text-align:center}
.avr .hero img{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-fit:cover;object-position:42% center}
.avr .hero::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(10,46,43,.85),rgba(10,46,43,.7) 60%,rgba(10,46,43,.92))}
.avr .eyebrow{font-size:13px;letter-spacing:3px;font-weight:600;color:var(--gold);text-transform:uppercase}
.avr .hero h1{font-size:clamp(44px,8vw,72px);margin-top:10px}
.avr .hero .sub{font-family:'Lora',serif;font-size:22px;color:var(--gold);margin-top:6px}
.avr .hero .meta{margin-top:14px;font-size:17px}
.avr .wrap{max-width:1040px;margin:0 auto;padding:48px 24px 80px;display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:40px;align-items:start}
.avr .card{background:#fff;border:1px solid var(--line);border-radius:20px;padding:32px}
.avr .card h2{font-size:30px}
.avr .card .note{color:#4A5E5B;margin:6px 0 24px}
.avr .field{display:flex;flex-direction:column;gap:6px;margin-bottom:18px}
.avr .row2{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.avr label,.avr legend{font-weight:600;font-size:15px}
.avr .req{color:var(--clay)}
.avr input[type=text],.avr input[type=email],.avr input[type=tel],.avr input[type=number],.avr select,.avr textarea{
  width:100%;font:inherit;font-size:16px;color:var(--forest);background:var(--linen);border:1.5px solid var(--line);border-radius:12px;padding:12px 14px;min-height:48px}
.avr textarea{min-height:96px;resize:vertical}
.avr input:focus,.avr select:focus,.avr textarea:focus{outline:3px solid rgba(244,177,59,.5);outline-offset:1px;border-color:var(--forest)}
.avr fieldset{border:0;padding:0;margin:0 0 18px}
.avr .radios{display:flex;flex-wrap:wrap;gap:10px;margin-top:8px}
.avr .radios label{display:flex;align-items:center;gap:8px;font-weight:500;border:1.5px solid var(--line);border-radius:999px;padding:10px 16px;cursor:pointer;background:var(--linen);min-height:44px}
.avr .radios input{accent-color:var(--forest);width:18px;height:18px}
.avr .hint{font-size:13px;color:#4A5E5B}
.avr .agree{display:flex;gap:12px;align-items:flex-start;font-weight:500;font-size:15px;margin:6px 0 22px}
.avr .agree input{accent-color:var(--forest);width:20px;height:20px;margin-top:3px;flex:none}
.avr button{width:100%;min-height:54px;border:0;border-radius:999px;background:var(--gold);color:var(--forest);font:inherit;font-weight:700;font-size:18px;cursor:pointer}
.avr button:hover{background:#f7c25f}
.avr button:disabled{opacity:.6;cursor:wait}
.avr .err{background:#fbebeb;border:1px solid #e9b4ad;color:#8a2c1f;border-radius:12px;padding:12px 14px;margin-bottom:16px}
.avr .terms{background:var(--forest);color:var(--linen);border-radius:20px;padding:28px}
.avr .terms h3{font-size:24px;color:var(--gold);margin-bottom:6px}
.avr .terms h4{font-size:13px;letter-spacing:2.5px;text-transform:uppercase;color:var(--gold);margin:22px 0 8px}
.avr .terms ol,.avr .terms ul{margin:0;padding-left:20px}
.avr .terms li{margin-bottom:8px}
.avr .terms .amt{font-family:'Lora',serif;font-size:34px;color:var(--gold);line-height:1}
.avr .terms a{color:var(--gold)}
.avr .done{text-align:center;padding:16px 0}
.avr .done .tick{width:72px;height:72px;border-radius:50%;background:var(--gold);color:var(--forest);display:grid;place-items:center;margin:0 auto 18px;font-size:36px;font-weight:700}
.avr .done a.wa{display:inline-block;margin-top:18px;background:var(--forest);color:var(--linen);text-decoration:none;padding:14px 26px;border-radius:999px;font-weight:600}
.avr .back{display:inline-block;margin-top:18px;color:var(--linen)}
@media (max-width:860px){.avr .wrap{grid-template-columns:1fr}.avr .row2{grid-template-columns:1fr}.avr .card{padding:24px}}
`;

export default function AntarvanRegisterPage() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [name, setName] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    if (!/^(\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/.test((data.mobile || "").trim())) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/antarvan-register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || !out.ok) throw new Error(out.error || "Something went wrong.");
      setName(data.fullName.split(" ")[0] || "");
      setStatus("done");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setStatus("error");
      setError(
        (err as Error).message +
          " Please try again, or WhatsApp us on 89590 25152 and we will register you."
      );
    }
  }

  return (
    <main className="avr">
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Lora:wght@500;600&family=Mukta:wght@400;500;600;700&display=swap"
      />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <header className="hero">
        <img src={`${IMG}/cover-lake.jpg`} alt="" aria-hidden="true" />
        <div className="eyebrow">Registration</div>
        <h1>Antarvan</h1>
        <div className="sub">A Yoga Retreat</div>
        <div className="meta">18–20 December 2026 · Sumiran Forest, near Bhopal</div>
        <a className="back" href="/antarvan">← Back to retreat details</a>
      </header>

      <div className="wrap">
        <section className="card" aria-live="polite">
          {status === "done" ? (
            <div className="done">
              <div className="tick" aria-hidden="true">✓</div>
              <h2>Thank you{name ? `, ${name}` : ""}</h2>
              <p style={{ marginTop: 10 }}>
                We have received your registration. Our team will contact you within <b>8–12 hours</b> to confirm
                your stay and share payment details for the booking amount of <b>₹3,000</b>.
              </p>
              <a
                className="wa"
                href={`https://wa.me/918959025152?text=${encodeURIComponent("Hi, I just registered for Antarvan (18–20 Dec).")}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Message us on WhatsApp
              </a>
            </div>
          ) : (
            <>
              <h2>Register your place</h2>
              <p className="note">Fields marked <span className="req">*</span> are required. It takes about a minute.</p>
              {error && <div className="err" role="alert">{error}</div>}
              <form onSubmit={onSubmit} noValidate={false}>
                <div className="field">
                  <label htmlFor="fullName">Full name <span className="req">*</span></label>
                  <input id="fullName" name="fullName" type="text" autoComplete="name" required maxLength={100} />
                </div>

                <div className="row2">
                  <div className="field">
                    <label htmlFor="age">Age <span className="req">*</span></label>
                    <input id="age" name="age" type="number" inputMode="numeric" min={1} max={100} required />
                    <span className="hint">Under 18? Please join with an adult.</span>
                  </div>
                  <div className="field">
                    <label htmlFor="city">City of residence <span className="req">*</span></label>
                    <input id="city" name="city" type="text" autoComplete="address-level2" required maxLength={60} />
                  </div>
                </div>

                <fieldset>
                  <legend>Gender <span className="req">*</span></legend>
                  <div className="radios">
                    {["Female", "Male", "Other", "Prefer not to say"].map((g) => (
                      <label key={g}>
                        <input type="radio" name="gender" value={g} required /> {g}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="row2">
                  <div className="field">
                    <label htmlFor="email">Email <span className="req">*</span></label>
                    <input id="email" name="email" type="email" autoComplete="email" required maxLength={120} />
                  </div>
                  <div className="field">
                    <label htmlFor="mobile">Mobile number <span className="req">*</span></label>
                    <input id="mobile" name="mobile" type="tel" autoComplete="tel" inputMode="tel" placeholder="10-digit number" required maxLength={16} />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="medical">Any pre-existing medical condition?</label>
                  <textarea id="medical" name="medical" maxLength={600} placeholder="For example: back pain, BP, recent surgery, pregnancy. Write “None” if not applicable." />
                  <span className="hint">Shared only with your facilitator so the practice can be adapted for you.</span>
                </div>

                <label className="agree">
                  <input type="checkbox" name="agree" value="yes" required />
                  <span>I have read the booking and cancellation terms, and I agree to be contacted by the Antarvan team on phone or WhatsApp.</span>
                </label>

                <button type="submit" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Register now"}
                </button>
              </form>
            </>
          )}
        </section>

        <aside className="terms" aria-labelledby="terms-h">
          <h3 id="terms-h">How booking works</h3>
          <ol>
            <li>Fill out this form.</li>
            <li>Our team will contact you within <b>8–12 hours</b>.</li>
            <li>Pay the booking amount to confirm your place, and pay the rest on arrival.</li>
          </ol>

          <h4>Booking amount</h4>
          <div className="amt">₹3,000</div>
          <p style={{ margin: "6px 0 0" }}>Balance payable on arrival at the retreat.</p>

          <h4>Pick-up and drop</h4>
          <ul>
            <li>Door-to-door pick-up and drop within Bhopal, or</li>
            <li>Pick-up from a designated spot in Bhopal.</li>
          </ul>

          <h4>Cancellation</h4>
          <p style={{ margin: 0 }}>The booking amount is non-refundable if you do not show up for the retreat.</p>

          <h4>Questions?</h4>
          <p style={{ margin: 0 }}>
            Call or WhatsApp <a href="tel:+918959025152">89590 25152</a> · <a href="tel:+918109669604">81096 69604</a>
          </p>
        </aside>
      </div>
    </main>
  );
}
