import { useEffect, useState } from "react";
import FacilityCard from "../components/FacilityCard.tsx";
import type { Facility } from "../models/facility.model.ts";
import { getFacilityCounts } from "../services/facility.service.ts";

// Refresh live facility counts every 5 minutes after the initial page load.
const FACILITY_REFRESH_INTERVAL_MS = 5 * 60 * 1000;

/**
 * Home page showing live recreation center busyness data.
 * Loads facility counts on first render and refreshes them on a timed interval.
 */
function Home() {
  const [data, setData] = useState<Facility[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Load data immediately when the page mounts so the user sees current counts right away.
    const fetchData = async () => {
      try {
        const facilities = await getFacilityCounts();
        setData(facilities);
        setError("");
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Unable to load live rec center data.");
      } finally {
        setLoading(false);
      }
    };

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

  if (loading) return <p className="p-4">Loading gym data...</p>;
  if (error) return <p className="p-4 text-red-600">{error}</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">🏋️ Live Rec Center Busyness</h1>

      {/* Render one card per live facility/location returned by the API. */}
      {data.map((facility) => (
        <FacilityCard
          key={facility.LocationId ?? facility.LocationName}
          facility={facility}
        />
      ))}
    </div>
  );
}

export default Home;
