import { createContext, useCallback, useContext, useRef, useState } from "react";

/* A short message at the bottom of the screen that goes away by itself. */
const ToastContext = createContext(() => {});
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }) {
  const [text, setText] = useState("");
  const timer = useRef();
  const show = useCallback((t) => {
    setText(t);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setText(""), 4000);
  }, []);
  return (
    <ToastContext.Provider value={show}>
      {children}
      <div className="toast" role="status" aria-live="polite">
        {text && <p>{text}</p>}
      </div>
    </ToastContext.Provider>
  );
}
