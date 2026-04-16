import { Link } from "react-router-dom";
import type { Facility } from "../models/facility.model.ts";

interface HomeLiveRecPreviewProps {
  facilities: Facility[];
}

/**
 * Displays a preview of live rec center data for key locations.
 * Filters important facilities and renders them in a grid layout.
 * @param {HomeLiveRecPreviewProps} props Component props containing the list of all facilities to filter and display.
 * @returns {JSX.Element} The rendered component.
 */
export default function HomeLiveRecPreview({
  facilities,
}: HomeLiveRecPreviewProps) {
  /**
   * List of facility names we want to show in the preview.
   * @type{string[]}
   */
  const importantLocations = [
    "Free Weight Area",
    "Cardio Deck",
    "Court 1",
    "Indoor Pool",
    "Outdoor Pool",
  ];

  /**
   * Filters and matches facilities based on important locations.
   * Makes sure that only valid facilities are included.
   * @type
   */
  const previewFacilities = importantLocations
    .map((name) =>
      facilities.find((facility) =>
        facility.LocationName.toLowerCase().includes(name.toLowerCase()),
      ),
    )
    .filter((facility): facility is Facility => Boolean(facility));

  return (
    <section className="uncw-card p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#003057]">Live Rec Data</h2>
          <p className="mt-1 text-sm text-slate-600">
            A quick look at current facility busyness.
          </p>
        </div>

        <Link
          to="/live-rec-data"
          className="rounded-xl bg-[#003057] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0A4A6B] hover:scale-105 hover:shadow-xl"
        >
          View More
        </Link>
      </div>

      <div className="mt-6 space-y-4">
        <div className="grid grid-cols-3 gap-4">
          {previewFacilities.slice(0, 3).map((facility) => (
            <FacilityCircle
              key={facility.LocationId ?? facility.LocationName}
              facility={facility}
            />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 px-10">
          {previewFacilities.slice(3, 5).map((facility) => (
            <FacilityCircle
              key={facility.LocationId ?? facility.LocationName}
              facility={facility}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Displays a circular occupancy preview for one facility.
 * Calculates percentage usage and renders a progress ring.
 * @param {{facility: Facility}} props Component props containing the facility data to visualize.
 * @returns {JSX.Element} The rendered component.
 */
function FacilityCircle({ facility }: { facility: Facility }) {
  /**
   * Calculates the percentage of capacity used.
   * @type {number}
   */
  const percent = facility.TotalCapacity
    ? Math.round((facility.LastCount / facility.TotalCapacity) * 100)
    : 0;

  /**
   * Circle radius for SVG rendering
   * @type {number}
   */
  const radius = 30;

  /**
   * Total circumference of the circle
   * @type {number}
   */
  const circumference = 2 * Math.PI * radius;

  /**
   * Determines how much of the circle should be filled
   * @type {number}
   */
  const strokeDashoffset =
    circumference - (Math.min(percent, 100) / 100) * circumference;

  /**
   * Determines ring color based on occupancy percentage.
   * @type {string}
   */
  let ringColor = "#22c55e";
  if (percent > 50) ringColor = "#facc15";
  if (percent > 75) ringColor = "#f97316";
  if (percent > 90) ringColor = "#ef4444";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm">
      <div className="mx-auto flex w-fit items-center justify-center">
        <svg width="82" height="82" viewBox="0 0 82 82">
          <circle
            cx="41"
            cy="41"
            r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="8"
          />
          <circle
            cx="41"
            cy="41"
            r={radius}
            fill="none"
            stroke={ringColor}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 41 41)"
          />
          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-slate-900 text-[12px] font-bold"
          >
            {percent}%
          </text>
        </svg>
      </div>

      <h3 className="mt-3 text-xs font-bold text-[#003057]">
        {facility.LocationName}
      </h3>
      <p className="mt-1 text-[11px] text-slate-500">
        {facility.LastCount} / {facility.TotalCapacity}
      </p>
    </div>
  );
}
