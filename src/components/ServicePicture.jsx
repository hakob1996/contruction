/* A small line drawing for each kind of work, in the style of a building plan. */
const DRAWINGS = {
  "kitchen-remodel": "M6 40h52M10 40V24h44v16M10 30h44M22 24v16M42 24v16M28 14h12v6H28zM34 20v4",
  "bathroom-remodel": "M8 34h48v6a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6zM14 34V16a5 5 0 0 1 10 0M20 20h8M16 46v4M48 46v4",
  "adu-garage-conversion": "M6 50h52M10 50V26l22-12 22 12v24M18 50V34h14v16M38 34h10v8H38z",
  "room-addition": "M4 50h56M8 50V28l14-10 14 10v22M36 50V32h20v18M44 40h6M40 24v-6M37 21h6",
  roofing: "M4 36 32 12l28 24M12 32v18h40V32M20 28l4-4M28 28l4-4M36 28l4-4M26 50V40h12v10",
  "concrete-driveways": "M6 18h52M6 46h52M12 18l-4 28M52 18l4 28M24 18l-2 28M40 18l2 28M8 32h48",
  "plumbing-sewer": "M8 14h14v14h20v14h14M8 22h6v14h20v14h22M22 14v-4M42 28v-4",
  electrical: "M14 8h36v48H14zM22 16h20M22 24h20M22 32h20M22 40h8M36 38l-4 8h6l-4 8",
  flooring: "M6 14h52v36H6zM6 26h52M6 38h52M22 14v12M42 14v12M32 26v12M16 38v12M46 38v12",
  painting: "M10 12h34v12H10zM44 18h8v12H30v8M26 38h8v16h-8z",
  "water-damage": "M32 8c8 12 14 19 14 27a14 14 0 0 1-28 0c0-8 6-15 14-27zM24 38a8 8 0 0 0 8 8",
};

export default function ServicePicture({ slug }) {
  return (
    <svg className="service-picture" viewBox="0 0 64 64" aria-hidden="true">
      <path d={DRAWINGS[slug] || DRAWINGS.roofing} />
    </svg>
  );
}
