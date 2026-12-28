import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import usePage from "../components/usePage.js";
import useData from "../components/useData.js";
import PriceLine from "../components/PriceLine.jsx";
import ServicePicture from "../components/ServicePicture.jsx";
import NotFound from "./NotFound.jsx";
import { COMPANY } from "../data/company.js";
import { serviceBySlug, fromPrice, usd } from "../data/services.js";

const TABS = ["What is included", "Prices", "Time and permits"];

export default function Service() {
  const { slug } = useParams();
  const s = serviceBySlug(slug);
  usePage(s ? s.name : "Page not found");
  const [tab, setTab] = useState(TABS[0]);
  const projects = useData("projects");
  if (!s) return <NotFound />;
  const done = (projects || []).filter((p) => p.service === s.slug);
  const urgent = s.slug === "water-damage";
  return (
    <div className="wrap page">
      <p className="crumbs">
        <Link to="/services">Services</Link> / {s.name}
      </p>
      <div className="service-top">
        <div>
          <h1>{s.name}</h1>
          <p className="lead">{s.blurb}</p>
          <p className="service-from">
            <b>{fromPrice(s)}</b>
          </p>
          {s.typical && <PriceLine low={s.typical[0]} high={s.typical[1]} />}
          <p className="hero-actions">
            {urgent ? (
              <a className="button danger" href={`tel:${COMPANY.emergencyLink}`}>
                Call {COMPANY.emergency} now
              </a>
            ) : (
              <Link className="button" to={`/book?service=${s.slug}`}>
                Book a free estimate
              </Link>
            )}
            {s.calc && (
              <Link className="button quiet" to={`/pricing?service=${s.slug}`}>
                Work out a price
              </Link>
            )}
          </p>
        </div>
        <ServicePicture slug={s.slug} />
      </div>

      <div className="tabs" role="tablist" aria-label={s.name}>
        {TABS.map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="tab-body" role="tabpanel" aria-label={tab}>
        {tab === TABS[0] && (
          <div className="two">
            <div>
              <h2>In the price</h2>
              <ul className="ticks">
                {s.includes.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2>Not in the price</h2>
              <ul className="plain">
                {s.notIncluded.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
        {tab === TABS[1] && (
          <table className="prices">
            <tbody>
              {s.prices.map(([name, text]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td>{text}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {tab === TABS[2] && (
          <dl className="facts">
            <div>
              <dt>How long it takes</dt>
              <dd>{s.time}</dd>
            </div>
            <div>
              <dt>Does it need a permit?</dt>
              <dd>{s.permit}</dd>
            </div>
            <div>
              <dt>Warranty</dt>
              <dd>{s.warranty}</dd>
            </div>
          </dl>
        )}
      </div>

      {done.length > 0 && (
        <section className="section">
          <h2>Jobs like this that we finished</h2>
          <ul className="work-list">
            {done.map((p) => (
              <li key={p.slug}>
                <Link to={`/projects/${p.slug}`}>
                  <h3>{p.title}</h3>
                  <p>
                    {p.city}, {p.year}
                  </p>
                  <p className="work-facts">
                    <b>{usd(p.cost)}</b> <span>{p.weeks === 1 ? "1 week" : `${p.weeks} weeks`}</span> <span>{p.size}</span>
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
