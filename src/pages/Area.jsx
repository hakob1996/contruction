import usePage from "../components/usePage.js";
import ZipCheck from "../components/ZipCheck.jsx";
import { AREA, COMPANY } from "../data/company.js";

export default function Area() {
  usePage("Where we work");
  return (
    <div className="wrap page narrow">
      <h1>Where we work</h1>
      <p className="lead">Our crews leave from Burbank every morning. We stay close enough to be on site by 7:30.</p>
      <ZipCheck id="area-zip" />
      <dl className="promises two-up">
        <div>
          <dt>Home area, free estimate visits</dt>
          <dd>
            {AREA.homeNames[0].toUpperCase() + AREA.homeNames.slice(1)}. ZIP codes that start with {AREA.home.join(", ")}.
          </dd>
        </div>
        <div>
          <dt>Wider area, ${AREA.travelFee} travel fee</dt>
          <dd>
            {AREA.travelNames}. ZIP codes that start with {AREA.travel.join(", ")}. The fee comes off your bill if you hire us.
          </dd>
        </div>
      </dl>
      <p>
        Emergency water damage crews reach the home area within 90 minutes and the wider area within 2 and a half hours. Emergency line: {COMPANY.emergency}.
      </p>
      <p>We do not work in Orange County, Ventura County or the Santa Clarita Valley.</p>
    </div>
  );
}
