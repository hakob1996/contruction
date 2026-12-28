import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import usePage from "../components/usePage.js";
import Dropdown from "../components/Dropdown.jsx";
import { FINISHES, SERVICES, estimate, serviceBySlug, usd } from "../data/services.js";

const PRICED = SERVICES.filter((s) => s.calc);

export default function Pricing() {
  usePage("Price calculator");
  const [asked] = useSearchParams();
  const first = PRICED.find((s) => s.slug === asked.get("service")) || PRICED[0];
  const [service, setService] = useState(first);
  const [size, setSize] = useState(first.calc.start);
  const [finish, setFinish] = useState(1);
  const c = service.calc;
  const inRange = Math.max(c.min, Math.min(c.max, Number(size) || c.min));
  const e = estimate(service, inRange, finish);
  const middle = (e.low + e.high) / 2;
  const deposit = Math.min(1000, Math.round(e.low * 0.1));
  const choose = (name) => {
    const s = PRICED.find((x) => x.name === name);
    setService(s);
    setSize(s.calc.start);
  };
  return (
    <div className="wrap page">
      <h1>Price calculator</h1>
      <p className="lead">A rough price in half a minute. The exact, fixed price comes after a free visit.</p>
      <div className="calc">
        <form className="calc-form" onSubmit={(ev) => ev.preventDefault()}>
          <Dropdown label="Kind of work" options={PRICED.map((s) => s.name)} value={service.name} onChange={choose} />
          <label className="field">
            <span className="field-name">
              Size, in {c.unit} <small>({c.min.toLocaleString()} to {c.max.toLocaleString()})</small>
            </span>
            <input type="number" min={c.min} max={c.max} value={size} onChange={(ev) => setSize(ev.target.value)} />
            <input type="range" aria-label={`Size in ${c.unit}`} min={c.min} max={c.max} step={c.max > 1000 ? 50 : 5} value={inRange} onChange={(ev) => setSize(ev.target.value)} />
          </label>
          <fieldset className="choice">
            <legend>Finish</legend>
            {FINISHES.map((f, i) => (
              <button type="button" key={f} aria-pressed={finish === i} className={finish === i ? "on" : ""} onClick={() => setFinish(i)}>
                {f}
              </button>
            ))}
          </fieldset>
          <p className="hint">Not sure of the size? A typical kitchen is 150 sq ft, a bathroom 50, a two-car driveway 600.</p>
        </form>
        <aside className="calc-answer" aria-live="polite">
          <p className="calc-kicker">
            {service.name}, {inRange.toLocaleString()} {c.unit}, {FINISHES[finish].toLowerCase()} finish
          </p>
          <p className="calc-price">
            {usd(e.low)} to {usd(e.high)}
          </p>
          <dl className="facts">
            <div>
              <dt>Time on site</dt>
              <dd>{e.weeks[0] === e.weeks[1] ? `About ${e.weeks[0]} week` : `${e.weeks[0]} to ${e.weeks[1]} weeks`}</dd>
            </div>
            <div>
              <dt>Deposit when you sign</dt>
              <dd>{usd(deposit)}</dd>
            </div>
            <div>
              <dt>On the 12-month plan</dt>
              <dd>{middle >= 5000 && middle <= 60000 ? `About ${usd(Math.round(middle / 12 / 10) * 10)} a month, no interest` : "Not offered for a job of this size"}</dd>
            </div>
          </dl>
          <p className="hero-actions">
            <Link className="button" to={`/book?service=${service.slug}`}>
              Book a visit for an exact price
            </Link>
          </p>
          <p className="hint">
            This is an estimate for our home area, before permit fees. <Link to={`/services/${service.slug}`}>See what is in the price</Link>
          </p>
        </aside>
      </div>
      <section className="section">
        <h2>Work that is priced by the job</h2>
        <p>Some work cannot be priced by size. These have their own price lists.</p>
        <ul className="plain links">
          {SERVICES.filter((s) => !s.calc).map((s) => (
            <li key={s.slug}>
              <Link to={`/services/${s.slug}`}>{s.name}</Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
