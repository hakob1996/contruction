import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { COMPANY } from "../data/company.js";

const PLACES = [
  ["/services", "Services"],
  ["/projects", "Our work"],
  ["/pricing", "Calculator"],
  ["/financing", "Payments"],
  ["/service-area", "Area"],
  ["/about", "About"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  return (
    <header className="top">
      <div className="top-row wrap">
        <Link to="/" className="mark" aria-label={`${COMPANY.name}, home`}>
          <svg viewBox="0 0 40 40" aria-hidden="true">
            <path d="M4 22 20 7l16 15M9 19v14h22V19" />
            <path d="M17 33v-9h6v9" />
          </svg>
          <span>
            Tamarack <i>&amp;</i> Finch<small>Builders, since {COMPANY.since}</small>
          </span>
        </Link>
        <button className="menu-button" aria-expanded={open} aria-controls="places" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="places" className={open ? "places open" : "places"} aria-label="Main">
          {PLACES.map(([to, name]) => (
            <NavLink key={to} to={to}>
              {name}
            </NavLink>
          ))}
        </nav>
        <div className="top-actions">
          <a className="phone" href={`tel:${COMPANY.phoneLink}`}>
            {COMPANY.phone}
          </a>
          <Link className="button" to="/book">
            Book a free estimate
          </Link>
        </div>
      </div>
      <p className="urgent">
        <span className="wrap">
          Water coming in right now? Call the emergency line, day or night: <a href={`tel:${COMPANY.emergencyLink}`}>{COMPANY.emergency}</a>
        </span>
      </p>
    </header>
  );
}
