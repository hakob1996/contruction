import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import usePage from "../components/usePage.js";
import useData from "../components/useData.js";
import Dropdown from "../components/Dropdown.jsx";
import Modal from "../components/Modal.jsx";
import ServicePicture from "../components/ServicePicture.jsx";
import { SERVICES, serviceBySlug, usd } from "../data/services.js";

const ALL = "All kinds of work";
const weeksText = (n) => (n === 1 ? "1 week" : `${n} weeks`);

export default function Projects() {
  const { slug } = useParams();
  const go = useNavigate();
  const projects = useData("projects");
  const [kind, setKind] = useState(ALL);
  const open = projects && slug ? projects.find((p) => p.slug === slug) : null;
  usePage(open ? open.title : "Our work");
  const kinds = projects ? [ALL, ...SERVICES.filter((s) => projects.some((p) => p.service === s.slug)).map((s) => s.name)] : [ALL];
  const shown = (projects || []).filter((p) => kind === ALL || serviceBySlug(p.service).name === kind);
  return (
    <div className="wrap page">
      <h1>Our work</h1>
      <p className="lead">Finished jobs, with what they cost and how long they took. Open one to read what was done.</p>
      <div className="filter">
        <Dropdown label="Show" options={kinds} value={kind} onChange={setKind} />
        <p className="count" role="status">
          {projects ? `${shown.length} ${shown.length === 1 ? "job" : "jobs"}` : "Loading…"}
        </p>
      </div>
      <ul className="work-list wide">
        {shown.map((p) => (
          <li key={p.slug}>
            <Link to={`/projects/${p.slug}`}>
              <ServicePicture slug={p.service} />
              <h2>{p.title}</h2>
              <p>
                {serviceBySlug(p.service).name} in {p.city}, {p.year}
              </p>
              <p className="work-facts">
                <b>{usd(p.cost)}</b> <span>{weeksText(p.weeks)}</span> <span>{p.size}</span>
              </p>
            </Link>
          </li>
        ))}
      </ul>
      {open && (
        <Modal title={open.title} onClose={() => go("/projects")}>
          <h2>{open.title}</h2>
          <p className="panel-where">
            {serviceBySlug(open.service).name} in {open.city}, {open.year}
          </p>
          <dl className="facts row">
            <div>
              <dt>Price paid</dt>
              <dd>{usd(open.cost)}</dd>
            </div>
            <div>
              <dt>Time on site</dt>
              <dd>{weeksText(open.weeks)}</dd>
            </div>
            <div>
              <dt>Size</dt>
              <dd>{open.size}</dd>
            </div>
          </dl>
          <p>{open.story}</p>
          <h3>What was done</h3>
          <ul className="ticks">
            {open.done.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p className="hero-actions">
            <Link className="button" to={`/book?service=${open.service}`}>
              Book an estimate for a job like this
            </Link>
            <Link className="button quiet" to={`/services/${open.service}`}>
              About {serviceBySlug(open.service).name.toLowerCase()}
            </Link>
          </p>
        </Modal>
      )}
    </div>
  );
}
