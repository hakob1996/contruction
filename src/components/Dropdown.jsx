import { useEffect, useRef, useState } from "react";

/* A list to choose one thing from, drawn by the website itself instead of the browser. */
export default function Dropdown({ label, options, value, onChange, placeholder = "Choose" }) {
  const [open, setOpen] = useState(false);
  const box = useRef();
  useEffect(() => {
    if (!open) return;
    const away = (e) => !box.current.contains(e.target) && setOpen(false);
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);
  const move = (by) => {
    const i = options.indexOf(value);
    onChange(options[Math.max(0, Math.min(options.length - 1, i + by))]);
  };
  return (
    <div className="dropdown" ref={box}>
      <span className="field-name" id={`${label}-name`}>
        {label}
      </span>
      <button
        type="button"
        className="dropdown-button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${label}-name`}
        onClick={() => setOpen(!open)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") (e.preventDefault(), move(1));
          if (e.key === "ArrowUp") (e.preventDefault(), move(-1));
          if (e.key === "Escape") setOpen(false);
        }}
      >
        {value || placeholder}
        <svg viewBox="0 0 12 8" aria-hidden="true">
          <path d="m1 1 5 5 5-5" />
        </svg>
      </button>
      {open && (
        <ul className="dropdown-list" role="listbox" aria-labelledby={`${label}-name`}>
          {options.map((o) => (
            <li key={o} role="option" aria-selected={o === value}>
              <button
                type="button"
                onClick={() => {
                  onChange(o);
                  setOpen(false);
                }}
              >
                {o}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
