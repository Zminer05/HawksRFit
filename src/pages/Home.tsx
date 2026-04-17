import { useEffect, useState } from "react";
import FacilityCard from "../components/FacilityCard.tsx";
import type { Facility } from "../models/facility.model.ts";
import { getFacilityCounts } from "../services/facility.service.ts";

/**
 * Time interval for refreshing facility data.
 */
const FACILITY_REFRESH_INTERVAL_MS = 5 * 60 * 1000;

/**
 * Home page showing live recreation center busyness data.
 * Loads facility counts on first render and refreshes them on a timed interval.
 */
function Home() {
  const [data, setData] = useState<Facility[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [currentTime, setCurrentTime] = useState<number>(0);

  useEffect(() => {
    /**
     * Fetches facility data from API and updates the facility list, last updated timestamp, and current time reference.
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

    //Initial fetch
    fetchData();
    // Keep the live counts reasonably fresh without hammering the API.
    const intervalId = window.setInterval(
      fetchData,
      FACILITY_REFRESH_INTERVAL_MS,
    );

    // Stop polling when the page unmounts so we do not leave timers running.
    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  /**
   * Loading state UI.
   */
  if (loading) {
    return (
      <div className="p-6">
        <p className="text-[var(--uncw-text-muted)]">
          Loading live rec center data...
        </p>
      </div>
    );
  }

  /**
   * Error state UI.
   */
  if (error) {
    return (
      <div className="p-6">
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
          {error}
        </p>
      </div>
    );
  }

  /**
   * Calculated summary statistics for dashboard.
   */
  const openFacilities = data.filter((facility) => !facility.IsClosed).length;
  const totalPeople = data.reduce(
    (sum, facility) => sum + facility.LastCount,
    0,
  );
  const totalCapacity = data.reduce(
    (sum, facility) => sum + facility.TotalCapacity,
    0,
  );
  const overallPercent = totalCapacity
    ? Math.round((totalPeople / totalCapacity) * 100)
    : 0;

  return (
    <main className="app-shell px-6 py-6">
      <div className="mx-auto max-w-7xl">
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
              <div className="rounded-2xl bg-[var(--uncw-surface-soft)] p-4">
                <p className="text-sm text-[var(--uncw-text-muted)]">
                  Open Facilities
                </p>
                <p className="text-2xl font-bold text-[var(--uncw-text)]">
                  {openFacilities}
                </p>
              </div>

              <div className="rounded-2xl bg-[var(--uncw-surface-soft)] p-4">
                <p className="text-sm text-[var(--uncw-text-muted)]">
                  People Inside
                </p>
                <p className="text-2xl font-bold text-[var(--uncw-text)]">
                  {totalPeople}
                </p>
              </div>

              <div className="rounded-2xl bg-[var(--uncw-surface-soft)] p-4">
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

export default Home;
