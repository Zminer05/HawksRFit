import { Link } from "react-router-dom";

function RecUpdates() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-10">
      {/* Back Button */}
      <div className="mb-8">
        <Link to="/home" className="text-lg hover:underline">
          ★ Back
        </Link>
      </div>

      {/* Page Title */}
      <h1 className="text-5xl font-semibold mb-4 border-b border-white pb-4">
        Updates & Notices
      </h1>

      <p className="text-lg mb-10 text-gray-300">
        Important updates and information for the facility
      </p>

      {/* Cards Section */}
      <div className="grid md:grid-cols-3 gap-8">
        
        {/* Closures */}
        <div className="border border-white p-6 rounded-md">
          <h2 className="text-2xl font-semibold mb-4 text-center">
            Closures
          </h2>
          <div className="border-t border-dashed border-white my-4"></div>
          <ul className="space-y-2">
            <li>• Gym closed for repairs:</li>
            <li>February 1st</li>
          </ul>
        </div>

        {/* Upcoming Events */}
        <div className="border border-white p-6 rounded-md">
          <h2 className="text-2xl font-semibold mb-4 text-center">
            Upcoming Events
          </h2>
          <div className="border-t border-dashed border-white my-4"></div>
          <ul className="space-y-2">
            <li>• Safety Training Session:</li>
            <li>February 1st, 7:00 PM</li>
          </ul>
        </div>

        {/* Equipment Maintenance */}
        <div className="border border-white p-6 rounded-md">
          <h2 className="text-2xl font-semibold mb-4 text-center">
            Equipment Maintenance
          </h2>
          <div className="border-t border-dashed border-white my-4"></div>
          <ul className="space-y-2">
            <li>• Treadmill maintenance:</li>
            <li>February 1st, 8:00 AM</li>
          </ul>
        </div>

      </div>

      {/* See All Updates Button */}
      <div className="mt-12 text-center">
        <button className="border border-white px-6 py-3 rounded-md hover:bg-white hover:text-black transition">
          See All Updates
        </button>
      </div>
    </main>
  );
}

export default RecUpdates;