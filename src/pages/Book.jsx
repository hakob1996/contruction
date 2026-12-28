import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import usePage from "../components/usePage.js";
import Dropdown from "../components/Dropdown.jsx";
import ServicePicture from "../components/ServicePicture.jsx";
import { useToast } from "../components/Toast.jsx";
import { COMPANY, checkZip } from "../data/company.js";
import { SERVICES, serviceBySlug } from "../data/services.js";

/* Booking a free estimate visit, one step at a time. Nothing is sent anywhere: the last step only shows what a
   real website would confirm. */
const STEPS = ["The work", "The place", "The visit", "Your details", "Check and send"];
const PROPERTIES = ["House", "Condo or townhome", "Apartment building", "Shop or office"];
const BUDGETS = ["Under $10,000", "$10,000 to $30,000", "$30,000 to $75,000", "$75,000 to $150,000", "Over $150,000", "Not sure yet"];
const TIMINGS = ["As soon as possible", "In 1 to 3 months", "In 3 to 6 months", "Just planning"];
const SLOTS = ["8 to 10 AM", "10 AM to noon", "1 to 3 PM", "3 to 5 PM"];
const REACH = ["Call me", "Text me", "Email me"];

/* The next two weeks of working days. Saturdays have mornings only, Sundays are closed, and some times are
   already taken (always the same ones for the same day, so the calendar does not change while you look at it). */
function visitDays() {
  const days = [];
  for (let i = 1; days.length < 12; i++) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + i);
    if (d.getDay() === 0) continue;
    const key = d.toISOString().slice(0, 10);
    const taken = (slot) => (d.getDate() * 7 + slot * 5 + d.getMonth()) % 4 === 0;
    days.push({
      key,
      weekday: d.toLocaleDateString("en-US", { weekday: "short" }),
      day: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      long: d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }),
      slots: SLOTS.map((name, n) => ({ name, open: !taken(n) && !(d.getDay() === 6 && n > 1) })),
    });
  }
  return days;
}

