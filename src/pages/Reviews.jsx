import usePage from "../components/usePage.js";
import useData from "../components/useData.js";
import { serviceBySlug } from "../data/services.js";

export default function Reviews() {
  usePage("What customers say");
  const reviews = useData("reviews");
  const average = reviews && reviews.length ? (reviews.reduce((n, r) => n + r.stars, 0) / reviews.length).toFixed(1) : null;
  return (
    <div className="wrap page narrow">
      <h1>What customers say</h1>
      {reviews ? (
        <>
          <p className="lead">
            {average} out of 5, from {reviews.length} reviews. These reviews are made up, like everything on this website.
          </p>
          <ul className="quotes down">
            {reviews.map((r) => (
              <li key={r.name}>
                <p className="stars" aria-label={`${r.stars} out of 5 stars`}>
                  {"★".repeat(r.stars)}
                  <span>{"★".repeat(5 - r.stars)}</span>
                </p>
                <blockquote>{r.text}</blockquote>
                <p>
                  {r.name}, {r.city}. {serviceBySlug(r.service).name}.
                </p>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="loading">Loading reviews…</p>
      )}
    </div>
  );
}
