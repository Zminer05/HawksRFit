import { useEffect, useState } from "react";
import FacilityCard from "../components/FacilityCard.tsx";
import type { Facility } from "../models/facility.model.ts";
import { getFacilityCounts } from "../services/facility.service.ts";

function Home() {
  const [data, setData] = useState<Facility[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Load live count data once when the page mounts.
    const fetchData = async () => {
      try {
        const facilities = await getFacilityCounts();
        setData(facilities);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Unable to load live rec center data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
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
