import { Link } from "react-router-dom";
import { COMPANY } from "../data/company.js";
import { SERVICES } from "../data/services.js";
import ZipCheck from "./ZipCheck.jsx";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        <section>
          <h2>Do we work at your address?</h2>
          <ZipCheck id="foot-zip" />
        </section>
        <section>
          <h2>What we do</h2>
          <ul>
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Good to know</h2>
          <ul>
            <li>
              <Link to="/faq">Questions and answers</Link>
            </li>
            <li>
              <Link to="/reviews">What customers say</Link>
            </li>
            <li>
              <Link to="/financing">Payments and payment plans</Link>
            </li>
            <li>
              <Link to="/about">Licenses and insurance</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </section>
        <section>
          <h2>Office</h2>
          <address>
            {COMPANY.address}
            <br />
            <a href={`tel:${COMPANY.phoneLink}`}>{COMPANY.phone}</a>
            <br />
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          </address>
          <dl className="hours">
            {COMPANY.hours.map(([day, time]) => (
              <div key={day}>
                <dt>{day}</dt>
                <dd>{time}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
      <p className="wrap small">
        {COMPANY.name} is not a real business. Every price, project, person and review on this website is made up. {COMPANY.license}.
      </p>
    </footer>
  );
}
