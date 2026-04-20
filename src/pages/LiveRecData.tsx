import { useEffect, useState } from "react";
import FacilityCard from "../components/FacilityCard.tsx";
import type { Facility } from "../models/facility.model.ts";
import { getFacilityCounts } from "../services/facility.service.ts";

/**
 * Time interval for refreshing facility data.
 * @type {number}
 */
const FACILITY_REFRESH_INTERVAL_MS = 5 * 60 * 1000;

/**
 * Home page showing live recreation center busyness data.
 * Loads facility counts on first render and refreshes them on a timed interval.
 * @returns {JSX.Element} The live rec center data page
 */
function LiveRecData() {
  /**
   * Stores facility data from the API.
   * @type {Facility[]}
   */
  const [data, setData] = useState<Facility[]>([]);

  /**
   * Tracks loading state while fetching data from the API.
   * @type {boolean}
   */
  const [loading, setLoading] = useState(true);

  /**
   * Stores error message if API call fails.
   * @type {string}
   */
  const [error, setError] = useState("");
  /**
   * Stores timestamp of last successful data fetch.
   * @type {Date | null}
   */
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  /**
   * Stores current time reference for child components.
   * @type {number}
   */
  const [currentTime, setCurrentTime] = useState<number>(0);

  useEffect(() => {
    /**
     * Fetches facility data from API and updates the facility list, last updated timestamp, and current time reference.
     * @returns {Promise<void>}
     */
    const fetchData = async () => {
      try {
        const facilities = await getFacilityCounts();
        setData(facilities);
        setCurrentTime(Date.now());
        setLastUpdated(new Date());
        setError("");
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Unable to load live rec center data.");
      } finally {
        setLoading(false);
      }
    };

    /**
     * Initial fetch
     */
    fetchData();
    /**
     * Sets interval to refresh data periodically.
     */
    const intervalId = window.setInterval(
      fetchData,
      FACILITY_REFRESH_INTERVAL_MS,
    );

    /**
     * Loading state ui
     */
    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  /**
   * Loading state UI.
   */
  if (loading) {
    return (
      <main className="app-shell">
        <div className="app-container">
          <p className="text-[var(--uncw-text-muted)]">
            Loading live rec center data...
          </p>
        </div>
      </main>
    );
  }

  /**
   * Error state UI.
   */
  if (error) {
    return (
      <main className="app-shell">
        <div className="app-container">
          <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </p>
        </div>
      </main>
    );
  }

  /**
   * Number of facilities that are open.
   * @type {number}
   */
  const openFacilities = data.filter((facility) => !facility.IsClosed).length;

  /**
   * Total number of people across all facilities.
   * @type {number}
   */
  const totalPeople = data.reduce(
    (sum, facility) => sum + facility.LastCount,
    0,
  );

  /**
   * Total combined capacity of all facilities
   * @type {number}
   */
  const totalCapacity = data.reduce(
    (sum, facility) => sum + facility.TotalCapacity,
    0,
  );

  /**
   * Overall occupancy percentage across all facilities.
   * @type {number}
   */
  const overallPercent = totalCapacity
    ? Math.round((totalPeople / totalCapacity) * 100)
    : 0;

  return (
    <main className="app-shell">
      <div className="app-container">
        {/* Header and summary section */}
        <section className="uncw-card mb-8 rounded-3xl p-6 shadow-sm">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-[var(--uncw-text)]">
                Live Rec Center Busyness
              </h1>
              <p className="mt-2 text-[var(--uncw-text-muted)]">
                Check how busy each area is before heading to the gym.
              </p>

              {/** Last updated timestamp */}
              {lastUpdated && (
                <p className="mt-2 text-sm text-[var(--uncw-text-muted)]">
                  Last updated: {lastUpdated.toLocaleTimeString()}
                </p>
              )}
            </div>

            {/* Summary cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[var(--uncw-border)] bg-[var(--uncw-surface-soft)] p-4">
                <p className="text-sm text-[var(--uncw-text-muted)]">
                  Open Facilities
                </p>
                <p className="text-2xl font-bold text-[var(--uncw-text)]">
                  {openFacilities}
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--uncw-border)] bg-[var(--uncw-surface-soft)] p-4">
                <p className="text-sm text-[var(--uncw-text-muted)]">
                  People Inside
                </p>
                <p className="text-2xl font-bold text-[var(--uncw-text)]">
                  {totalPeople}
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--uncw-border)] bg-[var(--uncw-surface-soft)] p-4">
                <p className="text-sm text-[var(--uncw-text-muted)]">
                  Overall Occupancy
                </p>
                <p className="text-2xl font-bold text-[var(--uncw-text)]">
                  {overallPercent}%
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {data.map((facility) => (
            <FacilityCard
              key={facility.LocationId ?? facility.LocationName}
              facility={facility}
              currentTime={currentTime}
            />
          ))}
        </section>
      </div>
    </main>
  );
}

export default LiveRecData;
