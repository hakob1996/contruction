import { Link } from "react-router-dom";
import usePage from "../components/usePage.js";
import { PAYMENT } from "../data/company.js";

export default function Financing() {
  usePage("Paying for it");
  return (
    <div className="wrap page narrow">
      <h1>Paying for it</h1>
      <p className="lead">You pay as the work gets done, never ahead of it.</p>
      <section className="section">
        <h2>When payments are due</h2>
        <ol className="steps down">
          {PAYMENT.steps.map(([name, text]) => (
            <li key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <p>{PAYMENT.ways}</p>
      </section>
      <section className="section">
        <h2>Payment plans</h2>
        <dl className="promises two-up">
          {PAYMENT.plans.map(([name, text]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        <p>{PAYMENT.note}</p>
        <p className="hero-actions">
          <Link className="button" to="/pricing">
            See what a job would cost a month
          </Link>
        </p>
      </section>
    </div>
  );
}
