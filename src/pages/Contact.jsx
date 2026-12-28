import { useState } from "react";
import { Link } from "react-router-dom";
import usePage from "../components/usePage.js";
import Dropdown from "../components/Dropdown.jsx";
import { COMPANY } from "../data/company.js";

const TOPICS = ["A new job", "A job in progress", "A warranty repair", "Billing", "Something else"];

export default function Contact() {
  usePage("Contact");
  const [topic, setTopic] = useState("");
  const [sent, setSent] = useState(null);
  const [problem, setProblem] = useState("");
  const send = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const name = String(f.get("name")).trim();
    if (!name || !String(f.get("message")).trim() || !topic) return setProblem("Please fill in your name, what it is about, and your message.");
    if (!/^\S+@\S+\.\S+$/.test(String(f.get("email")))) return setProblem("Please check your email address.");
    setProblem("");
    setSent({ name: name.split(" ")[0], topic });
  };
  return (
    <div className="wrap page narrow">
      <h1>Contact</h1>
      <div className="two">
        <div>
          <h2>Office</h2>
          <address>
            {COMPANY.address}
            <br />
            <a href={`tel:${COMPANY.phoneLink}`}>{COMPANY.phone}</a>
            <br />
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          </address>
          <dl className="hours">
            {COMPANY.hours.map(([day, time]) => (
              <div key={day}>
                <dt>{day}</dt>
                <dd>{time}</dd>
              </div>
            ))}
          </dl>
          <p>{COMPANY.emergencyHours}</p>
          <p>
            Want a price for a job? <Link to="/book">Book a free estimate visit</Link> instead. It is faster than a message.
          </p>
        </div>
        {sent ? (
          <div className="done" role="status">
            <h2>Thank you, {sent.name}. Your message is in.</h2>
            <p>We answer within one business day. For anything urgent, call {COMPANY.phone}.</p>
            <button className="button quiet" onClick={() => setSent(null)}>
              Write another message
            </button>
          </div>
        ) : (
          <form className="form" onSubmit={send} noValidate>
            <h2>Write to us</h2>
            {problem && (
              <p className="problem" role="alert">
                {problem}
              </p>
            )}
            <label className="field">
              <span className="field-name">Your name</span>
              <input name="name" autoComplete="name" />
            </label>
            <label className="field">
              <span className="field-name">Email</span>
              <input name="email" type="email" autoComplete="email" />
            </label>
            <label className="field">
              <span className="field-name">
                Phone <small>(optional)</small>
              </span>
              <input name="phone" type="tel" autoComplete="tel" />
            </label>
            <Dropdown label="What is it about?" options={TOPICS} value={topic} onChange={setTopic} />
            <label className="field">
              <span className="field-name">Message</span>
              <textarea name="message" rows={5} />
            </label>
            <button className="button" type="submit">
              Send message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
