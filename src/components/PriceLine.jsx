import { usd } from "../data/services.js";

/* A price range drawn the way a length is marked on a building plan: two ticks and the number between them. */
export default function PriceLine({ low, high, label = "Most jobs cost" }) {
  return (
    <p className="price-line">
      <span className="price-line-label">{label}</span>
      <span className="price-line-rule" aria-hidden="true" />
      <strong>
        {usd(low)} to {usd(high)}
      </strong>
      <span className="price-line-rule" aria-hidden="true" />
    </p>
  );
}
