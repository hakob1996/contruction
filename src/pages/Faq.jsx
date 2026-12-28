import { useState } from "react";
import { Link } from "react-router-dom";
import usePage from "../components/usePage.js";
import { FAQ } from "../data/company.js";

export default function Faq() {
  usePage("Questions and answers");
  const [open, setOpen] = useState(-1);
  return (
    <div className="wrap page narrow">
      <h1>Questions and answers</h1>
      <p className="lead">The things people ask before they sign.</p>
      <ul className="faq">
        {FAQ.map(([q, a], i) => (
          <li key={q}>
            <h2>
              <button aria-expanded={open === i} aria-controls={`answer-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                {q}
                <span aria-hidden="true">{open === i ? "−" : "+"}</span>
              </button>
            </h2>
            {open === i && (
              <p id={`answer-${i}`} className="faq-answer">
                {a}
              </p>
            )}
          </li>
        ))}
      </ul>
      <p>
        Something else? <Link to="/contact">Ask us</Link>
      </p>
    </div>
  );
}
