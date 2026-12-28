import { Link } from "react-router-dom";
import usePage from "../components/usePage.js";

export default function NotFound() {
  usePage("Page not found");
  return (
    <div className="wrap page narrow">
      <h1>There is no page at this address</h1>
      <p className="lead">It may have moved. These will get you back on track.</p>
      <p className="hero-actions">
        <Link className="button" to="/">
          Go to the home page
        </Link>
        <Link className="button quiet" to="/services">
          See our services
        </Link>
      </p>
    </div>
  );
}
