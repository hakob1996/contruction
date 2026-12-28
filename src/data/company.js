/* Everything about the company itself. All of it is made up. */
export const COMPANY = {
  name: "Tamarack & Finch Builders",
  short: "Tamarack & Finch",
  since: 2009,
  license: "CA contractor license B-0000000 (made up)",
  insurance: "$2 million general liability, workers' compensation on every crew member",
  address: "300 Example Boulevard, Burbank, CA 91502",
  phone: "(818) 555-0162",
  phoneLink: "+18185550162",
  emergency: "(818) 555-0199",
  emergencyLink: "+18185550199",
  email: "hello@tamarackfinch.example",
  hours: [
    ["Monday to Friday", "7 AM to 5 PM"],
    ["Saturday", "8 AM to 1 PM"],
    ["Sunday", "Closed"],
  ],
  emergencyHours: "The emergency line is answered 24 hours a day, every day of the year.",
};

/* Where we work. The first three digits of a ZIP code decide it. */
export const AREA = {
  home: ["913", "914", "915", "916"],
  travel: ["900", "901", "902", "910", "911", "912"],
  travelFee: 95,
  homeNames: "the San Fernando Valley, Burbank and North Hollywood",
  travelNames: "Glendale, Pasadena and central Los Angeles",
};

export function checkZip(zip) {
  const z = String(zip).trim();
  if (!/^\d{5}$/.test(z)) return { ok: false, kind: "bad", text: "A ZIP code has five digits." };
  const p = z.slice(0, 3);
  if (AREA.home.includes(p))
    return { ok: true, kind: "home", text: `Yes, we work in ${z}. Estimate visits there are free.` };
  if (AREA.travel.includes(p))
    return {
      ok: true,
      kind: "travel",
      text: `Yes, we work in ${z}. An estimate visit there has a $${AREA.travelFee} travel fee, which comes off your bill if you hire us.`,
    };
  return { ok: false, kind: "out", text: `Sorry, ${z} is outside the area we work in.` };
}

export const PROMISES = [
  ["A fixed price", "The price in your contract is the price you pay. It changes only if you sign a change order first."],
  ["We start when we said", "If we start later than the date in your contract, you get $100 off for every working day we are late."],
  ["Permits are our job", "We draw the plans, file for the permits and meet the city inspector. Permit fees are listed in your estimate at cost."],
  ["Two years on our work", "Workmanship is covered for 2 years, and roofs for 10. Materials carry the maker's own warranty on top."],
  ["A clean site every day", "Floors are covered, dust walls go up, and the crew sweeps before leaving each day."],
  ["One person to call", "You get a project lead with a direct number, and a written update every Friday."],
];

export const PAYMENT = {
  steps: [
    ["When you sign", "10% of the price, and never more than $1,000. That is the most California law lets a contractor take up front."],
    ["As the work moves", "Payments are tied to finished stages that are listed in your contract, such as framing done or cabinets in. You never pay for work that is not done yet."],
    ["When it is finished", "The last 10% is due only after the final walk-through, once every item on your list is closed."],
  ],
  ways: "We take checks, bank transfers and cards. Card payments above $5,000 carry a 3% fee.",
  plans: [
    ["12 months, no interest", "For jobs from $5,000 to $60,000. Pay in 12 equal monthly payments. Needs credit approval from our lending partner."],
    ["5 to 12 years", "For jobs from $15,000. Fixed rate from 7.9% APR, depending on your credit. No fee for paying it off early."],
  ],
  note: "We do not give discounts for paying in cash, and we do not start work without a signed contract.",
};

export const TEAM = [
  ["Nora Tamarack", "Founder and general contractor", "Started as a framer in 1998. Signs off on every structural job."],
  ["Eli Finch", "Partner, design and estimates", "Draws the plans and writes every estimate. He is who you meet on the first visit to larger jobs."],
  ["Rosa Delgado", "Plumbing and sewer lead", "Licensed plumber with 16 years in the Valley's old clay sewer lines."],
  ["Sam Okafor", "Project lead, kitchens and baths", "Runs the remodel crews and sends the Friday updates."],
];

export const FAQ = [
  ["Is the estimate really free?", "Yes. A visit and a written estimate cost nothing in our home area. In Glendale, Pasadena and central Los Angeles the visit has a $95 travel fee, which comes off your bill if you hire us."],
  ["How soon can you start?", "Small repairs usually start within a week. Kitchens and bathrooms start 3 to 5 weeks after you sign, because cabinets and tile are ordered first. Additions and ADUs start when the permit is issued, which takes the city 8 to 12 weeks."],
  ["Do I need a permit?", "Kitchens, bathrooms, additions, ADUs, new roofs, panel upgrades and sewer work need one. Painting, flooring and most small repairs do not. We file every permit ourselves."],
  ["Can I live at home during a remodel?", "For kitchens and single bathrooms, yes. We set up a temporary sink and keep one bathroom working. For a whole-house remodel or a repipe of the full house, plan to be away for part of it. We tell you which days before you sign."],
  ["What if you find something behind the wall?", "We stop, show you, and write a change order with a price. Nothing extra is done or billed until you sign it. About one job in five needs one, most often for old wiring or water damage."],
  ["Do you work on condos and townhomes?", "Yes. We handle the homeowners' association paperwork, and we follow their working hours."],
  ["Do you do commercial work?", "Only small tenant improvements up to 3,000 square feet, such as shops and offices. We do not build new commercial buildings."],
  ["Can I buy my own materials?", "You can buy your own fixtures, tile and appliances. Our warranty then covers the installation but not the item itself."],
  ["What is not included in an estimate?", "Furniture moving, asbestos or lead removal, and repairs to things we did not touch. If your home was built before 1980, we test for asbestos before demolition. The test is $180."],
  ["How do I cancel?", "You can cancel within 3 business days of signing for a full refund of your deposit. After that, you pay only for work done and materials already ordered."],
];