export default function Book() {
  usePage("Book a free estimate");
  const [asked] = useSearchParams();
  const toast = useToast();
  const days = useMemo(visitDays, []);
  const [step, setStep] = useState(0);
  const [problem, setProblem] = useState("");
  const [sent, setSent] = useState("");
  const [f, setF] = useState({
    service: serviceBySlug(asked.get("service")) ? asked.get("service") : "",
    property: "",
    size: "",
    budget: "",
    timing: "",
    notes: "",
    day: "",
    slot: "",
    name: "",
    phone: "",
    email: "",
    address: "",
    zip: "",
    reach: REACH[0],
    agree: false,
  });
  const set = (k) => (v) => setF((old) => ({ ...old, [k]: v && v.target ? (v.target.type === "checkbox" ? v.target.checked : v.target.value) : v }));
  const service = serviceBySlug(f.service);
  const day = days.find((d) => d.key === f.day);
  const zip = f.zip ? checkZip(f.zip) : null;

  /* what is still missing on a step, in words, or nothing */
  const missing = (n) => {
    if (n === 0) return f.service ? "" : "Choose the kind of work first.";
    if (n === 1) return f.property && f.timing ? "" : "Tell us the kind of property and when you want the work done.";
    if (n === 2) return f.day && f.slot ? "" : "Pick a day and a time for the visit.";
    if (n === 3) {
      if (!f.name.trim() || !f.address.trim()) return "We need your name and the address of the job.";
      if (f.phone.replace(/\D/g, "").length < 10) return "Please give a phone number with its area code.";
      if (!/^\S+@\S+\.\S+$/.test(f.email)) return "Please check your email address.";
      if (!zip || !zip.ok) return zip ? zip.text : "We need the ZIP code of the job.";
      if (!f.agree) return "Please tick the box so we may contact you about this visit.";
    }
    return "";
  };
  const next = () => {
    const m = missing(step);
    setProblem(m);
    if (!m) setStep(step + 1);
  };
  const send = () => {
    const reference = "TF-" + String(Math.floor(100000 + Math.random() * 900000));
    setSent(reference);
    toast("Your visit is requested.");
    window.scrollTo(0, 0);
  };

  if (sent)
    return (
      <div className="wrap page narrow">
        <div className="done" role="status">
          <h1>Your estimate visit is requested</h1>
          <p className="lead">
            Thank you, {f.name.trim().split(" ")[0]}. Your reference is <b>{sent}</b>.
          </p>
          <dl className="facts">
            <div>
              <dt>Visit</dt>
              <dd>
                {day.long}, {f.slot}
              </dd>
            </div>
            <div>
              <dt>For</dt>
              <dd>{service.name}</dd>
            </div>
            <div>
              <dt>At</dt>
              <dd>
                {f.address}, {f.zip}
              </dd>
            </div>
            <div>
              <dt>Cost of the visit</dt>
              <dd>{zip.kind === "travel" ? "$95 travel fee, taken off your bill if you hire us" : "Free"}</dd>
            </div>
          </dl>
          <p>
            We {f.reach === "Email me" ? "email" : f.reach === "Text me" ? "text" : "call"} you within one business day to confirm the time. To change or cancel the visit, call{" "}
            {COMPANY.phone} and give your reference.
          </p>
          <p className="hero-actions">
            <Link className="button quiet" to="/">
              Back to the home page
            </Link>
          </p>
        </div>
      </div>
    );

  return (
    <div className="wrap page narrow">
      <h1>Book a free estimate</h1>
      <ol className="progress" aria-label="Steps">
        {STEPS.map((name, i) => (
          <li key={name} className={i === step ? "now" : i < step ? "past" : ""} aria-current={i === step ? "step" : undefined}>
            {i < step ? (
              <button type="button" onClick={() => (setProblem(""), setStep(i))}>
                {name}
              </button>
            ) : (
              name
            )}
          </li>
        ))}
      </ol>
      {problem && (
        <p className="problem" role="alert">
          {problem}
        </p>
      )}

      {step === 0 && (
        <section className="step">
          <h2>What kind of work is it?</h2>
          <div className="pick" role="radiogroup" aria-label="Kind of work">
            {SERVICES.map((s) => (
              <button type="button" key={s.slug} role="radio" aria-checked={f.service === s.slug} className={f.service === s.slug ? "on" : ""} onClick={() => set("service")(s.slug)}>
                <ServicePicture slug={s.slug} />
                {s.name}
              </button>
            ))}
          </div>
          {f.service === "water-damage" && (
            <p className="warn">
              If water is coming in right now, do not book a visit. Call the emergency line: <a href={`tel:${COMPANY.emergencyLink}`}>{COMPANY.emergency}</a>. This form is for
              repairs after the water has stopped.
            </p>
          )}
        </section>
      )}

      {step === 1 && (
        <section className="step">
          <h2>Tell us about the place</h2>
          <Dropdown label="Kind of property" options={PROPERTIES} value={f.property} onChange={set("property")} />
          <label className="field">
            <span className="field-name">
              Rough size of the job <small>(optional, for example 150 sq ft)</small>
            </span>
            <input value={f.size} onChange={set("size")} />
          </label>
          <Dropdown label="Budget you have in mind" options={BUDGETS} value={f.budget} onChange={set("budget")} placeholder="Choose (optional)" />
          <fieldset className="choice">
            <legend>When do you want the work done?</legend>
            {TIMINGS.map((t) => (
              <button type="button" key={t} aria-pressed={f.timing === t} className={f.timing === t ? "on" : ""} onClick={() => set("timing")(t)}>
                {t}
              </button>
            ))}
          </fieldset>
          <label className="field">
            <span className="field-name">
              Anything we should know <small>(optional)</small>
            </span>
            <textarea rows={4} value={f.notes} onChange={set("notes")} />
          </label>
        </section>
      )}

      {step === 2 && (
        <section className="step">
          <h2>When should we come?</h2>
          <p>The visit takes about 45 minutes. Someone who can answer questions about the home should be there.</p>
          <div className="days" role="radiogroup" aria-label="Day of the visit">
            {days.map((d) => (
              <button type="button" key={d.key} role="radio" aria-checked={f.day === d.key} aria-label={d.long} className={f.day === d.key ? "on" : ""} onClick={() => setF({ ...f, day: d.key, slot: "" })}>
                <span>{d.weekday}</span>
                <b>{d.day}</b>
              </button>
            ))}
          </div>
          {day ? (
            <fieldset className="choice">
              <legend>Times on {day.long}</legend>
              {day.slots.map((s) => (
                <button type="button" key={s.name} disabled={!s.open} aria-pressed={f.slot === s.name} className={f.slot === s.name ? "on" : ""} onClick={() => set("slot")(s.name)}>
                  {s.name}
                  {!s.open && <small> taken</small>}
                </button>
              ))}
            </fieldset>
          ) : (
            <p className="hint">Pick a day to see the times that are free.</p>
          )}
        </section>
      )}

      {step === 3 && (
        <section className="step">
          <h2>Where do we reach you?</h2>
          <label className="field">
            <span className="field-name">Full name</span>
            <input autoComplete="name" value={f.name} onChange={set("name")} />
          </label>
          <div className="field-pair">
            <label className="field">
              <span className="field-name">Phone</span>
              <input type="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} />
            </label>
            <label className="field">
              <span className="field-name">Email</span>
              <input type="email" autoComplete="email" value={f.email} onChange={set("email")} />
            </label>
          </div>
          <div className="field-pair wide-first">
            <label className="field">
              <span className="field-name">Address of the job</span>
              <input autoComplete="street-address" value={f.address} onChange={set("address")} />
            </label>
            <label className="field">
              <span className="field-name">ZIP code</span>
              <input inputMode="numeric" maxLength={5} autoComplete="postal-code" value={f.zip} onChange={set("zip")} />
            </label>
          </div>
          {zip && f.zip.length === 5 && (
            <p className={`zip-answer ${zip.kind}`} role="status">
              {zip.text}
            </p>
          )}
          <fieldset className="choice">
            <legend>How should we confirm the visit?</legend>
            {REACH.map((r) => (
              <button type="button" key={r} aria-pressed={f.reach === r} className={f.reach === r ? "on" : ""} onClick={() => set("reach")(r)}>
                {r}
              </button>
            ))}
          </fieldset>
          <label className="tick">
            <input type="checkbox" checked={f.agree} onChange={set("agree")} />
            <span>You may contact me about this visit. We do not pass your details to anyone else.</span>
          </label>
        </section>
      )}

      {step === 4 && (
        <section className="step">
          <h2>Is this right?</h2>
          <dl className="facts">
            <div>
              <dt>Work</dt>
              <dd>
                {service.name}
                {f.size && `, about ${f.size}`}
              </dd>
            </div>
            <div>
              <dt>Place</dt>
              <dd>
                {f.property}. {f.timing}.{f.budget && ` Budget: ${f.budget}.`}
              </dd>
            </div>
            <div>
              <dt>Visit</dt>
              <dd>
                {day.long}, {f.slot}
              </dd>
            </div>
            <div>
              <dt>You</dt>
              <dd>
                {f.name}, {f.phone}, {f.email}
              </dd>
            </div>
            <div>
              <dt>Address</dt>
              <dd>
                {f.address}, {f.zip}
              </dd>
            </div>
            <div>
              <dt>Cost of the visit</dt>
              <dd>{zip.kind === "travel" ? "$95 travel fee, taken off your bill if you hire us" : "Free"}</dd>
            </div>
          </dl>
          <p className="hint">Press a step name above to change something.</p>
        </section>
      )}

      <p className="step-actions">
        {step > 0 && (
          <button type="button" className="button quiet" onClick={() => (setProblem(""), setStep(step - 1))}>
            Back
          </button>
        )}
        {step < 4 ? (
          <button type="button" className="button" onClick={next}>
            Continue
          </button>
        ) : (
          <button type="button" className="button" onClick={send}>
            Request this visit
          </button>
        )}
      </p>
    </div>
  );
}
