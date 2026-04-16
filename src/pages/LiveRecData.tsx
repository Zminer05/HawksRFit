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
      <div className="p-6">
        {" "}
        <p className="text-gray-600">Loading live rec center data...</p>
      </div>
    );
  }

  /**
   * Error state UI.
   */
  if (error) {
    return (
      <div className="p-6">
        {" "}
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
          {error}
        </p>
      </div>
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
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl">
        {/* Header and summary section */}
        <section className="mb-8 rounded-3xl bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Live Rec Center Busyness
              </h1>
              <p className="mt-2 text-gray-600">
                Check how busy each area is before heading to the gym.
              </p>

              {/** Last updated timestamp */}
              {lastUpdated && (
                <p className="mt-2 text-sm text-gray-500">
                  Last updated: {lastUpdated.toLocaleTimeString()}
                </p>
              )}
            </div>

            {/* Summary cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-blue-50 p-4">
                <p className="text-sm text-blue-700">Open Facilities</p>
                <p className="text-2xl font-bold text-blue-900">
                  {openFacilities}
                </p>
              </div>

              <div className="rounded-2xl bg-green-50 p-4">
                <p className="text-sm text-green-700">People Inside</p>
                <p className="text-2xl font-bold text-green-900">
                  {totalPeople}
                </p>
              </div>

              <div className="rounded-2xl bg-purple-50 p-4">
                <p className="text-sm text-purple-700">Overall Occupancy</p>
                <p className="text-2xl font-bold text-purple-900">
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
