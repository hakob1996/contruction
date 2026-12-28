import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { serviceBySlug, fromPrice } from "../data/services.js";

/* The house on the home page, drawn as a builder's section. Each numbered mark is a kind of work, and the list
   under the drawing says which. A mark and its line in the list light up together. */
const MARKS = [
  ["roofing", 402, 150],
  ["kitchen-remodel", 262, 262],
  ["bathroom-remodel", 378, 296],
  ["room-addition", 160, 282],
  ["adu-garage-conversion", 540, 288],
  ["electrical", 640, 262],
  ["concrete-driveways", 690, 312],
  ["plumbing-sewer", 470, 381],
];

export default function HouseDrawing() {
  const [lit, setLit] = useState("");
  const go = useNavigate();
  return (
    <div className="house">
      <svg viewBox="0 96 760 318" role="img" aria-label="A drawing of a house with eight numbered kinds of work marked on it">
        <g className="ground">
          <path d="M20 330h720" />
          <path d="M40 330l-14 14M80 330l-14 14M120 330l-14 14M660 338l-14 14M700 338l-14 14M740 338l-14 14" />
        </g>
        {/* the addition that is not built yet */}
        <path className="planned" d="M110 330V232l100-22M110 232h100" />
        {/* the house */}
        <path d="M210 330V200h260v130M190 200l150-88 150 88" />
        <path d="M340 200v130M410 244v86M340 244h130" />
        <path d="M222 228h78v20h-78zM222 292h84v38M250 292v-8h20v8" />
        <path d="M350 330v-18a8 8 0 0 1 8-8h36a8 8 0 0 1 8 8v18M425 268h30v62" />
        <path d="M316 150h48v30h-48zM340 150v30" />
        {/* the garage */}
        <path d="M470 236h140v94M486 330v-70h108v70M486 278h108M486 296h108M486 314h108" />
        <path d="M604 250h14v24h-14zM612 256l-4 7h6l-4 7" />
        {/* the driveway and the sewer line */}
        <path className="slab" d="M610 330h130v8H610z" />
        <path className="pipe" d="M300 330v40l440 22M300 376l440 22" />
        <path d="M112 356h96M112 350v12M208 350v12" className="measure" />
        <text x="160" y="376" textAnchor="middle" className="measure-text">
          new room
        </text>
        {MARKS.map(([slug, x, y], i) => (
          <g
            key={slug}
            className={lit === slug ? "mark-dot lit" : "mark-dot"}
            onMouseEnter={() => setLit(slug)}
            onMouseLeave={() => setLit("")}
            onClick={() => go(`/services/${slug}`)}
          >
            <circle cx={x} cy={y} r="15" />
            <text x={x} y={y + 5} textAnchor="middle">
              {i + 1}
            </text>
          </g>
        ))}
      </svg>
      <ol className="house-list">
        {MARKS.map(([slug]) => {
          const s = serviceBySlug(slug);
          return (
            <li key={slug} className={lit === slug ? "lit" : ""} onMouseEnter={() => setLit(slug)} onMouseLeave={() => setLit("")}>
              <Link to={`/services/${slug}`}>
                <b>{s.name}</b>
                <span>{fromPrice(s)}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
