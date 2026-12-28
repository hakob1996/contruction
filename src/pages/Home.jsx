import { Link } from "react-router-dom";
import usePage from "../components/usePage.js";
import useData from "../components/useData.js";
import HouseDrawing from "../components/HouseDrawing.jsx";
import ZipCheck from "../components/ZipCheck.jsx";
import { COMPANY, PROMISES } from "../data/company.js";
import { SERVICES, serviceBySlug, usd } from "../data/services.js";

const STEPS = [
  ["A free visit", "Someone who can price the job comes to look at it. It takes about 45 minutes."],
  ["A written price", "You get a fixed-price estimate by email within 3 business days. It lists what is in the price and what is not."],
  ["Contract and permit", "You sign, pay the deposit, and we file for the permit if the job needs one."],
  ["The build", "One project lead from start to finish, and a written update every Friday."],
  ["Walk-through", "We go through the finished work together. The last payment is due only after your list is closed."],
];

export default function Home() {
  usePage("");
  const projects = useData("projects");
  const reviews = useData("reviews");
  return (
    <>
      <section className="hero wrap">
        <div className="hero-words">
          <h1>We build it for the price in the contract.</h1>
          <p className="lead">
            Kitchens, bathrooms, additions, garage conversions, roofs and sewer lines in the San Fernando Valley since {COMPANY.since}. Licensed and insured, and the
            permit is our job.
          </p>
          <p className="hero-actions">
            <Link className="button" to="/book">
              Book a free estimate
            </Link>
            <Link className="button quiet" to="/pricing">
              Work out a price
            </Link>
          </p>
        </div>
        <HouseDrawing />
        <p className="hero-more">
          Also flooring, painting and emergency water damage. <Link to="/services">See all {SERVICES.length} services</Link>
        </p>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>What you can hold us to</h2>
          <dl className="promises">
            {PROMISES.map(([name, text]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap section">
        <h2>How a job goes</h2>
        <ol className="steps">
          {STEPS.map(([name, text]) => (
            <li key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Recent work</h2>
          <Link to="/projects">See all our work</Link>
        </div>
        {projects ? (
          <ul className="work-list">
            {projects.slice(0, 3).map((p) => (
              <li key={p.slug}>
                <Link to={`/projects/${p.slug}`}>
                  <h3>{p.title}</h3>
                  <p>
                    {serviceBySlug(p.service).name} in {p.city}, {p.year}
                  </p>
                  <p className="work-facts">
                    <b>{usd(p.cost)}</b> <span>{p.weeks === 1 ? "1 week" : `${p.weeks} weeks`}</span> <span>{p.size}</span>
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="loading">Loading our recent work…</p>
        )}
      </section>

      <section className="band light">
        <div className="wrap">
          <div className="section-head">
            <h2>What customers say</h2>
            <Link to="/reviews">Read all reviews</Link>
          </div>
          {reviews ? (
            <ul className="quotes">
              {reviews.slice(0, 3).map((r) => (
                <li key={r.name}>
                  <blockquote>{r.text}</blockquote>
                  <p>
                    {r.name}, {r.city}. {serviceBySlug(r.service).name}.
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="loading">Loading reviews…</p>
          )}
        </div>
      </section>

      <section className="wrap section ask">
        <div>
          <h2>Find out if we work at your address</h2>
          <p>We work across the Valley, and in Glendale, Pasadena and central Los Angeles for a small travel fee.</p>
        </div>
        <ZipCheck id="home-zip" />
      </section>
    </>
  );
}
