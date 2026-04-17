import type { Facility } from "../models/facility.model.ts";

/**
 * Props for FacilityCard component
 */
interface FacilityCardProps {
  facility: Facility;
  currentTime: number;
}

/**
 *
 * @param param0
 * @returns a single recreation facility card with occupancy percentage, open status, usage classification, and determines if the data is stale.
 */
export default function FacilityCard({
  facility,
  currentTime,
}: FacilityCardProps) {
  /**
   * Calculates percentage of facility capacity currently is use.
   */
  const percent = facility.TotalCapacity
    ? Math.round((facility.LastCount / facility.TotalCapacity) * 100)
    : 0;

  /**
   * Determines if facility data is stale.
   */
  const isStale = facility.LastUpdated
    ? currentTime - new Date(facility.LastUpdated).getTime() > 60 * 60 * 1000
    : false;

  /**
   * Determines if a facility should be considered closed
   */
  const isClosed = facility.IsClosed || isStale;

  /**
   * Determines styling and label based on occupancy percentage.
   */
  let barColor = "bg-green-500";
  let statusLabel = "Not busy";
  let statusPill = "bg-green-100 text-green-700";

  if (percent > 50) {
    barColor = "bg-yellow-400";
    statusLabel = "Moderate";
    statusPill = "bg-yellow-100 text-yellow-700";
  }

  if (percent > 75) {
    barColor = "bg-orange-500";
    statusLabel = "Busy";
    statusPill = "bg-orange-100 text-orange-700";
  }

  if (percent > 90) {
    barColor = "bg-red-500";
    statusLabel = "Very busy";
    statusPill = "bg-red-100 text-red-700";
  }

  return (
    <div className="uncw-card p-5 transition hover:-translate-y-1 hover:shadow-md">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[var(--uncw-text)]">
            {facility.LocationName}
          </h2>
          <p className="mt-1 text-sm text-[var(--uncw-text-muted)]">
            Live occupancy and facility status
          </p>
        </div>

        {isClosed ? (
          <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
            Closed
          </span>
        ) : (
          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
            Open
          </span>
        )}
      </div>

      <div className="mb-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-[var(--uncw-surface-soft)] p-3">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--uncw-text-muted)]">
            Current Count
          </p>
          <p className="mt-1 text-2xl font-bold text-[var(--uncw-text)]">
            {facility.LastCount}
          </p>
        </div>

        <div className="rounded-xl bg-[var(--uncw-surface-soft)] p-3">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--uncw-text-muted)]">
            Capacity
          </p>
          <p className="mt-1 text-2xl font-bold text-[var(--uncw-text)]">
            {facility.TotalCapacity}
          </p>
        </div>
      </div>

      <div className="mb-2 flex items-center justify-between">
        <p className="text-sm font-medium text-[var(--uncw-text-muted)]">
          Occupancy
        </p>
        <p className="text-sm font-semibold text-[var(--uncw-text)]">
          {percent}%
        </p>
      </div>

      <div className="h-3 w-full overflow-hidden rounded-full bg-black/20">
        <div
          className={`${barColor} h-3 rounded-full transition-all duration-500`}
          style={{ width: `${Math.min(percent, 100)}%` }}
        />
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${statusPill}`}
        >
          {statusLabel}
        </span>

        <p className="text-sm text-[var(--uncw-text-muted)]">
          {facility.LastCount} / {facility.TotalCapacity}
        </p>
      </div>
    </div>
  );
}
