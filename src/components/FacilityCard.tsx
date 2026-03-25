import type { Facility } from "../models/facility.model.ts";

interface FacilityCardProps {
  facility: Facility;
}

export default function FacilityCard({ facility }: FacilityCardProps) {
  const percent = facility.TotalCapacity
    ? Math.round((facility.LastCount / facility.TotalCapacity) * 100)
    : 0;

  // Simple occupancy thresholds for the progress bar:
  // green = low usage, yellow = getting busy, red = very busy.
  let color = "bg-green-500";
  if (percent > 60) color = "bg-yellow-400";
  if (percent > 85) color = "bg-red-500";

  return (
    <div className="mb-4 rounded-lg border p-4 shadow">
      <h2 className="text-lg font-semibold">{facility.LocationName}</h2>

      <p>
        Status:{" "}
        {facility.IsClosed ? (
          <span className="text-red-500">Closed</span>
        ) : (
          <span className="text-green-600">Open</span>
        )}
      </p>

      <p>People: {facility.LastCount}</p>
      <p>Capacity: {facility.TotalCapacity}</p>
      <p>Usage: {percent}%</p>

      <div className="mt-2 h-3 w-full rounded bg-gray-200">
        <div
          className={`${color} h-3 rounded`}
          style={{ width: `${Math.min(percent, 100)}%` }}
        />
      </div>
    </div>
  );
}
