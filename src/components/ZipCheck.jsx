import { useState } from "react";
import { checkZip } from "../data/company.js";

/* Type a ZIP code, press the button, and the answer appears under it. */
export default function ZipCheck({ id = "zip" }) {
  const [zip, setZip] = useState("");
  const [answer, setAnswer] = useState(null);
  return (
    <form
      className="zip"
      onSubmit={(e) => {
        e.preventDefault();
        setAnswer(checkZip(zip));
      }}
    >
      <label htmlFor={id}>Your ZIP code</label>
      <div className="zip-row">
        <input id={id} inputMode="numeric" autoComplete="postal-code" maxLength={5} placeholder="91502" value={zip} onChange={(e) => setZip(e.target.value)} />
        <button className="button quiet" type="submit">
          Check
        </button>
      </div>
      <p className={answer ? `zip-answer ${answer.kind}` : "zip-answer"} role="status">
        {answer ? answer.text : ""}
      </p>
    </form>
  );
}
