import { useState } from "react";
import { Link } from "react-router-dom";
import usePage from "../components/usePage.js";
import ServicePicture from "../components/ServicePicture.jsx";
import { GROUPS, SERVICES, fromPrice } from "../data/services.js";

export default function Services() {
  usePage("Services and prices");
  const [group, setGroup] = useState("All");
  const shown = SERVICES.filter((s) => group === "All" || s.group === group);
  return (
    <div className="wrap page">
      <h1>Services and prices</h1>
      <p className="lead">Every price here is a starting price for our home area. Your written estimate is fixed and free.</p>
      <div className="tabs" role="tablist" aria-label="Kind of work">
        {["All", ...GROUPS].map((g) => (
          <button key={g} role="tab" aria-selected={group === g} className={group === g ? "on" : ""} onClick={() => setGroup(g)}>
            {g}
          </button>
        ))}
      </div>
      <p className="count" role="status">
        Showing {shown.length} of {SERVICES.length} services
      </p>
      <ul className="service-list">
        {shown.map((s) => (
          <li key={s.slug}>
            <Link to={`/services/${s.slug}`}>
              <ServicePicture slug={s.slug} />
              <div>
                <h2>{s.name}</h2>
                <p>{s.blurb}</p>
              </div>
              <p className="service-price">
                <b>{fromPrice(s)}</b>
                <span>{s.time.split(".")[0]}</span>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
