import { useEffect, useRef } from "react";

/* A panel over the page. Escape, the Close button or a click beside it closes it. */
export default function Modal({ title, onClose, children }) {
  const panel = useRef();
  useEffect(() => {
    const key = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", key);
    document.body.classList.add("locked");
    panel.current.focus();
    return () => {
      document.removeEventListener("keydown", key);
      document.body.classList.remove("locked");
    };
  }, [onClose]);
  return (
    <div className="veil" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="panel" role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} ref={panel}>
        <button className="panel-close" onClick={onClose}>
          Close
        </button>
        {children}
      </div>
    </div>
  );
}
