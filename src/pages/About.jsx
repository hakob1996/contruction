import usePage from "../components/usePage.js";
import { COMPANY, PROMISES, TEAM } from "../data/company.js";

export default function About() {
  usePage("About us");
  return (
    <div className="wrap page narrow">
      <h1>About us</h1>
      <p className="lead">
        Nora Tamarack and Eli Finch started the company in {COMPANY.since} with one truck. Today there are 34 of us: four remodel crews, a plumbing and sewer crew, a
        roofing crew and an office of five.
      </p>
      <section className="section">
        <h2>Licenses and insurance</h2>
        <dl className="facts">
          <div>
            <dt>License</dt>
            <dd>{COMPANY.license}</dd>
          </div>
          <div>
            <dt>Insurance</dt>
            <dd>{COMPANY.insurance}</dd>
          </div>
          <div>
            <dt>Bond</dt>
            <dd>$25,000 contractor's bond, as California requires</dd>
          </div>
        </dl>
      </section>
      <section className="section">
        <h2>Who you will meet</h2>
        <ul className="people">
          {TEAM.map(([name, role, text]) => (
            <li key={name}>
              <h3>{name}</h3>
              <p className="role">{role}</p>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="section">
        <h2>What you can hold us to</h2>
        <dl className="promises two-up">
          {PROMISES.map(([name, text]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
