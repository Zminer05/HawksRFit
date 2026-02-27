// TODO - Add real updates and notices from the facility
// Mock data for now, but this page should be dynamic and pull from a database in the future

function RecUpdates() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800 px-6 py-12">
      {/* Title */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-3">Updates & Notices</h1>
        <p className="text-gray-500">
          Important updates and information for the facility
        </p>
      </div>

      {/* Cards */}
      <div className="grid gap-8 md:grid-cols-3">
        {/* Closures */}
        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-4">Closures</h2>
          <ul className="space-y-2 text-gray-600">
            <li>• Gym closed for repairs</li>
            <li className="text-sm text-gray-400">February 1st</li>
          </ul>
        </div>

        {/* Upcoming Events */}
        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-4">Upcoming Events</h2>
          <ul className="space-y-2 text-gray-600">
            <li>• Safety Training Session</li>
            <li className="text-sm text-gray-400">February 1st, 7:00 PM</li>
          </ul>
        </div>

        {/* Equipment Maintenance */}
        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-4">Equipment Maintenance</h2>
          <ul className="space-y-2 text-gray-600">
            <li>• Treadmill maintenance</li>
            <li className="text-sm text-gray-400">February 1st, 8:00 AM</li>
          </ul>
        </div>
      </div>
    </main>
  );
}

export default RecUpdates;
